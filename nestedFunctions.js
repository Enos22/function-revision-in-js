//They are functions defined inside another functions.
//============== EXAMPLE ONE=================
function outer(){
    const name = "NAIVAS SUPERMARKET";
    function inner(){
        console.log("WESTLANDS BRANCH "+ name);
        function innermost(){
            console.log("NAIVAS, SAVES YOU MONEY!");
        }
        innermost();
    }
    inner();
}
outer();

//====== EXAMPLE TWO==================

// Print receipt for a shopping with assorted items
function generateReceipt(customer_Name, amount, discount = 20){
    function calculateDiscount(costOfProduct, discountPercentage){
    return (costOfProduct * discount/100); //apply 20% discount for each item.
    }

    function calculateTax(amount){
        return amount * 0.16;
    }
    const tax = calculateTax(amount);
    const discountGiven = calculateDiscount(amount, discount);
    const finalAmount = (amount + tax) - discountGiven;
        
console.log("================CUSTOMER RECEIPT===========");
console.log(`Customer Name: ` + customer_Name);
console.log(`Amount: ` + amount);
console.log(`VAT Tax: ` + tax);
console.log(`Discount Given: ` + discountGiven);
console.log(`invoice amount: ` + finalAmount);
}

generateReceipt("Enos", 6000, 10);
//generateReceipt("Kamau", 7800, 30);