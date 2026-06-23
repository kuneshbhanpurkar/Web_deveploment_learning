 function createBankAccount(){
    let Balance = 0;

    return {
        deposit(num){
            Balance += num;
            console.log(`the  amount  ${num} had deposited `);

        },
        withdraw(amount){

            if(amount <=Balance){
            Balance -=amount;
            console.log( ` the amount has been withdraw ${amount}  and the current balance is now : ${ Balance} `);
            }else{
                console.log(`insaficent balance  ! you cannot withdraw that much amount ${amount} your current balance is : ${Balance}`);
            }
     
        },
        checkBalance(){
            console.log(`current Balance is : ${ Balance}`);
        }
    };
 }

 let user = createBankAccount();
 user.checkBalance();
 user.deposit(500);
 user.withdraw(380);
 user.withdraw(119);
 user.withdraw(2);