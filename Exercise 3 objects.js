// TODO: Create a global variable called globalCount
let globalCount = 0;

console.log(globalCount)
// TODO: Create a function that demonstrates local scope
function showLocalScope() {
    let localCount = 10;
    console.log("Inside showLocalScope - localCount", localCount);
    console.log("Inside showLocalScope - globalCount", globalCount);
    localCount += 5;
    console.log("Inside showLocalScope after update - localCount", localCount);
}
// TODO: Create a function that tries to modify both variables
function modifyVariables() {
    globalCount += 1;
    console.log("modifyCounts - globalCount incremented", globalCount);
    let localCount = 99;
    console.log("modifyCounts own localCount", localCount);
}

// TODO: Create a Student constructor function
function Student(firstName, lastName, age, grade) {
    this.firstName = firstName;
    this.lastName = lastName;
    this.age = age;
    this.grade = grade;
    this.getFullName = function() {
        return this.firstName + " " + this.lastName;
    };
}


let student1 = new Student("Anita", "Ncobo", 21, "A");
let student2 = new Student("Sara", "Mabena", 21, "B");
console.log(student1);
console.log(student2);
let person = {
    name: {
        firstname: "Lunga",
        lastname: "Sokani"
    },
    age: 23,
    contact: {
        email: "lunga@example.com",
        phone: "1234567890"
    },
    hobbies: ["reading", "coding", "soccer"]
};
console.log(person)
