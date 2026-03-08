import {cart} from './cart.js';
import {getProduct} from './products.js';

export function renderPaymentSummary() {
  let productPrice = 0;

  cart.forEach((cartItem) => {
    const product = getProduct(cartItem.productId);
    productPrice += product.price * cartItem.quantity
  });



  const paymentSummaryHTML = `
    <div class="summary_container">
      <div class="left-section">
        <div class="order_items">Item(s)</div>
        <div class="total-items">Cost</div>
        <div class="delivery">Delivery <input type="checkbox" name="" id=""> </div>
      </div>
      <div class="right-section">
        <div><span>2</span></div>
        <div class="order-total-amount">&#8358;${product.price}</div>
        <div class="delivery-cost">&#8358;1,000</div>
      </div>

      <div class="total">Total</div>

      <div class="total-amount">&#8358;<span>${product.price + 1000}</span> </div>
    </div>
  `;

  document.querySelector('.js-payment-summary').
  innerHTML = paymentSummaryHTML;
}