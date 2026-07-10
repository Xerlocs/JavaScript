function calculateSubtotal(items){
    var subtotal = 0;

    for (item of items){ 
        // subtotal += item.quantity * item.price;
        var sum = item.quantity * item.price;
        subtotal = subtotal + sum;
    }

    return subtotal;
}

function calculateDiscount(subtotal, discountPercent){
    return (subtotal * discountPercent) / 100;
}

function calculateTax(amountAfterDiscount, taxPercent){
    return (amountAfterDiscount * taxPercent) / 100;
}

function createCartSummary(items, discountPercent, taxPercent){
    const subSummary = calculateSubtotal(items);
    const disSummary = calculateDiscount(subSummary, discountPercent);
    const afterDiscount = subSummary - disSummary;
    const taxSummary = calculateTax(afterDiscount, taxPercent);

    return {
        subtotal: subSummary,
        discount: disSummary,
        tax: taxSummary,
        total: afterDiscount + taxSummary
    };
}

const cartItems = [
  { name: 'Notebook', price: 10, quantity: 2 },
  { name: 'Pen', price: 2, quantity: 5 },
  { name: 'Bag', price: 30, quantity: 1 },
];

console.log(createCartSummary(cartItems, 10, 5));
console.log(calculateSubtotal(cartItems));

const singleItemCart = [{ name: 'Mouse', price: 25, quantity: 2 }];
console.log(createCartSummary(singleItemCart, 0, 10));