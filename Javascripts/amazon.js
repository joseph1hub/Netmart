import {cart, addToCart} from './cart.js';
import {products} from './products.js';


let productsHTML = '';

    products.forEach((product) => {
      productsHTML += `
        <div class="items__container">
          <img src="${product.image}" alt="item-image">
          <div class="items__content">
            <h2>${product.name}</h2>
            <p>&#8358;${product.price.toLocaleString() }</p>
            <button id="button" class="js-add-to-cart" data-product-id= "${product.id}">
            add to cart</button>
          </div>
        </div>
      `;

    });


    document.querySelector('.js-products-grid').
    innerHTML = productsHTML;

    function updateCartQuantity()  {
      let cartQuantity = 0

          cart.forEach((item) => {
            cartQuantity += item.quantity;
          });

          document.querySelector('.js-cart-quantity')
            .innerHTML = cartQuantity;
    }


    document.querySelectorAll('.js-add-to-cart')
      .forEach((button) => {
        button.addEventListener('click', () => {
          const productId = button.dataset.productId;
          addToCart(productId);
          updateCartQuantity();
        });
      });



