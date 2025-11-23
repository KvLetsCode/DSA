// Spread Operator and Rest Parameters in JavaScript
// The spread operator (...) allows an iterable such as an array or string to be expanded in places where zero or more arguments (for function calls) or elements (for array literals) are expected. It create shallow copies of objects and arrays.
// The rest parameter syntax also uses the same (...) but is used to collect multiple elements into a single array parameter. It create shallow copies of objects and arrays. Later changes to data don’t affect rest.

// const obj1 = { name: "Alice", age: 25, address: { city: "Delhi" } };
// const obj2 = { ...obj1 };
// obj1.name = "Bob";
// obj1.address.city = "Mumbai";

// console.log(obj2.name);
// console.log(obj2.address.city);

// const data = { a: 1, b: 2, c: 3 };
// const { a, ...rest } = data;
// data.b = 10;
// console.log(rest.b);

// Object Coercion with Objects as Keys
// In JavaScript, when you use an object as a key in another object, it gets coerced to a string. This means that different objects will be converted to the same string "[object Object]", leading to unexpected behavior.
const a = {};
const b = { key: "b" };
const c = { key: "c" };

a[b] = 123;
a[c] = 456;

console.log(a[b]);
