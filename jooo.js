function calculateElectricity() {
    let consumption = parseFloat(document.getElementById('consumption').value);
    let serviceFee = 5;
    let total;

    if (consumption <= 100) total = consumption * 0.75;
    else total = 100 * 0.75 + (consumption - 100) * 1.20;

    total += serviceFee;

    total *= 1.14;

    document.getElementById('result').innerHTML = "فاتورة الكهرباء = " + total.toFixed(2) + " جنيه";
}
