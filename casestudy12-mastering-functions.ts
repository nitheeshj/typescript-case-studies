// Call displayMember for two members: one with email, one without.
function displayMember(id: number, name: string, email?: string): void {
  console.log(`ID: ${id}, Name: ${name}`);
  if (email) console.log(`Email: ${email}`);
}

displayMember(1, "Alice", "alice@example.com");
displayMember(2, "Bob");


// Use calculateFines to sum fines: 5, 10, 2.5.
function calculateFines(...fines: number[]): number {
  let total = 0;
  for (let fine of fines) total += fine;
  return total;
}

const total = calculateFines(5, 10, 2.5);
console.log(`The sum of fines is ${total}`);


// Compute a membership fee for $100 with default discount, then with 20%.
function membershipFee(price: number, discountRate: number = 0.1): number {
  return price - price * discountRate;
}

//using default discount 10%
const fee1 = membershipFee(100);
console.log(`The membership fee with default discount is ${fee1}`);

// Using 20% discount
const fee2 = membershipFee(100, 0.2);
console.log(`The membership fee with 20% discount is ${fee2}`);


//Greet visitors “Alice” and “Bob” using both vipGreet and consoleGreet.
function greetVisitor(visitor: string, formatter: (name: string) => void): void {
  formatter(visitor);
}
const vipGreet = (name: string) => console.log(`vipGreet: Welcome VIP ${name}!`);

type VisitorFormatter = (name: string) => void;
let consoleGreet: VisitorFormatter = (n) => console.log(`consoleGreet: Hello, ${n}!`);

greetVisitor("Alice", vipGreet);
greetVisitor("Alice", consoleGreet);

greetVisitor("Bob", vipGreet);
greetVisitor("Bob", consoleGreet);


// Compute factorial(5)
function factorial(n: number): number {
  if (n <= 1) return 1;
  return n * factorial(n - 1);
}

factorial(5)
console.log(`the value of factorial(5) is ${factorial(5)}`)


// Generate a text report and a JSON report for an array of sample objects (e.g., { title: "1984" }).
// Function overload signatures
function generateReport(data: object[]): string;
function generateReport(data: object[], format: "json"): string;

// Function implementation
function generateReport(data: any[], format?: string): string {
  if (format === "json") {
    return JSON.stringify(data, null, 2);
  }
  return data.map(item => item.title).join("\n");
}

// Sample data
const books = [
  { title: "1984" },
  { title: "The Hobbit" }
];

// TEXT report (default)
const textReport = generateReport(books);
console.log("Text Report:\n" + textReport);

// JSON report
const jsonReport = generateReport(books, "json");
console.log("JSON Report:\n" + jsonReport);
