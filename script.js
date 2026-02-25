// 1️⃣ let, const, var scope difference
function scopeExample() {
    var a = "I am var (function scope)";
    let b = "I am let (block scope)";
    const c = "I am const (block scope)";

    console.log(a);
    console.log(b);
    console.log(c);
}
scopeExample();


// 2️⃣ fruits array — return second fruit
const fruits = ["Apple", "Banana", "Mango", "Orange", "Grapes"];

function getSecondFruit(arr) {
    return arr[1];
}
console.log("Second fruit:", getSecondFruit(fruits));


// 3️⃣ push and pop
function modifyArray(arr) {
    arr.push("New Element");
    arr.pop();
    return arr;
}
console.log("Modified array:", modifyArray([1, 2, 3]));


// 4️⃣ map square numbers
const numbers1 = [1, 2, 3, 4, 5];

function squareNumbers(arr) {
    return arr.map(num => num * num);
}
console.log("Squared numbers:", squareNumbers(numbers1));


// 5️⃣ filter odd numbers
const numbers2 = [1, 2, 3, 4, 5, 6];

function getOddNumbers(arr) {
    return arr.filter(num => num % 2 !== 0);
}
console.log("Odd numbers:", getOddNumbers(numbers2));


// 6️⃣ person object greeting
const person = {
    name: "Rutuja",
    age: 22,
    occupation: "Student"
};

function greetPerson(obj) {
    console.log(`Hello, my name is ${obj.name}. I am ${obj.age} years old and I am a ${obj.occupation}.`);
}
greetPerson(person);


// 7️⃣ rectangle area
function rectangleArea(rect) {
    return rect.width * rect.height;
}
console.log("Rectangle area:", rectangleArea({ width: 5, height: 10 }));


// 8️⃣ Object keys
function getKeys(obj) {
    return Object.keys(obj);
}
console.log("Object keys:", getKeys(person));


// 9️⃣ merge objects
function mergeObjects(obj1, obj2) {
    return Object.assign({}, obj1, obj2);
}
console.log("Merged object:", mergeObjects({ a: 1 }, { b: 2 }));


// 🔟 reduce sum
const numbers3 = [10, 20, 30, 40];

function sumNumbers(arr) {
    return arr.reduce((sum, num) => sum + num, 0);
}
console.log("Sum of numbers:", sumNumbers(numbers3));