//Enums (question categories)
enum QuestionCategory {
	Math,
	General
}

//Interface (structure of a question)
interface Question {
	id: string;
	text: string;
	category: QuestionCategory;
	}

//Class (storage for answers)
class SurveyStorage {
	answers: { [key: string]: any } = {};
}

//Create storage instance
let storage = new SurveyStorage();

//Function to record answers
function recordAnswer(question: Question, answer: any): void {
	if (!storage.answers[question.id]) {
		storage.answers[question.id] = [];
	}
	storage.answers[question.id].push(answer);
	}

//Create questions
let q1: Question = {
	id: "q1",
	text: "What is 9 times 5?",
	category: QuestionCategory.Math
	};

let q2: Question = {
	id: "q2",
	text: "What is your favorite color?",
	category: QuestionCategory.General
	};

let q3: Question = {
	id: "q3",
	text: "Which programming languages do you know?",
	category: QuestionCategory.General
	};

//Record answers (different types)
recordAnswer(q1, 45); // number
recordAnswer(q2, "Blue"); // string
recordAnswer(q3, ["JavaScript", "TypeScript"]); // array

//Process and print answers
	for (let key in storage.answers) {
	console.log("Question ID:", key);

	for (let ans of storage.answers[key]) {
		console.log("Received answer:", ans);
	}
	}