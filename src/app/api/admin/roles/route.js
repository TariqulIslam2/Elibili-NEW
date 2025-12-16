import { NextResponse } from 'next/server';
import { getCurrentUser, hasPermission } from '@/lib/auth';

// In-memory store for roles (in production, use a database)
let roles = [
  {
    id: 1,
    name: 'Admin',
    description: 'Full access to all features',
    permissions: ['dashboard', 'blog', 'services', 'teams', 'subscribers', 'users', 'roles']
  },
  {
    id: 2,
    name: 'Editor',
    description: 'Can manage content (blog, services)',
    permissions: ['dashboard', 'blog', 'services']
  },
  {
    id: 3,
    name: 'Viewer',
    description: 'Read-only access',
    permissions: ['dashboard']
  }
];

// GET - Fetch all roles
export async function GET() {
  try {
    const user = await getCurrentUser();
    if (!user || !hasPermission(user, 'roles')) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    return NextResponse.json(roles);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch roles' }, { status: 500 });
  }
}

// PUT - Update role permissions
export async function PUT(request) {
  try {
    const user = await getCurrentUser();
    if (!user || !hasPermission(user, 'roles')) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const { roleId, permissions } = body;

    if (!roleId || !Array.isArray(permissions)) {
      return NextResponse.json({ error: 'Role ID and permissions array are required' }, { status: 400 });
    }

    const roleIndex = roles.findIndex(r => r.id === roleId);
    if (roleIndex === -1) {
      return NextResponse.json({ error: 'Role not found' }, { status: 404 });
    }

    roles[roleIndex].permissions = permissions;
    return NextResponse.json({ success: true, role: roles[roleIndex] });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to update role' }, { status: 500 });
  }
}

// POST - Assign role to user
export async function POST(request) {
  try {
    const user = await getCurrentUser();
    if (!user || !hasPermission(user, 'roles')) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const { userId, roleId } = body;

    if (!userId || !roleId) {
      return NextResponse.json({ error: 'User ID and Role ID are required' }, { status: 400 });
    }

    // In a real app, update user in database
    // For now, return success
    return NextResponse.json({ success: true, message: 'Role assigned successfully' });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to assign role' }, { status: 500 });
  }
}

