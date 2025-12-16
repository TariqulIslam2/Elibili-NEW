import { NextResponse } from 'next/server';
import { getCurrentUser, hasPermission } from '@/lib/auth';
import fs from 'fs';
import path from 'path';

const dataFilePath = path.join(process.cwd(), 'src/app/Data/services1.json');

// GET - Fetch all services
export async function GET() {
  try {
    const user = await getCurrentUser();
    if (!user || !hasPermission(user, 'services')) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const fileContents = fs.readFileSync(dataFilePath, 'utf8');
    const services = JSON.parse(fileContents);
    return NextResponse.json(services);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch services' }, { status: 500 });
  }
}

// POST - Create new service
export async function POST(request) {
  try {
    const user = await getCurrentUser();
    if (!user || !hasPermission(user, 'services')) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const { icon, title, desc } = body;

    if (!title || !desc) {
      return NextResponse.json({ error: 'Title and description are required' }, { status: 400 });
    }

    const fileContents = fs.readFileSync(dataFilePath, 'utf8');
    const services = JSON.parse(fileContents);

    const newService = {
      icon: icon || '/assets/images/resource/icon1.png',
      title,
      desc
    };

    services.push(newService);
    fs.writeFileSync(dataFilePath, JSON.stringify(services, null, 2));

    return NextResponse.json({ success: true, service: newService }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to create service' }, { status: 500 });
  }
}

