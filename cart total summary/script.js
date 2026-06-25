
const cartItems = [
  { name: 'Notebook', price: 10, quantity: 2 },
  { name: 'Pen', price: 2, quantity: 5 },
  { name: 'Bag', price: 30, quantity: 1 },
  { name: 'Pencil', price: 10, quantity: 3 },
];

cartItems.forEach(cartItem => {
  console.log(cartItem.name);
  console.log(cartItem.price);
  console.log(cartItem.quantity);
});


const total = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
console.log(`Subtotal Price is ${total}`);



// function totalPrice(){
//   let total = 0;

//   for(const cartItem of cartItems){
//     total += cartItem.price * cartItem.quantity;
//   }

//   return total;
// }
// console.log(totalPrice(cartItems));


function finalPrice(totalPrice, discountPrice){
  return total - discountPrice;
}

console.log(`Final Price after discount is ${finalPrice(total, 20)}`);