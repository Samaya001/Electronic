const basketContainer = document.querySelector("#basket-items");
const totalText = document.querySelector("#total");

//get

function getBasketProducts() {
  const basket = localStorage.getItem("basket");

  return basket ? JSON.parse(basket) : [];
}

//save

function saveBasketProducts(products) {
  localStorage.setItem("basket", JSON.stringify(products));
}

//cleanprice
function cleanPrice(price) {
  return Number(String(price).replace("$", "").replace(",", "").trim()) || 0;
}

//total
function calculateTotalPrice(products) {
  let total = 0;

  products.forEach((product) => {
    const price = cleanPrice(product.price);

    const count = Number(product.count) || 0;

    total += price * count;
  });

  return total;
}

//createproductcart

function createBasketRow(product) {
  const price = cleanPrice(product.price);

  const count = Number(product.count) || 0;

  const subtotal = price * count;

  return `

    <tr class="basket-row">

      <td>

        <div class="basket-product-box">

          <button
            class="delete-product-btn"
            onclick="removeBasketItem(${product.id})"
          >
            <i class="fa-solid fa-xmark"></i>
          </button>

          <div class="basket-product-content">

            <div class="basket-image-wrapper">

              <img
                src="${product.image}"
                alt="${product.title}"
              >

            </div>

            <div class="basket-product-info">

              <h4 class="basket-product-title">
                ${product.title}
              </h4>

            </div>

          </div>

        </div>

      </td>

      <td class="basket-price-text">

        $${price}

      </td>

      <td>

        <div class="basket-quantity-box">

          <button
            class="quantity-btn"
            onclick="changeProductCount(${product.id}, -1)"
          >
            -
          </button>

          <input
            type="text"
            class="quantity-input-field"
            value="${count}"
            readonly
          >

          <button
            class="quantity-btn"
            onclick="changeProductCount(${product.id}, 1)"
          >
            +
          </button>

        </div>

      </td>

      <td class="basket-subtotal-price">

        $${subtotal.toFixed(2)}

      </td>

    </tr>

  `;
}

//render
function renderBasketProducts() {
  const basket = getBasketProducts();

  basketContainer.innerHTML = "";

  if (basket.length === 0) {
    basketContainer.innerHTML = `

      <tr>

        <td colspan="4">

          <div class="empty-basket-message">

            Your shopping cart is empty

          </div>

        </td>

      </tr>

    `;
  } else {
    basket.forEach((product) => {
      basketContainer.innerHTML += createBasketRow(product);
    });
  }

  const totalPrice = calculateTotalPrice(basket);

  totalText.innerText = "$" + totalPrice.toFixed(2);

  updateCartBadge();
}

//remove

function removeBasketItem(productId) {
  let basket = getBasketProducts();

  basket = basket.filter((product) => {
    return product.id !== productId;
  });

  saveBasketProducts(basket);

  renderBasketProducts();
}

//changecount
function changeProductCount(productId, value) {
  let basket = getBasketProducts();

  basket.forEach((product) => {
    if (product.id === productId) {
      product.count = (Number(product.count) || 0) + value;
    }
  });

  basket = basket.filter((product) => {
    return product.count > 0;
  });

  saveBasketProducts(basket);

  renderBasketProducts();
}

//updatebadge

function updateCartBadge() {
  const cartCounter = document.querySelector("#cart-count");

  const basket = getBasketProducts();

  let totalItems = 0;

  basket.forEach((item) => {
    totalItems += Number(item.count) || 0;
  });

  if (cartCounter) {
    cartCounter.innerText = totalItems;
  }
}
// Init
renderBasketProducts();
