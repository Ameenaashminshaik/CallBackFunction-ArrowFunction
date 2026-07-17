const sum = (a, b) => a + b;

const greet = name => `Hello, ${name}!`;

const isEven = num => num % 2 === 0;

const isGreaterThanTen = num => num > 10;

const getLongerString = (str1, str2) => {
    if (str1.length === str2.length) return "Equal length.";
    return str1.length > str2.length ? str1 : str2;
};

console.log(sum(5, 3));
console.log(greet("Alice"));
console.log(isEven(4));
console.log(isGreaterThanTen(12));
console.log(getLongerString("apple", "banana"));