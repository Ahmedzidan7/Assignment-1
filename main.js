//Q1

// var x= "123";
// console.log(Number(x)+7);


//Q2

// x=0;
// if(x==false){
//     console.log('invaled');
// }


//Q3

// for(var i =1;i<=10;i++){
//     if(i%2==1)
//         console.log(i);
        
// }


//Q4

// let arr=[4,2,5,3];
// let result = arr.filter(function(num){
//     return num % 2==0;
// });

// console.log(result);


//Q5

// let arr1 = [1,2,3];
// let arr2 = [4,5,6];
// let newArr = [...arr1,...arr2]
// console.log(newArr);


//Q6

// let day =2;
// switch (day) {
//     case 1:
//         console.log('Saturday');
//         break;
//     case 2:
//         console.log('Sunday');
//         break;
//     case 3:
//         console.log('Monday');
//         break;
//     case 4:
//         console.log('Tuesday');
//         break;
//     case 5:
//         console.log('Wednesday');
//         break;
//     case 6:
//         console.log('Thursday');
//         break;
//     case 7:
//         console.log('Friday');
//         break;
//     default:
//         console.log('invaled');
//         break;
// }


//Q7

// let arr = ['a','ab','abc'];
// let newArr = arr.map((val,ind)=>val.length)
// console.log({newArr});


//Q8

// let number =15;
// function divBy3And5(){
//     if(number%5==0&&number%3==0)
//         console.log('dividable by both');
// }
// divBy3And5();


//Q9

// let sqr = (num) => {
//     console.log(num*num); 
// }
// sqr(5);


//Q10

// function desObj({name,age}){
//     console.log(`${name} is ${age} years old.`);
// }
// desObj({name:'ahmed',age:20});


//Q11

// function sum(...params) {
//     let result=0;
//     for(let i = 0 ; i <params.length ;i++)
//         result+=params[i];
//     return result
// }
// console.log(sum(1,2,3,4,5));


//Q12


//Q13

// let arr = [1, 3, 7, 2, 4];
// let max=0;
// let result = arr.forEach((val,ind)=>{
//     if(val>max)
//         max=val;
// })
// console.log({max});


//Q14

// let obj={
//     name:'jjd',
//     age:20,
//     email:"a@gmail.com",
//     skills:["js","node"]
// }
// function objName(x){
//     return Object.keys(x);
// }
// console.log(objName(obj));


//Q15

// let word = "The quick brown fox";
// console.log(word.split(" "));


