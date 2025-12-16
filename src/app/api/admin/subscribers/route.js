import { NextResponse } from 'next/server';
import { getCurrentUser, hasPermission } from '@/lib/auth';

// In-memory store for subscribers (in production, use a database)
let subscribers = [
  { id: 1, email: 'subscriber1@example.com', subscribedAt: '2024-01-15', status: 'active' },
  { id: 2, email: 'subscriber2@example.com', subscribedAt: '2024-01-20', status: 'active' },
  { id: 3, email: 'subscriber3@example.com', subscribedAt: '2024-02-01', status: 'active' },
  { id: 4, email: 'subscriber4@example.com', subscribedAt: '2024-02-10', status: 'unsubscribed' },
  { id: 5, email: 'subscriber5@example.com', subscribedAt: '2024-02-15', status: 'active' },
];

// GET - Fetch all subscribers
export async function GET() {
  try {
    const user = await getCurrentUser();
    if (!user || !hasPermission(user, 'subscribers')) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    return NextResponse.json(subscribers);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch subscribers' }, { status: 500 });
  }
}

// GET - Export CSV
export async function POST(request) {
  try {
    const user = await getCurrentUser();
    if (!user || !hasPermission(user, 'subscribers')) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    if (body.action !== 'export') {
      return NextResponse.json({ error: 'Invalid action' }, { status: 400 });
    }

    // Generate CSV
    const headers = ['ID', 'Email', 'Subscribed At', 'Status'];
    const csvRows = [
      headers.join(','),
      ...subscribers.map(sub => [
        sub.id,
        sub.email,
        sub.subscribedAt,
        sub.status
      ].join(','))
    ];

    const csv = csvRows.join('\n');

    return NextResponse.json({ success: true, csv });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to export CSV' }, { status: 500 });
  }
}

