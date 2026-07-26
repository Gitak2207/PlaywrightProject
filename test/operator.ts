//arithmetic Orithmetic 
// //Addition
 
// let a:number=20;
// let b:number=10;
// let Result:number;  
// Result= a+b;
// console.log("Addition:"+Result);
// Result= a-b;
// console.log("Subtraction:"+Result);
// Result= a*b;
// console.log("Multiplication:"+Result);
// Result= a/b;
// console.log("Division:"+Result);
// Result= a%b;
// console.log("Modulus:"+Result);
// Result= a**b
// console.log("Exponent:"+Result);

//Assignment Operator

let x:number=10;
x+=5  //x=x+5  Adds 5 to the current value of x and stores the result in x.
console.log("Addition Assignment:"+x);
x-=5  //x=x-5 Subtracts 5 from the current value of x and stores the result in x.
console.log("Subtraction Assignment:"+x);
x*=5  //x=x*5 multiplies 5 with the current value of x and stores the result in x.
console.log("Multiplication Assignment:"+x);
x/=5 //x=x/5 Divides the current value of x by 5 and stores the result in x.
console.log("Division Assignment:"+x);
x%=5 //x=x%5
console.log("Modulus Assignment:"+x);
x**=5 //x = x ** 5  Note: The modulus operator (%) returns the remainder after division.
console.log("Exponent Assignment:"+x);
x <<= 5 // x = x << 5  0⁵ = 0 ** means "raise to the power of."
console.log("Left Shift Assignment:"+x);
x >>= 5 // x = x >> 5 Note: Left shift (<<) moves the binary bits to the left. Each left shift approximately multiplies the number by 2 (for positive integers).
console.log("Right Shift Assignment:"+x);  
x<<= 5 // x = x << 5 Note: right shift (<<) moves the binary bits to the left. Each left shift approximately multiplies the number by 2 (for positive integers).
console.log("Left Shift Assignment:"+x);
x >>>= 5 // x = x >>> 5  Note: The unsigned right shift operator (>>>) shifts the bits of a number to the right and fills the leftmost bits with zeros. It treats the number as an unsigned 32-bit integer, effectively discarding any sign information.
console.log("Unsigned Right Shift Assignment:"+x);
x &= 5 // x = x & 1 
console.log("Bitwise AND Assignment:"+x);
x |= 5 // x = x | 1
console.log("Bitwise OR Assignment:"+x);
x ^= 5 // x = x ^ 1 
console.log("Bitwise XOR Assignment:"+x);

// comparison Operator

let a:number=10;
let b:number=20;

