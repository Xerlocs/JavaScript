function calculateDiscount(price, discountPercent){
    return (price * discountPercent) / 100;
}

function calculateTax(priceAfterDiscount, taxPercent){
    return (priceAfterDiscount * taxPercent) / 100;
}

function calculateFinalPrice(price, discountPercent, taxPercent){
    const discount = calculateDiscount(price, discountPercent);
    const priceAfterDiscount = price - discount;
    const tax = calculateTax(priceAfterDiscount, taxPercent);

    return price - discount + tax;
}

function createPriceSummary(price, discountPercent, taxPercent){
    const discountSummary = calculateDiscount(price, discountPercent);
    const priceAfterDiscount = price - discountSummary;

    return {
        price: price,
        discount: discountSummary,
        tax: calculateTax(priceAfterDiscount, taxPercent),
        finalPrice: calculateFinalPrice(price, discountPercent, taxPercent)
    };
}

console.log(createPriceSummary(100, 20, 10));
console.log(createPriceSummary(200, 25, 5));
console.log(createPriceSummary(50, 0, 10));