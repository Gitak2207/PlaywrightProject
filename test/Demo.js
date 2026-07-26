 //what is variable ?
 
 // how to declare variable ?

 // how to inilization variable ?
 
 //const age; 
// = "Akshay";
//age ="gawali";
// console.log(age);

//prgm 1

/*function test()
 {                  // Var scope functionn Creates a function named test. The code inside { } runs only when the function is called.
    
   var a=20;        // Declares a variable a & Stores the number 10 in a 

   var a="ten";  // reassign value to a string  & var allows redeclaring the same variable , The old value 10 is replaced with "Ten".
  
   console.log(a);   // this  is used to print the value of a variable or expression in the browser's Console or terminal.
}                    //Ends the function.
test()              // Calls (executes) the function. The code inside test() runs.


//prgm2

/*function test1()    // Var scope function  
{    
  if (true){     // The if (condition) statement is used to make a decision. 
                 //  JavaScript checks the condition inside (). If condition is true → code runs.
                 //  If condition is false → code does not run.
  var c=2;
  var b=10;
   console.log(c);
   console.log(b);
}
}
test1() */

//prgm 3

 /*function test2() // Var scope functionn Creates a function named test.The code inside { } runs only when the function is called.    
{

if (true){     // if checks a condition. Since the condition is true, the code inside this block will execute.
 
    let x=30;    // Creates a variable x. let is block-scoped, so X exists only inside the if block. Value of x = 30.
    const y=20;    // Creates a constant Y const is also block-scoped.Value of Y = 20.Its value cannot be changed later.
    var z=10;      //Creates a variable Z. var is function-scoped. Value of Z = 10. It can be accessed anywhere inside the test2() function.

 console.log(x);
 console.log(y); 
 console.log(z); 

 }

}
test2();
 
function test() 
{
if (true) {
     let marks = 90;
    console.log(mark1s);
        }

    //console.log(marks);

}test(); */


/*if (true) {
     const marks = 90;
   // console.log(marks);
        }

    console.log(marks);*/

   /* const student = {
    name: "Akshay"
};
student.name = "Rahul";
console.log(student);*/
 

// const Std ={n:"A", A:9 }; //Using Object
//  console.log(Std);

//  const student = {
//     name: "Akshay",
//     age: 25,
//     grade: "A"
// };

// console.log(student);



function add(a,b) {  // paramerterized function method
    return a + b;
}
module.exports = {add};  //exporting the function to use in another file