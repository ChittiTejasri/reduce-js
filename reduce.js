// Find Average of Array Elements
// let arr=[10, 20, 30, 40, 50]
// let sum=0;
// for(let i=0;i<arr.length;i++){
//     sum+= arr[i]
// }
// let avg=sum/arr.length
// console.log(avg)

//Using reduce.
// let arr=[10,20,30,40,50];
// function callback(acc,value){
//     return acc +value
// }
// let avg=arr.reduce(callback,0)
// console.log(avg/arr.length)
// -------------------------------------------------
// 2.Count how many positive numbers are present in an array..
// let arr=[-10,20,-5,30,0,40,-2];
// let count  = 0
// for(let i=0;i<arr.length;i++){
//     if(arr[i]>0){
//         count=count+1
//     }
// }
// console.log(count)

// using reduce.
// let arr=[-10,20,-5,30,0,40,-2];
// function countpositive(acc,val){
//     if(val > 0){
//         acc++
//     }
//     return acc;
// }
// let result=arr.reduce(countpositive,0);
// console.log(result)

// ---------------------------------------------------
// 3.Find the element that appears the maximum number of times in an array.
// let arr=[1,2,3,2,4,2,5,3]
// let maxcount=0;
// let result=0;
// for(let i=0;i<arr.length;i++){
//     let count=0
// for(let j=0;j<arr.length;j++){
//     if(arr[i]===arr[j]){
//         count=count+1
//     }
// }
// if(count > maxcount){
//     maxcount=count;
//     result=arr[i]
// }
// }
// console.log(result)
// using reduce.
// let arr = [1, 2, 3, 2, 4, 2, 5, 3];
// function frequency(acc,val){
//     acc[val]=(acc[val]||0) + 1;
//     return acc;
// }
// let obj=arr.reduce(frequency,{});
// function findMax(a,b){
//     return obj[a] > obj[b] ? a : b;
// }
// let result=Object.keys(obj).reduce(findMax);
// console.log(Number(result))
// -------------------------------------------
// 4.Count how many even numbers are present in an array.
// let arr = [10, 15, 20, 25, 30, 35];
// let count=0
// for(let i=0;i<arr.length;i++){
//     if(arr[i] %2===0){
//         count=count+1
//     }
// }
// console.log(count)
// using reduce.
// let arr = [10, 15, 20, 25, 30, 35];
// function countEven(acc,val){
//     if(val % 2===0){
//         acc++;
//     }
//     return acc;
// }
// let result=arr.reduce(countEven,0);
// console.log(result)
// ----------------------------------------------------
// 5.Find the frequency of each element in an array.
// let arr = [1, 2, 2, 3, 1, 4, 2, 3];
// let obj={};
// for(let i=0;i<arr.length;i++){
//     if(obj[arr[i]]){
//         obj[arr[i]]++

//     }else{
//         obj[arr[i]] = 1;
//     }
// }
// console.log(obj)
// using reduce
// let arr = [1, 2, 2, 3, 1, 4, 2, 3];
// function count(acc,val){
//     acc[val]=(acc[val] || 0) + 1;
//     return acc;
// }
// let result=arr.reduce(count,{});
// console.log(result)
// --------------------------------------
// 6.Find the second-largest element in an array using reduce().
// let arr = [10, 50, 30, 80, 60];
// let largest=0;
// let second=0;
// for(let i=0;i<arr.length;i++){
//     if(arr[i] > largest){
//         second=largest;
//         largest=arr[i]
//     } 
//     else if(arr[i] > second && arr[i] < largest){
//         second=arr[i]
//     }
// }
// console.log(second);
// using reduce
// let arr=[10,50,30,80,60];
// function secondlargest(acc,val){
//     if(val > acc[0]){
//         acc[1] = acc[0];
//         acc[0] = val;
//     }
//     else if(val > acc[1] && val < acc[0]){
//         acc[1] = val;
//     }
//     return acc;
// }
// let result=arr.reduce(secondlargest,[0,0]);
// console.log(result[1])
// ------------------------------------------------------------
// 7. Calculate the total marks of all students.
// let students=[
//     {name:"Rahul",marks:80},
//     {name:"priya",marks:90},
//     {name:"Arjun",marks:70}
// ];
// let total= 0;
// for(let i=0;i<students.length;i++){
//     total += students[i].marks;
// }
// console.log(total)
// using reduce.
// let students = [
//     {name: "Rahul", marks: 80},
//     {name: "Priya", marks: 90},
//     {name: "Arjun", marks: 70}
// ];
// function totalMarks(acc,val){
//     return acc+val.marks;
// }
// let result=students.reduce(totalMarks,0);
// console.log(result)
// -----------------------------------------------------
// 8. Find the total price of all products in a shopping cart.
// let cart = [
//     {name: "Laptop", price: 50000},
//     {name: "Mouse", price: 800},
//     {name: "Keyboard", price: 1500}
// ];
// let total = 0;
// for(let i=0;i<cart.length;i++){
//     total += cart[i].price;
// }
// console.log(total)
// using reduce
// let cart = [
//     {name: "Laptop", price: 50000},
//     {name: "Mouse", price: 800},
//     {name: "Keyboard", price: 1500}
// ];
// function totalprice(acc,val){
//     return acc + val.price;
// }
// let result=cart.reduce(totalprice,0)
// console.log(result)
// -------------------------------------------------
// 9.Count the total number of vowels present in an array of strings.
// let arr = ["javascript", "react", "python", "java"];

// let count = 0;

// for (let i = 0; i < arr.length; i++) {
//     for (let j = 0; j < arr[i].length; j++) {
//         if (
//             arr[i][j] === 'a' ||
//             arr[i][j] === 'e' ||
//             arr[i][j] === 'i' ||
//             arr[i][j] === 'o' ||
//             arr[i][j] === 'u'
//         ) {
//             count++;
//         }
//     }
// }

// console.log(count);
// using reduce
let arr=["javascript","react","python","java"]
function countVowels(acc,val){
    function checkVowel(a,b){
        if(
            b==='a' || b==='e' ||
            b==='i' || b==='o' ||
            b==='u'
        ){
            return a + 1
        }
        return a;
    }
    return acc+val.split('').reduce(checkVowel,0);
}
let result=arr.reduce(countVowels,0)
console.log(result)
