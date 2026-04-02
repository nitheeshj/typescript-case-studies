// 1
class FeedbackBox<T> {
  private items: T[] = [];

  add(item: T) {
    this.items.push(item);
  }

  getAll() {
    return this.items;
  }
}

// example inputs
//numbers
const box = new FeedbackBox<number>();

box.add(5);
box.add(10);

console.log(box.getAll());

//objects
type Feedback = {
  rating: number;
  comment: string;
};

const newbox = new FeedbackBox<Feedback>();

newbox.add({ rating: 5, comment: "Excellent" });
newbox.add({ rating: 2, comment: "Poor" });

console.log(newbox.getAll());


// Write a generic function getFirstItem<T> that returns the first item from any array.
function getFirstItem<T>(items: T[]): T | undefined {
  return items[0];
}

//example inputs
//strings
const result = getFirstItem<string>(["a", "b", "c"]);
console.log(`the first item of the ["a", "b", "c"] is ${result}`);

//objects
type User = { name: string };

const users: User[] = [
  { name: "John" },
  { name: "Alice" }
];

const getUser = getFirstItem<User>(users);
console.log(getUser);
