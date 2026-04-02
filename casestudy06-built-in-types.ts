// Built-in Types Variables
let accountBalance: number = 1000.50;
let accountName: string = "Savings";
let isActive: boolean = true;
let transactionId: symbol = Symbol("txn");

// Strongly typed object (not just 'object')
let account: { id: number; name: string } = {
	id: 1,
	name: "Main"
};

// Special types
let missingValue: null = null;
let notSet: undefined = undefined;


// Function returning void
function printStatement(): void {
	console.log("Statement printed.");
}


// Function returning never
function criticalError(): never {
	throw new Error("Critical failure!");
}


// Main function
function processTransaction(
	amount: number,
	description: string | undefined,
	isCredit: boolean
	): void {
	if (amount < 0) {
		throw new Error("Amount cannot be negative"); // never
	}

let finalDescription: string =
		description !== undefined
		? description
		: "No description provided";

let type: string = isCredit ? "Credit" : "Debit";

console.log(`Transaction:
	Type: ${type}
	Amount: ${amount}
	Description: ${finalDescription}`);
}


// Function calls with error handling
try {
	processTransaction(500, "Salary", true);
	processTransaction(200, undefined, false);
	processTransaction(-100, "Invalid", true); // handled safely
	} catch (error) {
	console.log("Error handled:", (error as Error).message);
}