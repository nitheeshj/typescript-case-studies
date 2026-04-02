type Learner = { id: string; quizzesCompleted: number };
type Instructor = { id: string; coursesTaught: number };
type Admin = { id: string; accessLevel: "basic" | "super" };


// 1 Create a type called InstructorOrAdmin that can be either an Instructor or an Admin.
type InstructorOrAdmin = Instructor | Admin ;


// 2 ReadonlyAssignment
type Assignment = { title: string; dueDate: Date; points: number; };

type ReadonlyAssignment = Readonly<Assignment>;

//input examples
const a1: ReadonlyAssignment = {
  title: "Computer Networks",
  dueDate: new Date("2026-05-15"),
  points: 100
};

console.log(a1);

//a1.title = "Advanced TS";
//a1.points = 200;


const a2: ReadonlyAssignment = {
  title: "Data Structures and Algorithms",
  dueDate: new Date(),
  points: 50
};

a2.dueDate.setFullYear(2030);

console.log(a2);


// 3 StatsAsStrings
type LearnerStats = { quizzes: number; videos: number; assignments: number; };

type StatsAsStrings = {
  [K in keyof LearnerStats]: string;
};

//testing
const stats: StatsAsStrings = {
  quizzes: "10",
  videos: "5",
  assignments: "3"
};

