import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '../auth/[...nextauth]/route';
import { prisma } from '../../../lib/prisma';

export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const messages = await prisma.message.findMany({
    where: {
      OR: [
        { fromUserId: session.user.id },
        { toUserId: session.user.id },
      ],
    },
    include: {
      fromUser: { select: { name: true } },
      toUser: { select: { name: true } },
    },
    orderBy: { createdAt: 'desc' },
  });

  return NextResponse.json(messages);
}

export async function POST(request: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { content, toUserId } = await request.json();

  // Verificar se pode enviar
  if (session.user.role === 'student') {
    // Student só pode enviar para teacher
    const toUser = await prisma.user.findUnique({
      where: { id: toUserId },
      select: { role: true },
    });
    if (!toUser || toUser.role !== 'teacher') {
      return NextResponse.json({ error: 'Invalid recipient' }, { status: 400 });
    }
  } else {
    // Teacher pode enviar para students
    const toUser = await prisma.user.findUnique({
      where: { id: toUserId },
      select: { role: true },
    });
    if (!toUser || toUser.role !== 'student') {
      return NextResponse.json({ error: 'Invalid recipient' }, { status: 400 });
    }
  }

  const message = await prisma.message.create({
    data: {
      content,
      fromUserId: session.user.id,
      toUserId,
    },
    include: {
      fromUser: { select: { name: true } },
      toUser: { select: { name: true } },
    },
  });

  return NextResponse.json(message);
}