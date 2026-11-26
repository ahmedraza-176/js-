// // // let a=[1,2,3,4,5];
// // // let b=a;
// // // b.push(6);


// // // console.log(a.length); // Output: 6




// // const fruitss = ['Apple', 'Banana', 'Mango', 'Orange', 'Papaya'];


// // const NewFruits = fruits.splice(0, 2); 

// // console.log(NewFruits);  // Output: ['Apple', 'Banana']
// // console.log(fruits);     // Output: ['Mango', 'Orange', 'Papaya']
// // // Rest operator multiple values ko ek single array mein collect karta hai
// // function add(...numbers) {
// //     console.log(numbers);
// // }

// // add(10, 20, 30, 40);


// // // Rest = collect parameter 📦
// // // Spread = spread/unpack 📤

// // const x=10;
// // const y="10";
// // console.log(x+y)
// // const user = {
// //     name: "Adan",
// //     showName: function() {
// //         console.log(this.name);
// //     }
// // };

// // user.showName();
// // // setTimeout(() => {
// // //     console.log("ali");
// // // }, 2000);
// // // ➡️ 2 seconds baad ek baar    

// // setInterval(() => {
// //     console.log("Hello");
// // }, 2000);
// // // ➡️ Har 2 seconds baad baar baar
// // const users = {
// //     name: "Adan"
// // };

// // const stringData = JSON.stringify(users);
// // console.log(stringData);    

// // const objectData = JSON.parse(stringData);

// // console.log(objectData.name);
// // list.addEventListener("click", (event) => {
// //     console.log(event.target.textContent);
// // });
// // let fruits = ["Apple", "Mango", "Banana"];

// // let [first, second, third] = fruits;

// // console.log(first);  // Apple
// // console.log(second); // Mango

// // this is called destructuring assignment, which allows you to unpack values from arrays or properties from objects into distinct variables. In this case, the first three elements of the `fruits` array are assigned to the variables `first`, `second`, and `third`.
// // global scope variables access puir code
// var name="ali bhai";
// function greet(params) {
//    console.log(name);
   
// }
// greet()
//  funcation scope
// function hello(){
    // funcation scope hn var
//     let age=30;
//     console.log(age)
// }
// hello()


// // let block aur const block scope hn var block scope follow nhi karta hn

// // if(true){
// //     const city="karachi";
// //     var country="pakistan"
// //     console.log(city)
    
// //     // const let ander  access hogaya lekin var bahi bhi ho gaya
    
// }
// // var bahar bhi h
// // console.log(country);

// // global hn
// // let a = 10;

// // if (true) {
// //     // block scope
// //     let a = 20;
// // }

// // console.log(a);
// // const city = "Karachi";
// // city = "Lahore"; // Error
// // var name = "Ali";
// // name = "Ahmed";
// // console.log(name); // Ahmed
// // 1. var — Same name se declare kar sakte hain let . let — Same scope mein dobara declare nahi kar sakte
// // Feature	var	let	const
// // Value change	Yes	Yes	No
// // Redeclare	Yes	No	No
// // Scope	Function	Block	Block
// // let x = 10;
// // let x = 20;
// // redelcare hn
// // console.log(x);
// Hoisting ka matlab hai JavaScript code execute karne se pehle variables aur functions ki declarations ko process karti hai.`
// Kyun? JavaScript var ki declaration ko pehle process karti hai, lekin value 10 assignment ke waqt milti hai.
// console.log(a); underfined
// var a = 10;
// let aur const bhi hoist hote hain, lekin declaration se pehle access nahi kar sakte. Is period ko Temporal Dead Zone (TDZ) kehte hain.
// initialization se pehle access nhi karta h javascript

// console.log(a);
// let a = 10;
// console.log(b);
// const b = 10;
 // JavaScript mein Function Declaration hoist hoti hai. Isliye function ko declare karne se pehle call kar sakte hain.
//  hello();

// function hello() {
//     console.log("Hello World");
// }
// Code	Result
// var declaration	undefined
// let declaration	Error (before declaration)
// const declaration	Error (before declaration)
// Function Declaration	Call ho sakta hai
// Function Expression with var	Pehle call karne par Error

hello();
var hello = function() {
    console.log("Hello"); 
};