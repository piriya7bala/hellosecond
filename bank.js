let myaccount = {
owner: "Piriya",       
balance: 1000,
deposit: function (amount) {
    newbalance=this.balance+amount
    console.log("Deposited $"+this.balance+". New balance:"+ newbalance);
},
withdraw: function (amount) {
    if (amount<=this.balance) {
        newbalance=this.balance-amount;
        console.log("taken"+this.balance+". New balance:"+ newbalance);

}   else {
        console.log("insufficient funds");
}
   

}
}
myaccount.deposit(500);
 
myaccount.withdraw(2000);
 
myaccount.withdraw(400);