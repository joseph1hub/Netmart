import {cart, removeFromCart} from './cart.js';
import {products, getProduct} from './products.js';
import {renderPaymentSummary} from './paymentSummary.js';



let cartSummaryHTML = '';

cart.forEach((cartItem) => {
  const productId = cartItem.productId;

  const matchingProduct = getProduct(productId);

  cartSummaryHTML += `
    <div class="selects js-cart-item-container-${matchingProduct.id}">
      <div class="selected-container">
            <button class="remove js-delete-link" data-product-id="${matchingProduct.id}">&times;</button>
        <div class="image-section"> <img style="width: 100%; height: 100%; object-fit: cover;" src="${matchingProduct.image}" alt="product-image"><span></span></div>
        <div class="info-section">
          <div class="name-section">
            Name 
            <span>${matchingProduct.name}</span>
          </div>
          <div class="price">
          price <span>&#8358; ${matchingProduct.price.toLocaleString() }</span>
          </div>
          <div class="quantity">
            Quantity 
            <span>${cartItem.quantity}</span>
          </div>
        </div>
      </div>
    </div>
  `;
});


  document.querySelector('.js-order-summary')
    .innerHTML = cartSummaryHTML;

    document.querySelectorAll('.js-delete-link')
      .forEach((link) => {
        link.addEventListener('click', () => {
          const productId = link.dataset.productId;
          removeFromCart(productId);

          const container = document.querySelector(
            `.js-cart-item-container-${productId}`);
            container.remove();

            renderPaymentSummary();
        });
      });
