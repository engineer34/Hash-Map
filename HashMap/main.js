const HashMap = require("./hashmap");
const test = new HashMap();
console.log(test.hash("apple"));
console.log(test.hash("banana"));
//console.log(test.get("apple")); //should make null

test.set('apple', 'red')
test.set('banana', 'yellow')
test.set('carrot', 'orange')
test.set('dog', 'brown')
test.set('elephant', 'gray')
test.set('frog', 'green')
test.set('grape', 'purple')
test.set('hat', 'black')
test.set('ice cream', 'white')
test.set('jacket', 'blue')
test.set('kite', 'pink')
test.set('lion', 'golden')
console.log(test.get("apple"));

console.log(test.get("banana"));
console.log(test.get("lion"));
console.log(test.has("apple")); //rue
console.log(test.has("cat"));   // false
console.log(test.keys());
