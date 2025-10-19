var balance = 100000

function checkBalance() {
    document.getElementById("balance-info").innerHTML = `Current Balance :${balance}`;
    hideErrorMessage();
}
function showWithdrawForm() {
    document.getElementById("withdrow-form").classList.remove("hidden");
    document.getElementById("deposit-form").classList.add("hidden");
    document.getElementById("withdrow-info").innerText = "";
    hideErrorMessage();
}
function withdrawCash() {
    var amount = parseFloat(document.getElementById("withdraw-amount").value);
    if (amount <= 0) {
        showErrorMessage("Enter Valid Amount");
    }
    else if (amount > balance) {
        showErrorMessage("Paise itney nai hai")

    } else {
        balance -= amount;
        document.getElementById("withdraw-info").innerText = `Paise Nikal gaye ${amount}. Your new balance is : ${balance} `;
        document.getElementById("withdraw-amount").value = "";
        hideErrorMessage();

    }

}
function showDepositForm() {
    document.getElementById("deposit-form").classList.remove("hidden");
    document.getElementById("withdraw-form").classList.add("hidden");
    document.getElementById("deposit-info").innerText = "";
    hideErrorMessage();
}
function depositCash() {
    var amount = parseFloat(document.getElementById("deposit-amount").value);
    if (amount <= 0) {
        showErrorMessage("Enter Valid Amount");
    }

    else {
        balance += amount;
        document.getElementById("deposit-info").innerText = `Paise apney deposit howay ${amount}. apka new balance hai bhai : ${balance} `;
        document.getElementById("deposit-amount").value = "";
        hideErrorMessage();

    }

}

function showErrorMessage(message) {
    document.getElementById("error-message").innerText = message;
    document.getElementById("error-message").classList.remove("hidden");
}

function hideErrorMessage() {
    document.getElementById("error-message").classList.add("hidden")
}