let nums = [1,3,2,8];
// in array , map is function which is use to iterate 
let square = nums.map((num) => num*2);
// console.log(square);


// in  array filter function is use to filter the  base on the given condition

let even  = nums.filter((nums)=>nums%2 == 0);
// console.log(even);


// reduce is function   , it  function is reduce the value in array  like if it is in size 10 then we need to 1 , we use for sum , avg, calculated value  ,inside that function we take two pops 

let prices = [10,20,30,40,50];
let total = prices.reduce((accumulator,currentItem) => accumulator+ currentItem, 0);

// console.log(total);



// this is  program to practice covert lowercase to uppercase using map function


let  words = ["apple","banana","orange"];

let upper = words.map( (c)=> c.toUpperCase()  );
// console.log(upper);


//  2 question  find the value using map function

let cart = [
    {id: 1, name:"laptop",price:100},
     {id: 1, name:"mobile",price:200},
      {id: 1, name:"computer",price:100},

];

let name_cart = cart.map( (nam) => ({
       name :nam.name ,
     price: nam.price

})
    
);

// console.log(name_cart);




let word = ["apple","banana","bhanpurkar","modiji"];

let c = word.filter((ch)=> ch.length>=5 );




let  count = word.reduce((sum,word) => sum+word.length,0) ;
// console.log(count);


// console.log(c);

let people = [
    {name:"A" ,age:16,marks:30},
    {name:"B" ,age:26,marks:30},
    {name:"C" ,age:21,marks:30},
    {name:"D" ,age:18,marks:30},

];

let find_age = people.filter((obj)=> obj.age >=18);

// let sum = poeple.reduce((sum,current)=>(sum + current.marks ,0));
// console.log(sum);


let final = find_age.map( (ob)=> ({
    name : ob.name,
    age : ob.age,
}) )

// console.log(final);

 let user = people.filter((p)=>p.age >=18).map((p)=>({
    name:p.name,
    age : p.age,
 }))
//  console.log(user);


let numbers = [1,2,3,4];

let even_sq = numbers.filter((num)=> num%2 == 0).reduce((sum,even)=> sum + even*even , 0);
// console.log(even_sq);


let  employee = [
    {id: 1,name:"A",salary :50000},
     {id: 1,name:"B",salary :20000},
      {id: 1,name:"C",salary :30000},
       {id: 1,name:"D",salary :40000},
];

let emp = employee.filter((num)=> num.salary >=30000).map((emp)=> ({
    name: emp.name,
    salary : emp.salary,
})) 

 
let tsum = employee.reduce((sum, num)=>  sum + num.salary,0)
 let avg =tsum/employee.length;
//  console.log(avg);


let fruit = [ "apple","mango","apple","organe","apple","mango"];

 let occurence = fruit.reduce((acc,curr)=>{
    acc[curr] = (acc[curr] ||0)+1;
    return acc;
},[]);

// console.log(occurence);





 









