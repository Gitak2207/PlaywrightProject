
var Name ="Akki";
let Age = '33';
const Grade = "A";

console.log("Name:"+ Name); // The + operator is used to join (concatenate) strings.
console.log("Grade:"+ Grade);
console.log("Age:"+ Age);

let c= 99.2;    // Creates a variable c and stores a number value 99.2 (+) joins (concatenates) 
console.log("value of c:"+ c);

let skill= ["reading","writing", "study"];  // Creates an array containing 3 strings. When an array is printed with a string, JavaScript converts it to comma-separated text.
console.log("student skill:"+ skill);  

let user={ id: 1, name: "John Doe" };  

//Creates an object with two properties: // id = 1  name = "John Doe" // user.id accesses the id // user.name accesses the name.

console.log("User: " + user.id + ", " + user.name);

let isActive= true;   // Creates a boolean variable with value true.
console.log("Is Active: " + isActive);

let abcd= null;  // null means intentionally empty value.
console.log("Value of abcd: " + abcd);

let xyz;   // xyz is declared but no value is assigned, so it becomes undefined.
console.log("Value of xyz: " + xyz);
