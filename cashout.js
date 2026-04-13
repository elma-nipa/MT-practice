document.getElementById("cashout_btn").addEventListener("click", function () {
  const agentNumber = document.getElementById("cashout_number").value;
  const amount = document.getElementById("cashout_amount").value;
  const pin = document.getElementById("cashout_pin").value;
  const balanceElement = document.getElementById("balance");
  const balance_amount = balanceElement.innerText;

  if (agentNumber.length !== 11) {
    alert("Invalid agent number");
    return;
  }

  const newBalance = Number(balance_amount) - Number(amount);
  if (newBalance < 0) {
    alert("Invalid amount");
    return;
  }

  if (pin === "1234") {
    alert("cashout successful");
    balanceElement.innerText = newBalance;

    
    //    1- history conatiner ke dhore niye ashbo

    const history=document.getElementById("history_container");

    // 2-ekta div banabo

    const newHistory= document.createElement("div");
    newHistory.innerHTML=`

            <div class="transaction_card p-5 bg-base-100">
                 Cashout ${amount} Success to ${agentNumber}, at ${new Date()}
            </div> 

    `;

    // 4- history container er vitore newdiv ke append korbo
    history.appendChild(newHistory);

      
  } 
  
  else {
    alert("invalid pin");
    return;
  }
});
