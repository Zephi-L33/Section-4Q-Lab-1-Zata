const QUERY = window.location.search;
const PARAMS = new URLSearchParams(QUERY);

function checkout() {
    let buyerName = PARAMS.get("buyerName");
    document.getElementById("greetings").innerText = `Thank you for buying, ${buyerName}!`;
    let amountOfFruit = PARAMS.get("amountOfFruit");
    let moneyAmount = PARAMS.get("payment");
    let totalPayment = amountOfFruit*80;
    if(moneyAmount < totalPayment){
          document.getElementById("confirm").innerText = `Sorry! You have insufficient money! (${purchaseAmount}) `;
    }else{
         document.getElementById("confirm").innerText = `Thank you for purchasing! (${purchaseAmount}) `;
    }
  

   
}
