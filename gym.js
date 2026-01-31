function calculateGym() {
    let months = parseInt(document.getElementById('months').value);
    let trainer = document.getElementById('trainer').checked;

    let basePrice = 350;
    let total = months * basePrice;
    let discount = 0;

    if (months >= 12) discount = 0.15;
    else if (months >= 6) discount = 0.10;

    total = total * (1 - discount);

    if (trainer) total += 200;

    total *= 1.14;

    document.getElementById('result').innerHTML = "المبلغ النهائي = " + total.toFixed(2) + " جنيه";
}
