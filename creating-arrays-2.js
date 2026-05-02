//Task1
let emptyArray=Array(7);//create an array with size seven
let filledArray=emptyArray.fill("Hello");//filled Hello
console.log(filledArray);//log seven elements to display

//Task2 
let arr=filledArray.fill("Hi",2,5);//update array
console.log(arr);//log new changes to display

//Task3
let initialArray=Array(5);//create new array with size of five
for(let i=0;i<initialArray.length;i++)
{
    initialArray[i]=i*10;
}
console.log(initialArray);
