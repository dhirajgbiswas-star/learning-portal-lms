import { PrismaClient, Role } from "@prisma/client";
import bcrypt from "bcryptjs";
import {
  COURSE_CATALOG,
  buildCourseDescription,
  serializeLesson,
} from "./courseMaterials";

const prisma = new PrismaClient();

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

const FIRST_NAMES = [
  "Olivia", "Liam", "Emma", "Noah", "Ava", "Ethan", "Sophia", "Mason",
  "Isabella", "Lucas", "Mia", "Logan", "Amelia", "James", "Harper", "Aiden",
  "Evelyn", "Jackson", "Abigail", "Sebastian", "Ella", "Daniel", "Grace",
  "Henry", "Chloe", "Owen", "Zoe", "Caleb", "Lily", "Nathan", "Aria",
  "Ryan", "Layla", "Dylan", "Nora", "Adrian", "Hazel", "Leo", "Aurora",
  "Julian", "Scarlett", "Gabriel", "Penelope", "Isaac", "Victoria",
  "Wyatt", "Stella", "Hudson", "Maya", "Ezra",
];

const LAST_NAMES = [
  "Smith", "Johnson", "Williams", "Brown", "Jones", "Garcia", "Miller",
  "Davis", "Rodriguez", "Martinez", "Hernandez", "Lopez", "Gonzalez",
  "Wilson", "Anderson", "Thomas", "Taylor", "Moore", "Jackson", "Martin",
  "Lee", "Perez", "Thompson", "White", "Harris", "Sanchez", "Clark",
  "Ramirez", "Lewis", "Robinson", "Walker", "Young", "Allen", "King",
  "Wright", "Scott", "Torres", "Nguyen", "Hill", "Flores", "Green",
  "Adams", "Nelson", "Baker", "Hall", "Rivera", "Campbell", "Mitchell",
  "Carter", "Roberts",
];

function fullName(i: number): string {
  const first = FIRST_NAMES[i % FIRST_NAMES.length];
  const last = LAST_NAMES[(i * 7) % LAST_NAMES.length];
  return `${first} ${last}`;
}

const GRADES = ["Year 7", "Year 8", "Year 9", "Year 10", "Year 11", "Year 12"];

// ---------------------------------------------------------------------------
// Seed
// ---------------------------------------------------------------------------

async function main() {
  console.log("Seeding database...");

  // Clean slate so the seed is repeatable. Order respects FK constraints.
  await prisma.notification.deleteMany();
  await prisma.payment.deleteMany();
  await prisma.message.deleteMany();
  await prisma.submission.deleteMany();
  await prisma.assignment.deleteMany();
  await prisma.progress.deleteMany();
  await prisma.enrollment.deleteMany();
  await prisma.lesson.deleteMany();
  await prisma.module.deleteMany();
  await prisma.course.deleteMany();
  await prisma.studentProfile.deleteMany();
  await prisma.user.deleteMany();

  const password = await bcrypt.hash("password123", 10);

  // --- Admins / Teachers (10 + 1 demo) -------------------------------------
  const admins: { id: string }[] = [];

  const demoAdmin = await prisma.user.create({
    data: { name: "Ada Admin", email: "admin@lms.test", passwordHash: password, role: Role.ADMIN },
  });
  admins.push(demoAdmin);

  for (let i = 1; i <= 10; i++) {
    const a = await prisma.user.create({
      data: {
        name: fullName(i + 3),
        email: `teacher${i}@lms.test`,
        passwordHash: password,
        role: Role.ADMIN,
      },
    });
    admins.push(a);
  }

  // --- Parents (20 + 1 demo) -----------------------------------------------
  const parents: { id: string }[] = [];

  const demoParent = await prisma.user.create({
    data: { name: "Pat Parent", email: "parent@lms.test", passwordHash: password, role: Role.PARENT },
  });
  parents.push(demoParent);

  for (let i = 1; i <= 20; i++) {
    const p = await prisma.user.create({
      data: {
        name: fullName(i + 15),
        email: `parent${i}@lms.test`,
        passwordHash: password,
        role: Role.PARENT,
      },
    });
    parents.push(p);
  }

  // --- Students (20 + 1 demo), each linked to a parent ---------------------
  const students: { id: string }[] = [];

  const demoStudent = await prisma.user.create({
    data: {
      name: "Sam Student",
      email: "student@lms.test",
      passwordHash: password,
      role: Role.STUDENT,
      studentProfile: { create: { parentId: demoParent.id, grade: "Year 10" } },
    },
  });
  students.push(demoStudent);

  for (let i = 1; i <= 20; i++) {
    const parent = parents[i % parents.length];
    const s = await prisma.user.create({
      data: {
        name: fullName(i + 30),
        email: `student${i}@lms.test`,
        passwordHash: password,
        role: Role.STUDENT,
        studentProfile: {
          create: { parentId: parent.id, grade: GRADES[i % GRADES.length] },
        },
      },
    });
    students.push(s);
  }

  console.log(
    `Created ${admins.length} admins/teachers, ${parents.length} parents, ${students.length} students.`,
  );

  // --- Courses with weekly modules, lessons & assignments ------------------
  const courseIds: string[] = [];

  for (let c = 0; c < COURSE_CATALOG.length; c++) {
    const cs = COURSE_CATALOG[c];
    const creator = admins[c % admins.length];

    const course = await prisma.course.create({
      data: {
        title: cs.title,
        description: buildCourseDescription(cs.description, cs.references),
        price: cs.price,
        published: true,
        createdById: creator.id,
        modules: {
          create: cs.weeks.map((week, w) => ({
            title: `Week ${w + 1}: ${week.topic}`,
            order: w + 1,
            lessons: {
              create: week.lessons.map((lesson, l) => ({
                title: lesson.title,
                content: serializeLesson(lesson.material),
                duration: 25 * 60 + ((w + l) % 4) * 10 * 60,
                order: l + 1,
              })),
            },
          })),
        },
        assignments: {
          create: [
            {
              title: `${cs.title}: Mid-course Project`,
              description: `Apply what you learned in the first half of ${cs.title}.`,
              dueDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000),
              maxMarks: 100,
            },
            {
              title: `${cs.title}: Final Assessment`,
              description: `A capstone covering the full ${cs.title} syllabus.`,
              dueDate: new Date(Date.now() + 42 * 24 * 60 * 60 * 1000),
              maxMarks: 100,
            },
          ],
        },
      },
    });
    courseIds.push(course.id);
  }

  console.log(`Created ${courseIds.length} courses (each with 6 weekly modules + lessons).`);

  // --- Enrollments + progress (each student in 3 courses) ------------------
  let enrollmentCount = 0;
  for (let s = 0; s < students.length; s++) {
    const student = students[s];
    for (let k = 0; k < 3; k++) {
      const courseId = courseIds[(s + k) % courseIds.length];
      await prisma.enrollment.create({
        data: { studentId: student.id, courseId },
      });
      await prisma.progress.create({
        data: {
          studentId: student.id,
          courseId,
          completion: ((s * 17 + k * 31) % 100),
        },
      });
      enrollmentCount++;
    }
  }

  console.log(`Created ${enrollmentCount} enrollments with progress.`);

  // --- A few graded submissions to make dashboards feel alive --------------
  const firstAssignments = await prisma.assignment.findMany({
    where: { title: { contains: "Mid-course" } },
    take: COURSE_CATALOG.length,
  });

  let submissionCount = 0;
  for (let s = 0; s < Math.min(students.length, 12); s++) {
    const student = students[s];
    const assignment = firstAssignments[s % firstAssignments.length];
    if (!assignment) continue;
    const graded = s % 2 === 0;
    await prisma.submission.create({
      data: {
        assignmentId: assignment.id,
        studentId: student.id,
        text: "Here is my submission for the project.",
        marks: graded ? 70 + (s % 30) : null,
        feedback: graded ? "Solid work — review the feedback notes." : null,
        gradedAt: graded ? new Date() : null,
      },
    });
    submissionCount++;
  }

  console.log(`Created ${submissionCount} submissions.`);

  console.log("\nSeed complete.\n");
  console.log("Demo accounts (password for all: password123):");
  console.log("  Admin   -> admin@lms.test     (also teacher1..teacher10@lms.test)");
  console.log("  Parent  -> parent@lms.test    (also parent1..parent20@lms.test)");
  console.log("  Student -> student@lms.test   (also student1..student20@lms.test)");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
