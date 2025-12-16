import { NextResponse } from 'next/server';
import { getCurrentUser, hasPermission } from '@/lib/auth';
import fs from 'fs';
import path from 'path';

const dataFilePath = path.join(process.cwd(), 'src/app/Data/services1.json');

// GET - Fetch single service
export async function GET(request, { params }) {
  try {
    const user = await getCurrentUser();
    if (!user || !hasPermission(user, 'services')) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { id } = await params;
    const fileContents = fs.readFileSync(dataFilePath, 'utf8');
    const services = JSON.parse(fileContents);
    const serviceIndex = parseInt(id) - 1;

    if (serviceIndex < 0 || serviceIndex >= services.length) {
      return NextResponse.json({ error: 'Service not found' }, { status: 404 });
    }

    return NextResponse.json(services[serviceIndex]);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch service' }, { status: 500 });
  }
}

// PUT - Update service
export async function PUT(request, { params }) {
  try {
    const user = await getCurrentUser();
    if (!user || !hasPermission(user, 'services')) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { id } = await params;
    const body = await request.json();
    const { icon, title, desc } = body;

    if (!title || !desc) {
      return NextResponse.json({ error: 'Title and description are required' }, { status: 400 });
    }

    const fileContents = fs.readFileSync(dataFilePath, 'utf8');
    const services = JSON.parse(fileContents);
    const serviceIndex = parseInt(id) - 1;

    if (serviceIndex < 0 || serviceIndex >= services.length) {
      return NextResponse.json({ error: 'Service not found' }, { status: 404 });
    }

    services[serviceIndex] = {
      ...services[serviceIndex],
      icon: icon || services[serviceIndex].icon,
      title,
      desc
    };

    fs.writeFileSync(dataFilePath, JSON.stringify(services, null, 2));

    return NextResponse.json({ success: true, service: services[serviceIndex] });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to update service' }, { status: 500 });
  }
}

// DELETE - Delete service
export async function DELETE(request, { params }) {
  try {
    const user = await getCurrentUser();
    if (!user || !hasPermission(user, 'services')) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { id } = await params;
    const fileContents = fs.readFileSync(dataFilePath, 'utf8');
    const services = JSON.parse(fileContents);
    const serviceIndex = parseInt(id) - 1;

    if (serviceIndex < 0 || serviceIndex >= services.length) {
      return NextResponse.json({ error: 'Service not found' }, { status: 404 });
    }

    services.splice(serviceIndex, 1);
    fs.writeFileSync(dataFilePath, JSON.stringify(services, null, 2));

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to delete service' }, { status: 500 });
  }
}

