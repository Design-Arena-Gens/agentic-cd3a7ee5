import { NextRequest, NextResponse } from 'next/server';
import Stripe from 'stripe';
import { db } from '@/lib/database';
import { getUserFromToken } from '@/lib/auth';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || 'sk_test_dummy_key', {
  apiVersion: '2025-09-30.clover',
});

export async function POST(request: NextRequest) {
  try {
    const token = request.headers.get('authorization')?.replace('Bearer ', '');
    if (!token) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const user = await getUserFromToken(token);
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const { shippingAddress } = body;

    if (!shippingAddress || !shippingAddress.name || !shippingAddress.address) {
      return NextResponse.json(
        { error: 'Invalid shipping address' },
        { status: 400 }
      );
    }

    const cart = db.getCart(user.id);
    if (!cart || cart.items.length === 0) {
      return NextResponse.json(
        { error: 'Cart is empty' },
        { status: 400 }
      );
    }

    let total = 0;
    const orderItems = cart.items.map(item => {
      const product = db.getProductById(item.productId);
      if (!product) {
        throw new Error('Product not found');
      }
      if (product.stock < item.quantity) {
        throw new Error(`Insufficient stock for ${product.name}`);
      }
      const itemTotal = product.price * item.quantity;
      total += itemTotal;
      return {
        productId: product.id,
        productName: product.name,
        quantity: item.quantity,
        price: product.price,
      };
    });

    let paymentIntentId: string | undefined;
    
    if (process.env.STRIPE_SECRET_KEY && process.env.STRIPE_SECRET_KEY !== 'sk_test_dummy_key') {
      try {
        const paymentIntent = await stripe.paymentIntents.create({
          amount: Math.round(total * 100),
          currency: 'usd',
          metadata: {
            userId: user.id,
          },
        });
        paymentIntentId = paymentIntent.id;
      } catch (stripeError) {
        console.error('Stripe error:', stripeError);
      }
    }

    const order = db.createOrder({
      userId: user.id,
      items: orderItems,
      total,
      status: 'pending',
      paymentIntentId,
      shippingAddress,
    });

    cart.items.forEach(item => {
      const product = db.getProductById(item.productId);
      if (product) {
        db.updateProduct(product.id, {
          stock: product.stock - item.quantity,
        });
      }
    });

    db.clearCart(user.id);

    return NextResponse.json({
      order,
      clientSecret: paymentIntentId ? 'mock_client_secret' : undefined,
    });
  } catch (error) {
    console.error('Checkout error:', error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Internal server error' },
      { status: 500 }
    );
  }
}
