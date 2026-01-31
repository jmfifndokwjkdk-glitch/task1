function calculateCheckout() {
    let price = parseFloat(document.getElementById('price').value);
    let quantity = parseInt(document.getElementById('quantity').value);
    let coupon = parseFloat(document.getElementById('coupon').value);

    let total = price * quantity;

    let shipping = total >= 1000 ? 0 : 60;
    total += shipping;

    total = total * (1 - coupon / 100);

    total *= 1.14;

    document.getElementById('result').innerHTML = "المبلغ النهائي = " + total.toFixed(2) + " جنيه";
}
