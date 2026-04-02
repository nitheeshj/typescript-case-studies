// Abstract Base Class
abstract class Content {
  public readonly title: string;
  public readonly author: string;
  private published: boolean = false;

  constructor(title: string, author: string) {
    this.title = title;
    this.author = author;
  }

  public publish(): void {
    this.published = true;
  }

  protected isPublished(): boolean {
    return this.published;
  }

  abstract getType(): string;
}

// Quiz Class
class Quiz extends Content {
  private questions: string[];

  constructor(title: string, author: string, questions: string[] = []) {
    super(title, author);
    this.questions = questions;
  }

  public addQuestion(question: string, isInstructor: boolean): void {
    if (!this.isPublished() && isInstructor) {
      this.questions.push(question);
    } else {
      throw new Error("Cannot add questions after publishing or if not an instructor.");
    }
  }

  public getQuestions(): string[] {
    return [...this.questions];
  }

  getType(): string {
    return "Quiz";
  }
}

// Lesson Class
class Lesson extends Content {
  private content: string;

  constructor(title: string, author: string, content: string) {
    super(title, author);
    this.content = content;
  }

  public editContent(newContent: string, isInstructor: boolean): void {
    if (!this.isPublished() && isInstructor) {
      this.content = newContent;
    } else {
      throw new Error("Cannot edit content after publishing or if not an instructor.");
    }
  }

  public getContent(): string {
    return this.content;
  }

  getType(): string {
    return "Lesson";
  }
}

// Assignment Class
class Assignment extends Content {
  private dueDate: Date;

  constructor(title: string, author: string, dueDate: Date) {
    super(title, author);
    this.dueDate = dueDate;
  }

  public setDueDate(newDate: Date, isInstructor: boolean): void {
    if (!this.isPublished() && isInstructor) {
      this.dueDate = newDate;
    } else {
      throw new Error("Cannot modify due date after publishing or if not an instructor.");
    }
  }

  public getDueDate(): Date {
    return this.dueDate;
  }

  getType(): string {
    return "Assignment";
  }
}

// Testing

//objects
const quiz = new Quiz("JS Basics", "Nitheesh");
const lesson = new Lesson("OOP Concepts", "Nitheesh", "Initial content");
const assignment = new Assignment("DSA Homework", "Nitheesh", new Date());

// Instructor actions
quiz.addQuestion("What is closure?", true);
lesson.editContent("Updated content", true);
assignment.setDueDate(new Date("2026-04-01"), true);

// Publish content
quiz.publish();
lesson.publish();
assignment.publish();

//Trying illegal actions
//quiz.addQuestion("Another Q", true); 
//lesson.editContent("Hack", true); 
//assignment.setDueDate(new Date(), true); 

// View data
console.log("Quiz:", quiz.getQuestions());
console.log("Lesson:", lesson.getContent());
console.log("Assignment Due:", assignment.getDueDate());