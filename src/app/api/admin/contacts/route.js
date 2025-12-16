import { NextResponse } from 'next/server';
import { getCurrentUser, hasPermission } from '@/lib/auth';

// In-memory store for contact messages (in production, use a database)
let contacts = [
  {
    id: 1,
    name: 'John Doe',
    email: 'john@example.com',
    subject: 'Inquiry about services',
    message: 'I would like to know more about your services.',
    createdAt: '2024-01-15T10:30:00Z',
    status: 'new'
  },
  {
    id: 2,
    name: 'Jane Smith',
    email: 'jane@example.com',
    subject: 'Partnership opportunity',
    message: 'We are interested in partnering with your company.',
    createdAt: '2024-01-20T14:15:00Z',
    status: 'read'
  },
  {
    id: 3,
    name: 'Bob Johnson',
    email: 'bob@example.com',
    subject: 'Support request',
    message: 'I need help with my account.',
    createdAt: '2024-02-01T09:00:00Z',
    status: 'new'
  }
];

// GET - Fetch all contact messages
export async function GET() {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // Sort by newest first
    const sortedContacts = [...contacts].sort((a, b) => 
      new Date(b.createdAt) - new Date(a.createdAt)
    );

    return NextResponse.json(sortedContacts);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch contacts' }, { status: 500 });
  }
}

// DELETE - Delete contact message
export async function DELETE(request) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json({ error: 'Contact ID is required' }, { status: 400 });
    }

    const contactIndex = contacts.findIndex(c => c.id === parseInt(id));
    if (contactIndex === -1) {
      return NextResponse.json({ error: 'Contact not found' }, { status: 404 });
    }

    contacts.splice(contactIndex, 1);
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to delete contact' }, { status: 500 });
  }
}

// PUT - Update contact message (mark as read, etc.)
export async function PUT(request) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const { id, status } = body;

    if (!id) {
      return NextResponse.json({ error: 'Contact ID is required' }, { status: 400 });
    }

    const contactIndex = contacts.findIndex(c => c.id === parseInt(id));
    if (contactIndex === -1) {
      return NextResponse.json({ error: 'Contact not found' }, { status: 404 });
    }

    if (status) {
      contacts[contactIndex].status = status;
    }

    return NextResponse.json({ success: true, contact: contacts[contactIndex] });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to update contact' }, { status: 500 });
  }
}

