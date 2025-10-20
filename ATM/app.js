function dispenseCash() {
    var denominations = [5000, 1000, 500];
    var amount = parseInt(document.getElementById("amount").value);
    var output = document.getElementById("output");
    output.innerHTML = "";

    if (isNaN(amount) || amount <= 0) {
        output.innerHTML = "Please enter a valid amount.";
        return;
    }
    if (amount % 10 !== 0) {
        output.innerHTML = "Amount must be multiple of 10.";
        return;
    }

    var result = {};
    var remaining = amount;

    for (var i = 0; i < denominations.length; i++) {
        var note = denominations[i];
        var count = 0;

        if (remaining >= note) {
            var maxNotes = Math.floor(remaining / note);
            if (note >= 1000) {
                count = Math.min(maxNotes, Math.floor(Math.random() * 3) + 1);
            } else {
                count = Math.min(maxNotes, Math.floor(Math.random() * 6) + 1);
            }
            remaining -= count * note;
        }

        result[note] = count;
    }
    for (var i = 0; i < denominations.length; i++) {
        var note = denominations[i];
        while (remaining >= note) {
            result[note]++;
            remaining -= note;
        }
    }
    if (remaining > 0) {
        output.innerHTML = "Cannot dispense exact amount.";
        return;
    }
    output.innerHTML = `<strong> Denominatiom PKR ${amount}</strong><br><br>`;
    for (var note of denominations) {
        if (result[note] > 0) {
            output.innerHTML += `<div class="note">${note} x ${result[note]}</div>`;
        }
    }
}