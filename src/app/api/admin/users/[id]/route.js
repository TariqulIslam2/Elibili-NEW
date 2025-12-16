import { NextResponse } from 'next/server';
import { getCurrentUser, hasPermission } from '@/lib/auth';
import bcrypt from 'bcryptjs';

// Import users array (in production, use a database)
// This is a simplified version - in real app, use proper data persistence
let users = [
  {
    id: 1,
    name: 'Admin User',
    email: 'admin@example.com',
    password: '$2b$10$XzmxyFi89PiZZ2dSFB1rTuyVpyM52HD1gFPGq2I5vxi9aXPYgTF1q',
    role: 'admin',
    status: 'active',
    createdAt: '2024-01-01'
  },
  {
    id: 2,
    name: 'Editor User',
    email: 'editor@example.com',
    password: '$2b$10$rrgRED6YOEQ9r9x5Bod/ROg2CZq1CeJJf8/o5h0EQSda6vR0/SJeG',
    role: 'editor',
    status: 'active',
    createdAt: '2024-01-05'
  },
  {
    id: 3,
    name: 'John Doe',
    email: 'john@example.com',
    password: '$2b$10$rrgRED6YOEQ9r9x5Bod/ROg2CZq1CeJJf8/o5h0EQSda6vR0/SJeG',
    role: 'editor',
    status: 'active',
    createdAt: '2024-01-10'
  },
  {
    id: 4,
    name: 'Jane Smith',
    email: 'jane@example.com',
    password: '$2b$10$rrgRED6YOEQ9r9x5Bod/ROg2CZq1CeJJf8/o5h0EQSda6vR0/SJeG',
    role: 'viewer',
    status: 'inactive',
    createdAt: '2024-01-15'
  }
];

// GET - Fetch single user
export async function GET(request, { params }) {
  try {
    const user = await getCurrentUser();
    if (!user || !hasPermission(user, 'users')) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { id } = await params;
    const userId = parseInt(id);
    const foundUser = users.find(u => u.id === userId);

    if (!foundUser) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    const { password, ...userWithoutPassword } = foundUser;
    return NextResponse.json(userWithoutPassword);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch user' }, { status: 500 });
  }
}

// PUT - Update user
export async function PUT(request, { params }) {
  try {
    const user = await getCurrentUser();
    if (!user || !hasPermission(user, 'users')) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { id } = await params;
    const userId = parseInt(id);
    const body = await request.json();
    const { name, email, password, role, status } = body;

    const userIndex = users.findIndex(u => u.id === userId);
    if (userIndex === -1) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    // Check if email is being changed and already exists
    if (email && email !== users[userIndex].email) {
      if (users.find(u => u.email === email && u.id !== userId)) {
        return NextResponse.json({ error: 'User with this email already exists' }, { status: 400 });
      }
    }

    // Update user
    if (name) users[userIndex].name = name;
    if (email) users[userIndex].email = email;
    if (password) {
      users[userIndex].password = await bcrypt.hash(password, 10);
    }
    if (role) users[userIndex].role = role;
    if (status) users[userIndex].status = status;

    const { password: _, ...userWithoutPassword } = users[userIndex];
    return NextResponse.json({ success: true, user: userWithoutPassword });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to update user' }, { status: 500 });
  }
}

// DELETE - Delete user
export async function DELETE(request, { params }) {
  try {
    const user = await getCurrentUser();
    if (!user || !hasPermission(user, 'users')) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { id } = await params;
    const userId = parseInt(id);

    // Prevent deleting yourself
    if (user.id === userId.toString()) {
      return NextResponse.json({ error: 'Cannot delete your own account' }, { status: 400 });
    }

    const userIndex = users.findIndex(u => u.id === userId);
    if (userIndex === -1) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    users.splice(userIndex, 1);
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to delete user' }, { status: 500 });
  }
}

