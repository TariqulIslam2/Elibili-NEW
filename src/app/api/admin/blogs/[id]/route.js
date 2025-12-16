import { NextResponse } from 'next/server';
import { getCurrentUser, hasPermission } from '@/lib/auth';
import fs from 'fs';
import path from 'path';

const dataFilePath = path.join(process.cwd(), 'src/app/Data/blog.json');

// GET - Fetch single blog
export async function GET(request, { params }) {
  try {
    const user = await getCurrentUser();
    if (!user || !hasPermission(user, 'blog')) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { id } = await params;
    const fileContents = fs.readFileSync(dataFilePath, 'utf8');
    const blogs = JSON.parse(fileContents);
    const blogIndex = parseInt(id) - 1;

    if (blogIndex < 0 || blogIndex >= blogs.length) {
      return NextResponse.json({ error: 'Blog not found' }, { status: 404 });
    }

    return NextResponse.json(blogs[blogIndex]);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch blog' }, { status: 500 });
  }
}

// PUT - Update blog
export async function PUT(request, { params }) {
  try {
    const user = await getCurrentUser();
    if (!user || !hasPermission(user, 'blog')) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { id } = await params;
    const body = await request.json();
    const { img, title, desc, content } = body;

    if (!title || !desc) {
      return NextResponse.json({ error: 'Title and description are required' }, { status: 400 });
    }

    const fileContents = fs.readFileSync(dataFilePath, 'utf8');
    const blogs = JSON.parse(fileContents);
    const blogIndex = parseInt(id) - 1;

    if (blogIndex < 0 || blogIndex >= blogs.length) {
      return NextResponse.json({ error: 'Blog not found' }, { status: 404 });
    }

    blogs[blogIndex] = {
      ...blogs[blogIndex],
      img: img || blogs[blogIndex].img,
      title,
      desc,
      content: content || desc
    };

    fs.writeFileSync(dataFilePath, JSON.stringify(blogs, null, 2));

    return NextResponse.json({ success: true, blog: blogs[blogIndex] });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to update blog' }, { status: 500 });
  }
}

// DELETE - Delete blog
export async function DELETE(request, { params }) {
  try {
    const user = await getCurrentUser();
    if (!user || !hasPermission(user, 'blog')) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { id } = await params;
    const fileContents = fs.readFileSync(dataFilePath, 'utf8');
    const blogs = JSON.parse(fileContents);
    const blogIndex = parseInt(id) - 1;

    if (blogIndex < 0 || blogIndex >= blogs.length) {
      return NextResponse.json({ error: 'Blog not found' }, { status: 404 });
    }

    blogs.splice(blogIndex, 1);
    fs.writeFileSync(dataFilePath, JSON.stringify(blogs, null, 2));

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to delete blog' }, { status: 500 });
  }
}

