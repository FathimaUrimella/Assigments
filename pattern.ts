
// Declare the number of rows
let n: number = 5;

// Upper half of the diamond
for (let i: number = 1; i <= n; i++) {

    // Initialize an empty string for each row
    let row: string = "";

    //leading spaces 
    for (let j: number = 1; j <= n - i; j++) {
        row += " ";
    }

    
    for (let j: number = 1; j <= i; j++) {
        row += j + " ";
    }

    
    console.log(row);
}

// Lower half of the diamond

for (let i: number = n - 1; i >= 1; i--) {

    // Initialize an empty string for each row
    let row: string = "";

    //leading spaces 
    for (let j: number = 1; j <= n - i; j++) {
        row += " ";
    }

    
    for (let j: number = 1; j <= i; j++) {
        row += j + " ";
    }

    console.log(row);
}
