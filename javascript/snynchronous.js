// function wait() {
// set timeout basically  set time ke baad run kar ta hai



    // setTimeout (()=> { 
    //     console.log("5 second loaded")
    // },5000)
 // setInterval  is run karega every paticular time ke baad like 2 sec again again run it
//    let id = setInterval(()=>{
//         console.log("2.5 sec");
//     },2000);
//  // setTimeout use kare te hai to stop that setinterval at paricular time like after 5sec stop it 
//     setTimeout(()=>{
//         clearInterval(id);
//         console.log("Stopped at 5 sec")
//     },5000);
// }


// wait();
 
// console.log(" hello everyone");



// let arr1 = ["apple",1,2,4,45,5];
// let [a1,a2,a3,a4 ,...a5] =arr1 ;
// console.log(a5);

// let obj = {
//     Name :"rahul",
//     Age :29,
//     section:'A',
//     batch : 2024-28,
// };    

// let [name,Age,section,...a4] = obj;
// console.log(name);





//  using setinterval and settimeout function i am using that  






//  let count =0;
 
//  const intervalId =setInterval(()=>{
//      count++;
//      console.log(`Interval ${count}`);
//      if(count == 3){
//          clearInterval(intervalId);
//      }
//  },1000);
 
//  setTimeout(()=>{
//      console.log("timeout");
//  },2500);  





// for( let i = 1 ; i <4; i++){
     
//     setTimeout(()=>{
//         console.log(i)
//     },i*1000);
// }





let count = 3 ;

let countdown = setInterval(()=>{
    if(count >0){
        console.log(count);
        count--;
    }else{
        console.log("Ended");
        
    }
     clearInterval(countdown);
},1000);



 