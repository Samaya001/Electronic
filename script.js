const showCont = document.getElementById("showcase-container");
const newsCont = document.getElementById("newsCont");
const productsGrid = document.getElementById("productsGrid");

let allProducts = [];
let basket = JSON.parse(localStorage.getItem("basket")) || [];

fetch("./data.json")
  .then((res) => res.json())
  .then((data) => {
    if (showCont) {
      renderShowcase(data.productsData);
    }
    //news
    if (newsCont) {
      renderNews(data.newsData);
    }
    // products
    if (productsGrid) {
      allProducts = data.productsData.flatMap((cat) => cat.items);
      renderProducts(allProducts);
    }
    function updateResultsCount(count) {
      const resultText = document.getElementById("resultsText");
      resultText.innerText = `Showing ${count} Results`;
    }
    updateCartBadge();
  });
function renderShowcase(productsData) {
  let content = "";

  productsData.forEach((column) => {
    let items = "";

    column.items.forEach((product) => {
      items += `
        <div class="showcase-item">
          <img src="${product.image}" class="showcase-img" alt="product">

          <div class="showcase-info">
            <h4>${product.title}</h4>
            <div class="showcase-price">${product.price}</div>
          </div>
        </div>
      `;
    });

    content += `
      <div class="showcase-column">
        <h3>${column.title}</h3>
        ${items}
      </div>
    `;
  });

  showCont.innerHTML = content;
}

//news
function renderNews(newsData) {
  newsCont.innerHTML = newsData
    .map(
      (news) => `
    <div class="news-card">

      <img src="${news.img}" alt="${news.title}">

      <div class="news-content">
        <h4>${news.title}</h4>
        <p>${news.text}</p>
      </div>

    </div>
  `,
    )
    .join("");
}

//products
function renderProducts(products) {
  productsGrid.innerHTML = products
    .map(
      (product) => `
    <div class="product-card">

      <div class="product-badge">NEW</div>

      <div class="product-img-wrap">
        <img src="${product.image}" alt="${product.title}">
      </div>

      <div class="product-info">

        <div class="product-rating">
          <div class="stars">★★★★★</div>
          <span>(121)</span>
        </div>

        <h4>${product.title}</h4>

        <div class="product-price-row">

          <span class="product-price">${product.price}</span>

          <button class="add-cart-btn" onclick="addToBasket(${product.id})">
            🛒
          </button>

        </div>

      </div>

    </div>
  `,
    )
    .join("");
}
const pageButtons = document.querySelectorAll(".page-btn");

pageButtons.forEach((button) => {
  button.addEventListener("click", () => {
    pageButtons.forEach((btn) => {
      btn.classList.remove("active");
    });

    button.classList.add("active");
  });
});
//add
function addToBasket(id) {
  const product = allProducts.find((p) => p.id === id);

  if (!product) return;

  let basket = JSON.parse(localStorage.getItem("basket")) || [];

  const exists = basket.find((item) => item.id === id);

  if (exists) {
    exists.count += 1;
  } else {
    basket.push({
      ...product,
      count: 1,
    });
  }

  localStorage.setItem("basket", JSON.stringify(basket));

  updateCartBadge();
}

//badge
function updateCartBadge() {
  const cartCounter = document.querySelector("#cart-count");

  const basket = JSON.parse(localStorage.getItem("basket")) || [];

  const total = basket.reduce((sum, item) => sum + item.count, 0);

  if (!cartCounter) return;

  cartCounter.innerText = total;

  // hide if empty
  cartCounter.style.display = total > 0 ? "flex" : "none";
}
document.addEventListener("click", (e) => {
  if (e.target.classList.contains("page-btn")) {
    const buttons = document.querySelectorAll(".page-btn");

    buttons.forEach((btn) => {
      btn.classList.remove("active");
    });

    e.target.classList.add("active");
  }
});
