import { NextResponse } from 'next/server';
import { getCurrentUser, hasPermission } from '@/lib/auth';
import fs from 'fs';
import path from 'path';

const dataFilePath = path.join(process.cwd(), 'src/app/Data/team1.json');

// GET - Fetch single team member
export async function GET(request, { params }) {
  try {
    const user = await getCurrentUser();
    if (!user || !hasPermission(user, 'teams')) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { id } = await params;
    const fileContents = fs.readFileSync(dataFilePath, 'utf8');
    const teams = JSON.parse(fileContents);
    const teamIndex = parseInt(id) - 1;

    if (teamIndex < 0 || teamIndex >= teams.length) {
      return NextResponse.json({ error: 'Team member not found' }, { status: 404 });
    }

    return NextResponse.json(teams[teamIndex]);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch team member' }, { status: 500 });
  }
}

// PUT - Update team member
export async function PUT(request, { params }) {
  try {
    const user = await getCurrentUser();
    if (!user || !hasPermission(user, 'teams')) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { id } = await params;
    const body = await request.json();
    const { img, title, desc } = body;

    if (!title || !desc) {
      return NextResponse.json({ error: 'Name and position are required' }, { status: 400 });
    }

    const fileContents = fs.readFileSync(dataFilePath, 'utf8');
    const teams = JSON.parse(fileContents);
    const teamIndex = parseInt(id) - 1;

    if (teamIndex < 0 || teamIndex >= teams.length) {
      return NextResponse.json({ error: 'Team member not found' }, { status: 404 });
    }

    teams[teamIndex] = {
      ...teams[teamIndex],
      img: img || teams[teamIndex].img,
      title,
      desc
    };

    fs.writeFileSync(dataFilePath, JSON.stringify(teams, null, 2));

    return NextResponse.json({ success: true, team: teams[teamIndex] });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to update team member' }, { status: 500 });
  }
}

// DELETE - Delete team member
export async function DELETE(request, { params }) {
  try {
    const user = await getCurrentUser();
    if (!user || !hasPermission(user, 'teams')) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { id } = await params;
    const fileContents = fs.readFileSync(dataFilePath, 'utf8');
    const teams = JSON.parse(fileContents);
    const teamIndex = parseInt(id) - 1;

    if (teamIndex < 0 || teamIndex >= teams.length) {
      return NextResponse.json({ error: 'Team member not found' }, { status: 404 });
    }

    teams.splice(teamIndex, 1);
    fs.writeFileSync(dataFilePath, JSON.stringify(teams, null, 2));

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to delete team member' }, { status: 500 });
  }
}

