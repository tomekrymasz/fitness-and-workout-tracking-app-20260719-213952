import { NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';

export async function DELETE(req: Request, { params }: { params: { id: string } }) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized Session' }, { status: 401 });
    }

    const workout = await db.workout.findUnique({
      where: { id: params.id },
    });

    if (!workout || workout.userId !== (session.user as any).id) {
      return NextResponse.json({ error: 'Record resource access denied.' }, { status: 403 });
    }

    await db.workout.delete({
      where: { id: params.id },
    });

    return NextResponse.json({ success: true, message: 'Mechanical stress record deleted cleanly.' });
  } catch (error) {
    return NextResponse.json({ error: 'Process fault during deletion.' }, { status: 500 });
  }
}
