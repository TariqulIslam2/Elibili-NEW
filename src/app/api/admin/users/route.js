import { NextResponse } from 'next/server';
import { getCurrentUser, hasPermission } from '@/lib/auth';
import bcrypt from 'bcryptjs';

// In-memory store for users (in production, use a database)
let users = [
  {
    id: 1,
    name: 'Admin User',
    email: 'admin@example.com',
    password: '$2b$10$XzmxyFi89PiZZ2dSFB1rTuyVpyM52HD1gFPGq2I5vxi9aXPYgTF1q', // admin123
    role: 'admin',
    status: 'active',
    createdAt: '2024-01-01'
  },
  {
    id: 2,
    name: 'Editor User',
    email: 'editor@example.com',
    password: '$2b$10$rrgRED6YOEQ9r9x5Bod/ROg2CZq1CeJJf8/o5h0EQSda6vR0/SJeG', // editor123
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

// GET - Fetch all users
export async function GET() {
  try {
    const user = await getCurrentUser();
    if (!user || !hasPermission(user, 'users')) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // Remove password from response
    const usersWithoutPassword = users.map(({ password, ...rest }) => rest);
    return NextResponse.json(usersWithoutPassword);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch users' }, { status: 500 });
  }
}

// POST - Create new user
export async function POST(request) {
  try {
    const user = await getCurrentUser();
    if (!user || !hasPermission(user, 'users')) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const { name, email, password, role, status } = body;

    if (!name || !email || !password || !role) {
      return NextResponse.json({ error: 'Name, email, password, and role are required' }, { status: 400 });
    }

    // Check if user already exists
    if (users.find(u => u.email === email)) {
      return NextResponse.json({ error: 'User with this email already exists' }, { status: 400 });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = {
      id: Math.max(...users.map(u => u.id)) + 1,
      name,
      email,
      password: hashedPassword,
      role,
      status: status || 'active',
      createdAt: new Date().toISOString().split('T')[0]
    };

    users.push(newUser);

    // Remove password from response
    const { password: _, ...userWithoutPassword } = newUser;
    return NextResponse.json({ success: true, user: userWithoutPassword }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to create user' }, { status: 500 });
  }
}

