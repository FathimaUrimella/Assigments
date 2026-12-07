
let semesterResult: (string[] | number[])[][] = [
    [
        ["Mathematics 1", "Physics", "Chemistry", "Computer Programming", "Engineering Drawing", "Basic Electrical Eng."],
        [78, 85, 91, 74, 88, 79]
    ],
    [
        ["Mathematics 2", "Mechanics", "Environmental Science", "Basic Electronics", "Engineering Physics", "Engineering Graphics"],
        [82, 77, 93, 69, 84, 90]
    ],
    [
        ["Data Structures", "Discrete Mathematics", "Digital Electronics", "Operating Systems", "Signals and Systems", "Object-Oriented Prog."],
        [88, 81, 76, 92, 85, 78]
    ],
    [
        ["Algorithms", "Computer Networks", "Database Systems", "Microprocessors", "Communication Eng.", "Software Engineering"],
        [91, 73, 89, 80, 76, 87]
    ],
    [
        ["Probability & Stats", "Machine Learning", "Compiler Design", "Theory of Computation", "Embedded Systems", "Computer Graphics"],
        [86, 88, 84, 95, 73, 90]
    ]
];

// Access Semester 3, fourth and fifth subject's names
console.log("Semester 3 Subject 4 name is:", semesterResult[2]?.[0]?.[3]);
console.log("Semester 3 Subject 5 name is:", semesterResult[2]?.[0]?.[4]);

// Access Semester 5, third and sixth subject's marks
console.log("Semester 5 Subject 3 marks is:", semesterResult[4]?.[1]?.[2]);
console.log("Semester 5 Subject 6 marks is:", semesterResult[4]?.[1]?.[5]);
