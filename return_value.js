function calculateTax(price, taxRate) {
	let tax = taxRate * price;
	return price + tax;
}

let myTax = calculateTax(43, 8);

console.log(myTax);

// provide the amount as an integer
function formatPrice(amount) {
	let formattedAmount = `$${amount.toFixed(2)}`;
	return formattedAmount;
}

console.log(formatPrice(80));

function processOrder(price, quantity, taxRate) {
	let subtotal = price * quantity;
	let amountPlusTax = calculateTax(subtotal, taxRate);
	let formattedAmount = formatPrice(amountPlusTax);

	return formattedAmount;
}

console.log(processOrder(25.99, 3, 0.08));
