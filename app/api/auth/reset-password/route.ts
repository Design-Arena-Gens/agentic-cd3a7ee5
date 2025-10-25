import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/database';
import { hashPassword, generateResetToken } from '@/lib/auth';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email, token, newPassword } = body;

    if (email && !token && !newPassword) {
      const user = db.getUserByEmail(email);
      if (!user) {
        return NextResponse.json(
          { message: 'If the email exists, a reset link will be sent' },
          { status: 200 }
        );
      }

      const resetToken = generateResetToken();
      const resetTokenExpiry = new Date(Date.now() + 3600000);

      db.updateUser(user.id, {
        resetToken,
        resetTokenExpiry,
      });

      return NextResponse.json({
        message: 'Password reset token generated',
        token: resetToken,
      });
    }

    if (email && token && newPassword) {
      const user = db.getUserByEmail(email);
      if (!user || !user.resetToken || !user.resetTokenExpiry) {
        return NextResponse.json(
          { error: 'Invalid or expired reset token' },
          { status: 400 }
        );
      }

      if (user.resetToken !== token || user.resetTokenExpiry < new Date()) {
        return NextResponse.json(
          { error: 'Invalid or expired reset token' },
          { status: 400 }
        );
      }

      if (newPassword.length < 8) {
        return NextResponse.json(
          { error: 'Password must be at least 8 characters' },
          { status: 400 }
        );
      }

      const hashedPassword = await hashPassword(newPassword);
      db.updateUser(user.id, {
        password: hashedPassword,
        resetToken: undefined,
        resetTokenExpiry: undefined,
      });

      return NextResponse.json({
        message: 'Password reset successful',
      });
    }

    return NextResponse.json(
      { error: 'Invalid request' },
      { status: 400 }
    );
  } catch (error) {
    console.error('Password reset error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
