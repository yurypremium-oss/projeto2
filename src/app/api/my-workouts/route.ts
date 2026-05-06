import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '../auth/[...nextauth]/route';
import { prisma } from '../../../lib/prisma';

export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session || session.user.role !== 'student') {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const workouts = await prisma.workout.findMany({
    where: {
      student: {
        userId: session.user.id,
      },
    },
    include: {
      exercises: true,
    },
  });

  return NextResponse.json(workouts);
}