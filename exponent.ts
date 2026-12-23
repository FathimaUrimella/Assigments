
let base: number = 5;
let exponent: number = -2;

// Store the original exponent value
let absoluteExponent: number = exponent;

// Convert the negative exponent into a positive value
if (exponent < 0) {
    absoluteExponent = Math.abs(exponent);
}

// Initialize the result with 1
let initialResult: number = 1;

// Repeat multiplication based on the absolute exponent
for (let i: number = 1; i <= absoluteExponent; i++) {
    initialResult = initialResult * base;
}

// If the original exponent is negative, calculate the reciprocal
if (exponent < 0) {
    initialResult = 1 / initialResult;
}

// Display the final result
console.log(initialResult);
