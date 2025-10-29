var amount = document.getElementById("Amount");
var percen = document.getElementById("percentage");
var tax = document.getElementById("tax");
var btn = document.getElementById("button");

var display = document.getElementById("display");


function btnclick(){
    if(tax.value =='Exclusive'){
        result = function Exclusive(amount,percen)
        {
            return result;
        }
    }
    else{
        result = function inclusive(amount,percen)
        {
            return result;
        }
    }
}
 // function Exclusive();
function Exclusive(){
    let result = (amount*percen)/100;
    display.value = result;
        
}
 // function inclusive();
function inclusive(){
    let result = (amount-(amount*100/(100+percen)));
    display.value = result;
}