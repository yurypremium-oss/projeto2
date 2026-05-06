import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '../auth/[...nextauth]/route';
import { prisma } from '../../../lib/prisma';

export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session || session.user.role !== 'teacher') {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const students = await prisma.student.findMany({
    where: { teacherId: session.user.id },
    select: {
      user: {
        select: { id: true, name: true },
      },
    },
  });

  const recipients = students.map((s) => s.user);

  return NextResponse.json(recipients);
}