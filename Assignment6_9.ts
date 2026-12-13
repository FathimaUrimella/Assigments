//Assignment6
let num: number[] = [7, 25];
let primeCount: number = 0;
let isprime: boolean = true;
let notprime: boolean = false;

for (let i: number = 0; i < num.length; i++) {
    let currentNumber: number = num[i];
    let divisors: number[] = [];

    for (let j: number = 1; j <= currentNumber; j++) {

        if (currentNumber % j === 0) {
            primeCount++;
            divisors.push(j);
        }
    }

    if (primeCount === 2) {
        console.log(isprime);
        console.log(`Explanation: ${currentNumber} has exactly two divisors: ${divisors.join(" and ")}, making it a prime number.`);
    } else {
        console.log(notprime);
        console.log(`Explanation: ${currentNumber} has ${primeCount} divisors: ${divisors.join(", ")}, making it a non-prime number.`);
    }
}

//Assignment7
let sentence: string = "Java programming is fun and challenging";
let originalSentence: string = sentence;

// Count words
let words: string[] = sentence.split(" ");
console.log("Total words:", words.length);

// Reverse words
let reverseSentence: string = [...words].reverse().join(" ");
console.log("Reversed:", reverseSentence);

// Capitalize first character
for (let i: number = 0; i < words.length; i++) {
    words[i] = words[i][0].toUpperCase() + words[i].slice(1).toLowerCase();
}

let result: string = words.join(" ");

console.log("Capitalized:", result);
console.log("Original:", originalSentence);

//Assignment8
// Count the total number of occurrences of "Java" in the paragraph
let paragraph : string = "Java is a popular programming language. Java is used for web development, mobile applications, and more.";
console.log(paragraph.match(/Java/g).length);
// Find the index of the first occurrence of "Java"
let position : number  = paragraph.indexOf("Java");
// Continue searching until no more occurrences are found
while (position !== -1) {
    // Print the current occurrence's index
    console.log(position);
     // Search for the next occurrence, starting after the current word
    position = paragraph.indexOf("Java", position + 4);
}

//Assignment9

for (let i : number= 1; i <= 5; i++) {
    let row :string= "";

    for (let j:number = 1; j <= i; j++) {
        row = "*"+row;
        
    }
console.log(row);

}