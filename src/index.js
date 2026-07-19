import Hashmap from "./Hashmaps.js";

const test = new Hashmap();

test.set("apple", "red");
test.set("banana", "yellow");
test.set("carrot", "orange");
test.set("dog", "brown");
test.set("elephant", "gray");
test.set("frog", "green");
test.set("grape", "purple");
test.set("hat", "black");
test.set("ice cream", "white");
test.set("jacket", "blue");
test.set("kite", "pink");
// console.log("before doubling", test.length);
// console.log(test.entries());

test.set("lion", "golden");

// console.log("before", test.length);
console.log(test.entries().sort());

test.set("apple", "mikayy");
test.set("banana", "bahoo");
test.set("ice sdfsdcream", "white");

console.log("after", test.length);
