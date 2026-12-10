let employees : [string, number, number, number][]= [
    ["Alice Johnson", 75000.0, 5.1, 4.2],
    ["Bob Smith", 68000.0, 3.2, 3.8],
    ["Carol Davis", 82000.0, 7.1, 4.5],
    ["David Brown", 90000.0, 10.2, 2.5],
    ["Eva Green", 60000.0, 2.4, 3.5]
];

let employeeHike=new Map<string,number>();

for(let i=0;i<=employees.length-1;i++)
{
    let variablePay:number;
    let bonus:number;
    let rewards:number;
    let hike:number;
    let hikePercentage:number;
    let employeeName:string=employees[i][0];
    let baseSalary:number=employees[i][1];
    let experience:number=employees[i][2];
    let rating:number=employees[i][3];
    
    if(rating>=4)
    {
        variablePay=baseSalary*0.15;
        bonus=1500;
    }
    else if(rating>=3)
    {
        variablePay=baseSalary*0.10;
        bonus=1200;
    }
    else
    {
        
        variablePay=baseSalary*0.03;
        bonus=300;
    }
if(experience>=5)
    {

        rewards=5000;
    }
else
{
rewards=0;
}

hike=variablePay+bonus+rewards;
hikePercentage=(hike/baseSalary)*100;
employeeHike.set(employeeName,hikePercentage);

}
for (let [employeeName,hikePercentage] of employeeHike)
{
    console.log(`Employee Name :: ${employeeName}`);
    console.log(`Hike Percentage :: ${hikePercentage}`);
}



