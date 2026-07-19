import { NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';

export async function GET() {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized Session' }, { status: 401 });
    }

    const workouts = await db.workout.findMany({
      where: { userId: (session.user as any).id },
      include: { exercises: { include: { exercise: true } } },
      orderBy: { date: 'desc' },
    });

    return NextResponse.json(workouts);
  } catch (error) {
    return NextResponse.json({ error: 'Internal system fault during querying.' }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized Session' }, { status: 401 });
    }

    const body = await req.json();
    const { title, notes, sets } = body;

    const newWorkout = await db.workout.create({
      data: {
        title,
        notes,
        userId: (session.user as any).id,
        exercises: {
          create: sets.map((set: any) => ({
            reps: set.reps,
            weight: set.weight,
            exerciseId: set.exerciseId,
          })),
        },
      },
    });

    return NextResponse.json(newWorkout, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to record session volume.' }, { status: 500 });
  }
}
