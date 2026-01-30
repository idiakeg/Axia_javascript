const shoppingCart = ["apple", "bread", "milk"];

shoppingCart.push("banana", "cheese");

shoppingCart.pop();

shoppingCart[0] = "orange";

// shoppingCart = ["1", "2"]; --> this throws an object assignment to a constant variable error.

console.log(shoppingCart);
