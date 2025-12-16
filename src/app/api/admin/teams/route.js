import { NextResponse } from 'next/server';
import { getCurrentUser, hasPermission } from '@/lib/auth';
import fs from 'fs';
import path from 'path';

const dataFilePath = path.join(process.cwd(), 'src/app/Data/team1.json');

// GET - Fetch all team members
export async function GET() {
  try {
    const user = await getCurrentUser();
    if (!user || !hasPermission(user, 'teams')) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const fileContents = fs.readFileSync(dataFilePath, 'utf8');
    const teams = JSON.parse(fileContents);
    return NextResponse.json(teams);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch teams' }, { status: 500 });
  }
}

// POST - Create new team member
export async function POST(request) {
  try {
    const user = await getCurrentUser();
    if (!user || !hasPermission(user, 'teams')) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const { img, title, desc } = body;

    if (!title || !desc) {
      return NextResponse.json({ error: 'Name and position are required' }, { status: 400 });
    }

    const fileContents = fs.readFileSync(dataFilePath, 'utf8');
    const teams = JSON.parse(fileContents);

    const newTeam = {
      img: img || '/assets/images/resource/team.png',
      title,
      desc
    };

    teams.push(newTeam);
    fs.writeFileSync(dataFilePath, JSON.stringify(teams, null, 2));

    return NextResponse.json({ success: true, team: newTeam }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to create team member' }, { status: 500 });
  }
}

