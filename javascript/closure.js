

// closure    child  can access the parent variable  
function  parent(){
    let parentvar = " I am parent";

    return function child (){
         let childVar = "I am child";
         console.log(parentvar);
         console.log(childVar);
    };
}

// let func = parent();

// func();




// function createcounter(){
//     let count = 0 ;
//     return function  (){
//         count++;
//         console.log(count);

//     };
// }

// let fun = createcounter();
// fun();
// fun();
// fun();


// function  createBankAccount(initialBalance){

//     let balance = initialBalance;

//     return{
//          deposit( val) {
//             balance += val ;
//             console.log(`Deposited : ${val} ,and the current balance ${balance} `);
             
//         },
//         withdraw(value){
//             balance -=value ;
//             console.log(`withdrow: ${value},current Balance:${balance}`) ;
//         },
//          checkBalance(){
//         console.log(`current Balance ${balance}`)
//         },
//     };
// }

// let user = createBankAccount(60);
//  user.deposit(300);
//  user.checkBalance();
//  user.withdraw(350);





// using   clouser make  program for vending mechine
 //vanding machine 
//  outer function taking two value  running tally  starting at zero &   inverntory


 


function vendingMachine(){
    let insertvalue = 0 ;
    let inventary ={
         soda :{price: 40, stock: 5},
         chips :{price:20,stock :4},

    };

    return {

        insertcoin(coin){
            insertvalue  = coin;
            console.log(` the  current coin you have ${insertvalue}`);

        },
        byiteam(item){
            let itemExist = inventary[item];
            //console.log(itemExist);
         if( itemExist){
            if(itemExist.price > insertvalue){
                console.log(`add more coins !`);
            }else if( itemExist.stock <=0){
                console.log(" the stock is empty !");
            }else{
                 insertvalue -= itemExist.price ;
                 itemExist.stock -=1;
                 console.log(`here is you item  and remening item ${insertvalue}`);

            }

         }

        },
    };
}

// let user = vendingMachine();
// user.insertcoin(90);
// user.byiteam("soda");

