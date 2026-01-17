  const orderHistoryContainer = document.getElementById('orderHistoryContainer');

  const orders = JSON.parse(localStorage.getItem('orders')) || [];

  if (orders.length === 0) {
    orderHistoryContainer.innerHTML = `<p class="empty">You have no past orders.</p>`;
  } else {
    orders.forEach((order, index) => {
      const orderCard = document.createElement('div');
      orderCard.classList.add('order-card');

      orderCard.innerHTML = `<h3>Order #${index + 1} - ${new Date(order.date).toLocaleString()}</h3>`;

      let orderItemsHTML = '';
      let total = 0;

      order.items.forEach(item => {
        
        const menuItem = menuItemsData.filter((i) => i.id == item.id);
        total += menuItem[0].price * item.Quantity;
        orderItemsHTML += `
          <div class="order-item">
            <span>${menuItem[0].title} x ${item.Quantity}</span>
            <span>$${menuItem[0].price * item.Quantity}</span>
          </div>
        `;
      });

      orderCard.innerHTML += orderItemsHTML;
      orderCard.innerHTML += `<div class="total">Total: $${total}</div>`;

      orderHistoryContainer.appendChild(orderCard);
    });
  }