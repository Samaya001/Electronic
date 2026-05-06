const showCont = document.getElementById("showcase-container");
const newsCont = document.getElementById("newsCont");

fetch("./data.json")
  .then(response => response.json())
  .then(data => {

    renderShowcase(data.productsData);

    renderNews(data.newsData);

  });

// Products
function renderShowcase(productsData) {

    let content = '';

    productsData.forEach(column => {

        let items = '';

        column.items.forEach(product => {

            items += `
                <div class="showcase-item">

                    <img 
                        src="${product.image}" 
                        alt="product" 
                        class="showcase-img"
                    >

                    <div class="showcase-info">

                        <h4>${product.title}</h4>

                        <div class="showcase-price">
                            ${product.price}
                        </div>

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
// News
function renderNews(newsData) {

    newsCont.innerHTML = newsData.map(news => `

        <div class="news-card">

            <img src="${news.img}" alt="${news.title}">

            <div class="news-content">

                <div class="news-meta">

                    <img 
                        src="./assets/icons/userCircle.png" 
                        alt="${news.author}"
                    >

                    <span>${news.author}</span>

                    <img 
                        src="./assets/icons/CalendarBlank.png" 
                        alt="Date"
                    >

                    <span>${news.date}</span>

                    <img 
                        src="./assets/icons/ChatCircleDots.png" 
                        alt="Views"
                    >

                    <span>${news.views}</span>

                </div>

                <h4>${news.title}</h4>

                <p>${news.text}</p>

                <a href="#" class="read-more">

                    READ MORE 

                    <i class="fas fa-arrow-right"></i>

                </a>

            </div>

        </div>

    `).join('');
}