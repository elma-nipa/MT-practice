document.getElementById("add_money_btn").addEventListener("click", function(){

    const bank_account= getValueFromInput("add_money_bank");
    if(bank_account == "select a bank")
    {
        alert("please select a bank");
        return ;
    }

    const accNo= getValueFromInput("add_money_account");

    if(accNo.length !=11)
    {
        alert ("Invalid acc no");
        return;
    }

    const amount= getValueFromInput("add_money_amount");
    const newbalance= getBalance() + Number(amount);
    if(amount<=0)
    {
        alert("Invalid amount");
        return;
    }

    const pin= getValueFromInput("add_money_pin");
    if(pin != "1234")
    {
        alert("Invalid pin");
        return;
    }
    else{
       alert("Money added successfully");
       setBalance(newbalance);

    //    1- history conatiner ke dhore niye ashbo

    const history=document.getElementById("history_container");

    // 2-ekta div banabo

    const newHistory= document.createElement("div");
    newHistory.innerHTML=`

            <div class="transaction_card p-5 bg-base-100">
                 Add Money Success form ${bank_account}, accNo ${accNo} at ${new Date()}
            </div> 

    `;

    // 4- history container er vitore newdiv ke append korbo
    history.append(newHistory);

       
    }
    
});