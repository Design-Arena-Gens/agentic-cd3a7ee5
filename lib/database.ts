export interface User {
  id: string;
  email: string;
  password: string;
  name: string;
  role: 'user' | 'admin';
  createdAt: Date;
  updatedAt: Date;
  resetToken?: string;
  resetTokenExpiry?: Date;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  stock: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface Review {
  id: string;
  productId: string;
  userId: string;
  userName: string;
  rating: number;
  comment: string;
  createdAt: Date;
}

export interface CartItem {
  productId: string;
  quantity: number;
}

export interface Cart {
  userId: string;
  items: CartItem[];
  updatedAt: Date;
}

export interface Order {
  id: string;
  userId: string;
  items: {
    productId: string;
    productName: string;
    quantity: number;
    price: number;
  }[];
  total: number;
  status: 'pending' | 'processing' | 'completed' | 'cancelled';
  paymentIntentId?: string;
  shippingAddress: {
    name: string;
    address: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
  };
  createdAt: Date;
  updatedAt: Date;
}

class InMemoryDatabase {
  private users: Map<string, User> = new Map();
  private products: Map<string, Product> = new Map();
  private reviews: Map<string, Review> = new Map();
  private carts: Map<string, Cart> = new Map();
  private orders: Map<string, Order> = new Map();

  constructor() {
    this.seedData();
  }

  private seedData() {
    const adminUser: User = {
      id: 'admin-1',
      email: 'admin@cakeshop.com',
      password: '$2a$10$YourHashedPasswordHere',
      name: 'Admin User',
      role: 'admin',
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.users.set(adminUser.id, adminUser);

    const products: Product[] = [
      {
        id: 'cake-1',
        name: 'Chocolate Dream Cake',
        description: 'Rich chocolate cake with layers of chocolate ganache and fresh cream. Perfect for chocolate lovers!',
        price: 45.99,
        image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800&q=80',
        category: 'Chocolate',
        stock: 15,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: 'cake-2',
        name: 'Vanilla Delight',
        description: 'Classic vanilla cake with buttercream frosting and fresh berries. A timeless favorite!',
        price: 39.99,
        image: 'https://images.unsplash.com/photo-1588195538326-c5b1e5b80d0b?w=800&q=80',
        category: 'Vanilla',
        stock: 20,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: 'cake-3',
        name: 'Red Velvet Romance',
        description: 'Luxurious red velvet cake with cream cheese frosting. Elegant and delicious!',
        price: 49.99,
        image: 'https://images.unsplash.com/photo-1586985289688-ca3cf47d3e6e?w=800&q=80',
        category: 'Red Velvet',
        stock: 12,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: 'cake-4',
        name: 'Strawberry Bliss',
        description: 'Light and fluffy strawberry cake with fresh strawberries and whipped cream.',
        price: 42.99,
        image: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=800&q=80',
        category: 'Fruit',
        stock: 18,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: 'cake-5',
        name: 'Lemon Zest Cake',
        description: 'Refreshing lemon cake with tangy lemon curd and cream cheese frosting.',
        price: 41.99,
        image: 'https://images.unsplash.com/photo-1519915212116-7cfef71f1d3e?w=800&q=80',
        category: 'Fruit',
        stock: 14,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: 'cake-6',
        name: 'Carrot Cake Supreme',
        description: 'Moist carrot cake with walnuts, raisins, and cream cheese frosting.',
        price: 43.99,
        image: 'https://images.unsplash.com/photo-1621303837174-89787a7d4729?w=800&q=80',
        category: 'Specialty',
        stock: 10,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: 'cake-7',
        name: 'Tiramisu Cake',
        description: 'Italian-inspired tiramisu cake with coffee-soaked layers and mascarpone cream.',
        price: 52.99,
        image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=800&q=80',
        category: 'Specialty',
        stock: 8,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: 'cake-8',
        name: 'Black Forest Cake',
        description: 'Traditional Black Forest cake with chocolate, cherries, and whipped cream.',
        price: 48.99,
        image: 'https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?w=800&q=80',
        category: 'Chocolate',
        stock: 11,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: 'cake-9',
        name: 'Coconut Paradise',
        description: 'Tropical coconut cake with coconut cream and toasted coconut flakes.',
        price: 44.99,
        image: 'https://images.unsplash.com/photo-1562440499-64c9a111f713?w=800&q=80',
        category: 'Specialty',
        stock: 13,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: 'cake-10',
        name: 'Matcha Green Tea Cake',
        description: 'Delicate matcha cake with white chocolate ganache and matcha powder.',
        price: 46.99,
        image: 'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?w=800&q=80',
        category: 'Specialty',
        stock: 9,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: 'cake-11',
        name: 'Funfetti Birthday Cake',
        description: 'Colorful funfetti cake with vanilla buttercream and rainbow sprinkles.',
        price: 38.99,
        image: 'https://images.unsplash.com/photo-1558636508-e0db3814bd1d?w=800&q=80',
        category: 'Vanilla',
        stock: 22,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: 'cake-12',
        name: 'Salted Caramel Cake',
        description: 'Decadent caramel cake with salted caramel drizzle and buttercream.',
        price: 50.99,
        image: 'https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=800&q=80',
        category: 'Specialty',
        stock: 7,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ];

    products.forEach(product => this.products.set(product.id, product));

    const reviews: Review[] = [
      {
        id: 'review-1',
        productId: 'cake-1',
        userId: 'user-1',
        userName: 'Sarah Johnson',
        rating: 5,
        comment: 'Absolutely delicious! The chocolate ganache was perfect.',
        createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
      },
      {
        id: 'review-2',
        productId: 'cake-1',
        userId: 'user-2',
        userName: 'Mike Chen',
        rating: 5,
        comment: 'Best chocolate cake I have ever had!',
        createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
      },
      {
        id: 'review-3',
        productId: 'cake-2',
        userId: 'user-3',
        userName: 'Emily Davis',
        rating: 4,
        comment: 'Great vanilla cake, very fresh and tasty!',
        createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
      },
      {
        id: 'review-4',
        productId: 'cake-3',
        userId: 'user-4',
        userName: 'David Wilson',
        rating: 5,
        comment: 'Perfect for our anniversary! Everyone loved it.',
        createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
      },
    ];

    reviews.forEach(review => this.reviews.set(review.id, review));
  }

  getUsers(): User[] {
    return Array.from(this.users.values());
  }

  getUserById(id: string): User | undefined {
    return this.users.get(id);
  }

  getUserByEmail(email: string): User | undefined {
    return Array.from(this.users.values()).find(user => user.email === email);
  }

  createUser(user: Omit<User, 'id' | 'createdAt' | 'updatedAt'>): User {
    const newUser: User = {
      ...user,
      id: `user-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.users.set(newUser.id, newUser);
    return newUser;
  }

  updateUser(id: string, updates: Partial<User>): User | undefined {
    const user = this.users.get(id);
    if (!user) return undefined;
    const updatedUser = { ...user, ...updates, updatedAt: new Date() };
    this.users.set(id, updatedUser);
    return updatedUser;
  }

  deleteUser(id: string): boolean {
    return this.users.delete(id);
  }

  getProducts(): Product[] {
    return Array.from(this.products.values());
  }

  getProductById(id: string): Product | undefined {
    return this.products.get(id);
  }

  createProduct(product: Omit<Product, 'id' | 'createdAt' | 'updatedAt'>): Product {
    const newProduct: Product = {
      ...product,
      id: `cake-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.products.set(newProduct.id, newProduct);
    return newProduct;
  }

  updateProduct(id: string, updates: Partial<Product>): Product | undefined {
    const product = this.products.get(id);
    if (!product) return undefined;
    const updatedProduct = { ...product, ...updates, updatedAt: new Date() };
    this.products.set(id, updatedProduct);
    return updatedProduct;
  }

  deleteProduct(id: string): boolean {
    return this.products.delete(id);
  }

  getReviewsByProductId(productId: string): Review[] {
    return Array.from(this.reviews.values()).filter(
      review => review.productId === productId
    );
  }

  createReview(review: Omit<Review, 'id' | 'createdAt'>): Review {
    const newReview: Review = {
      ...review,
      id: `review-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      createdAt: new Date(),
    };
    this.reviews.set(newReview.id, newReview);
    return newReview;
  }

  getCart(userId: string): Cart | undefined {
    return this.carts.get(userId);
  }

  updateCart(userId: string, items: CartItem[]): Cart {
    const cart: Cart = {
      userId,
      items,
      updatedAt: new Date(),
    };
    this.carts.set(userId, cart);
    return cart;
  }

  clearCart(userId: string): void {
    this.carts.delete(userId);
  }

  getOrders(): Order[] {
    return Array.from(this.orders.values());
  }

  getOrderById(id: string): Order | undefined {
    return this.orders.get(id);
  }

  getOrdersByUserId(userId: string): Order[] {
    return Array.from(this.orders.values()).filter(
      order => order.userId === userId
    );
  }

  createOrder(order: Omit<Order, 'id' | 'createdAt' | 'updatedAt'>): Order {
    const newOrder: Order = {
      ...order,
      id: `order-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.orders.set(newOrder.id, newOrder);
    return newOrder;
  }

  updateOrder(id: string, updates: Partial<Order>): Order | undefined {
    const order = this.orders.get(id);
    if (!order) return undefined;
    const updatedOrder = { ...order, ...updates, updatedAt: new Date() };
    this.orders.set(id, updatedOrder);
    return updatedOrder;
  }

  deleteOrder(id: string): boolean {
    return this.orders.delete(id);
  }
}

export const db = new InMemoryDatabase();
