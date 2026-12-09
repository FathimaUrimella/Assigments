

let transactions : number[] = [50000, -2000, 3000, -15000, -200, -300, 4000, -3000];
let debitCount : number=0;
let debitAmount : number =0;
let creditAmount :number=0;
let creditCount : number=0;
let remainingBalance : number=0;
let suspiciousTransactionsCount : number=0;
for(let i=0;i<transactions.length;i++)
{
    let amount : number=transactions[i];
    //If the amount is greater than zero, print "Credit Transaction".
    if(amount>0)
    {
        
        creditCount+=1;
        creditAmount+=amount;
    }
    //If the amount is less than zero, print "Debit Transaction".
    else if(amount<0)
    {
      
        debitAmount+=-amount;
        debitCount+=1;
        
    }
    //If any transaction limit exceeds +/- 10000, print  “Suspicious credit/ debit Transaction with Amount
    if (amount>10000 || amount<-10000)
    {
        console.log(`Suspicious credit/ debit Transaction with Amount: ${amount}`);
        
        suspiciousTransactionsCount+=1;
    }
   
}
 remainingBalance=creditAmount-debitAmount;
console.log("Debit Amount is",debitAmount);
console.log("Credit Amount is ",creditAmount);
console.log("Credit Count is",creditCount);
console.log("Debit count is ",debitCount);
console.log("Remaining balance is",remainingBalance);

console.log("Suspicious Transactions count is",suspiciousTransactionsCount);


