function loanEligibilityCheck(customerName : string ,creditScore : number,income : number,isEmployed : boolean ,debtToIncomeRatio : number)
{
    if(creditScore>750)
    {
        console.log(`Hi ${customerName} Welcome!!`)
        console.log("Loan is approved automatically");
    }
    else if(creditScore >=650 && creditScore<=750)
        {
             console.log(`Hi ${customerName} Welcome!!`)
            if(income>=50000 && isEmployed===true)
            {
                if(debtToIncomeRatio<40)
                {
                    console.log("Loan is approved based on income and DTI ratio");
                }
                else
                {
                    console.log("Loan is denied based on DTI ratio")
                }
            }
        
        else
    {
        console.log("Loan is denied based on income and Employee status");
    }
}
else
{
    console.log(`Hi ${customerName} Welcome!!`)
    console.log("Loan is denied based on Credit Score");
}
          
        

    }

loanEligibilityCheck("John Doe",720,55000,true,35);
loanEligibilityCheck("John",760,55000,true,35);
loanEligibilityCheck("Doe",720,55000,true,50);
loanEligibilityCheck("Rahul",720,55000,false,35);
loanEligibilityCheck("David",720,40000,true,35);
loanEligibilityCheck("Rohit",620,40000,true,35);