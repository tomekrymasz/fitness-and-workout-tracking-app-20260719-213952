const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  console.log('Seeding fitness database...');

  // 1. Core Exercises
  const exercises = [
    { name: 'Barbell Back Squat', category: 'Legs', description: 'Primary lower body compound lift.' },
    { name: 'Flat Bench Press', category: 'Chest', description: 'Primary horizontal pushing movement.' },
    { name: 'Conventional Deadlift', category: 'Back', description: 'Primary hip hinge movement.' },
    { name: 'Overhead Press', category: 'Shoulders', description: 'Primary vertical pushing movement.' },
    { name: 'Pull-Ups', category: 'Back', description: 'Vertical pulling movement using bodyweight.' },
  ];

  for (const ex of exercises) {
    await prisma.exercise.upsert({
      where: { name: ex.name },
      update: {},
      create: ex,
    });
  }

  // 2. Sample Admin, Coach, and User
  const admin = await prisma.user.upsert({
    where: { email: 'admin@fitflow.com' },
    update: {},
    create: {
      email: 'admin@fitflow.com',
      name: 'System Admin',
      role: 'ADMIN',
      subscriptionTier: 'COACH_PRO',
    },
  });

  const coach = await prisma.user.upsert({
    where: { email: 'coach@fitflow.com' },
    update: {},
    create: {
      email: 'coach@fitflow.com',
      name: 'Coach Marcus',
      role: 'COACH',
      subscriptionTier: 'COACH_PRO',
    },
  });

  const client = await prisma.user.upsert({
    where: { email: 'client@fitflow.com' },
    update: {},
    create: {
      email: 'client@fitflow.com',
      name: 'Jane Doe',
      role: 'USER',
      subscriptionTier: 'PREMIUM',
      coachId: coach.id,
    },
  });

  console.log('Database seeded successfully with foundational assets.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
