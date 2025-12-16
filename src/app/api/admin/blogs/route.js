import { NextResponse } from 'next/server';
import { getCurrentUser, hasPermission } from '@/lib/auth';
import fs from 'fs';
import path from 'path';

const dataFilePath = path.join(process.cwd(), 'src/app/Data/blog.json');

// GET - Fetch all blogs
export async function GET() {
  try {
    const user = await getCurrentUser();
    if (!user || !hasPermission(user, 'blog')) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const fileContents = fs.readFileSync(dataFilePath, 'utf8');
    const blogs = JSON.parse(fileContents);
    return NextResponse.json(blogs);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch blogs' }, { status: 500 });
  }
}

// POST - Create new blog
export async function POST(request) {
  try {
    const user = await getCurrentUser();
    if (!user || !hasPermission(user, 'blog')) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const { img, title, desc, content } = body;

    if (!title || !desc) {
      return NextResponse.json({ error: 'Title and description are required' }, { status: 400 });
    }

    const fileContents = fs.readFileSync(dataFilePath, 'utf8');
    const blogs = JSON.parse(fileContents);

    const newBlog = {
      img: img || '/assets/images/resource/blog1.jpg',
      title,
      desc,
      content: content || desc
    };

    blogs.push(newBlog);
    fs.writeFileSync(dataFilePath, JSON.stringify(blogs, null, 2));

    return NextResponse.json({ success: true, blog: newBlog }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to create blog' }, { status: 500 });
  }
}

