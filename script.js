let orderItems = [];
let total = 0;

function addItem(name, price) {
  orderItems.push({ name, price });
  total += price;
  updateOrderDisplay();
}

function updateOrderDisplay() {
  const list = document.getElementById('order-list');
  const totalPrice = document.getElementById('total-price');

  list.innerHTML = '';
  orderItems.forEach(item => {
    const li = document.createElement('li');
    li.innerHTML = `<span>${item.name}</span><span>₹${item.price}</span>`;
    list.appendChild(li);
  });

  totalPrice.textContent = total;
}

function placeOrder() {
  if (orderItems.length === 0) return;

  // You can optionally show some message on-page instead of alert
  const orderSummary = document.getElementById('order-summary');
  if(orderSummary){
    orderSummary.innerHTML = `<strong>Order Placed!</strong><br>Total: ₹${total}`;
  }

  // Clear the order after placing
  orderItems = [];
  total = 0;
  updateOrderDisplay();
}

function clearOrder() {
  orderItems = [];
  total = 0;
  updateOrderDisplay();
  const orderSummary = document.getElementById('order-summary');
  if(orderSummary) orderSummary.innerHTML = '';
}
