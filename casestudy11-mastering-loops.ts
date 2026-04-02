/* Add a counter for each transaction type (checkout, return, priority, cancelled) 
using a for loop and an object.*/
type Transaction = {
	id :number;
	type :"checkout" | "return" | "priority" | "cancelled";
}

const transactions:Transaction[] = [
	{id:1, type:"checkout"},
	{id:2, type:"checkout"},
	{id:3, type:"return"},
	{id:4, type:"cancelled"},
	{id:5, type:"priority"}

]

const stats: Record<Transaction["type"], number> = {
  checkout: 0,
  return: 0,
  cancelled: 0,
  priority: 0
}

for (const tx of transactions) {
  stats[tx.type]++;
}

console.log(stats);


/*Use a while(true) infinite loop with a break condition
 when a new priority transaction arrives.*/
let queue = [...transactions];

while (true) {
  if (queue.length === 0) break; // safety exit

  const tx = queue.shift()!;

  if (tx.type === "priority") {
    console.log("Priority found. Stopping processing.");
    break; // exit loop immediately
  }

  if (tx.type === "cancelled") continue;

  console.log("Processed:", tx.id);
}


/*Modify the do…while loop to handle a dynamic queue 
(an array you can push new returns into).*/
let returnQueue: Transaction[] = [
  { id: 10, type: "return" }
];

let index = 0;

do {
  if (index >= returnQueue.length) break;

  const tx = returnQueue[index]!;

  if (tx.type === "return") {
    console.log("Handling return:", tx.id);
  }

  // simulate new return coming in
  if (tx.id === 10) {
    returnQueue.push({ id: 11, type: "return" });
  }

  index++;
} while (index < returnQueue.length);


//Use for…in to reset all inventory counts to zero.
const inventory: { [title: string]: number } = {
  "Computer Organization and Architecture": 3,
  "Linear Calculus": 5,
  "Vector Algebra": 2
};

for (let book in inventory) {
  inventory[book] = 0;
}

console.log(inventory);


//Display visitor names in reverse order using a for or for…of loop.
const visitors = ["Gowtham", "Sowmya", "Hemanth"];

for (let i = visitors.length - 1; i >= 0; i--) {
  console.log(visitors[i]);
}
