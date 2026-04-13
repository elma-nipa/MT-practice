function getValueFromInput(id){
    const input=document.getElementById(id);
    const value=input.value;
    return value;
}


function getBalance()
{
    const balanceElement= document.getElementById("balance");
    const balance_amount=balanceElement.innerText;
    return Number(balance_amount);
}

function setBalance(newBalance){
    const balanceElement= document.getElementById("balance");
    balanceElement.innerText=newBalance;
}

function showOnly(id)
{
    const addMoney=document.getElementById("add_money");
    const cashout=document.getElementById("cashout");
    const history=document.getElementById("history");

    addMoney.classList.add("hidden");
    cashout.classList.add("hidden");
    history.classList.add("hidden");

    const elementToShow=document.getElementById(id);
    elementToShow.classList.remove("hidden");
}