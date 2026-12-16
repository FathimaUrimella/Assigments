// Stock prices for each day
let stockPrices:number[]  = [100, 200, 300, 400, 500];

// Initialize variables
let buyingPrice: number = stockPrices[0];
let bestBuyPrice : number= 0;
let bestSellPrice:number = 0;
let currentProfit:number = 0;
let maxProfit :number= 0;

// Start checking prices from the second day
for (let i :number= 1; i < stockPrices.length; i++) {

    // Get the stock price for the current day
    let todayPrice : number= stockPrices[i];

    // Calculate possible profit using the buying price
    if (buyingPrice < todayPrice) {
        currentProfit = todayPrice - buyingPrice;
    }

    // Check whether today's profit is greater than maximum profit
    if (currentProfit > maxProfit) {

        // Update maximum profit
        maxProfit = currentProfit;

        // Store the best buying and selling prices
        bestBuyPrice = buyingPrice;
        bestSellPrice = todayPrice;
    }
}

// Display the final result
console.log("Selling Price", bestSellPrice);
console.log("Buying Price", bestBuyPrice);
console.log("Maximum Profit", maxProfit);