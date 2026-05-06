import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '../auth/[...nextauth]/route';
import { prisma } from '../../../lib/prisma';

export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session || session.user.role !== 'teacher') {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const workouts = await prisma.workout.findMany({
    where: {
      student: {
        teacherId: session.user.id,
      },
    },
    include: {
      student: true,
      exercises: true,
    },
  });

  return NextResponse.json(workouts);
}

export async function POST(request: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session || session.user.role !== 'teacher') {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { studentId, name, exercises } = await request.json();

  // Verificar se o student pertence ao teacher
  const student = await prisma.student.findFirst({
    where: {
      id: studentId,
      teacherId: session.user.id,
    },
  });

  if (!student) {
    return NextResponse.json({ error: 'Student not found' }, { status: 404 });
  }

  const workout = await prisma.workout.create({
    data: {
      name,
      studentId,
      exercises: {
        create: exercises.map((ex: any) => ({
          name: ex.name,
          description: ex.description,
          youtubeUrl: ex.youtubeUrl,
        })),
      },
    },
    include: {
      exercises: true,
    },
  });

  return NextResponse.json(workout);
}