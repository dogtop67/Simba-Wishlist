const wishForm = document.querySelector('#wish-form');
const wishName = document.querySelector('#wish-name');
const wishLink = document.querySelector('#wish-link');
const wishPrice = document.querySelector('#wish-price');
const wishListContainer = document.querySelector('#wish-list-container');

let wishes = [];

wishForm.addEventListener('submit', function (event) {
    event.preventDefault();
    const newWish = {
        name: wishName.value.trim(),
        link: wishLink.value.trim(),
        price: wishPrice.value.trim()
    };
    wishes.push(newWish);
    renderWishes();
    saveToStorage();
    wishForm.reset();
});

function renderWishes() {
    wishListContainer.innerHTML = '';

    for (let i = 0; i < wishes.length; i++) {
        const wish = wishes[i];
        wishListContainer.innerHTML += `
            <div class="wish-item">
                <h3>${wish.name}</h3>
                ${wish.price ? `<p>${wish.price} грн</p>` : ''}
                ${wish.link ? `<a class="shop-btn" target="_blank" href="${wish.link}">До магазину</a>` : ''}
            </div>
        `;
    }
}

function saveToStorage() {
    localStorage.setItem('wishlist_html', wishListContainer.innerHTML);
}

function loadFromStorage() {
    const savedHtml = localStorage.getItem('wishlist_html');
    if (savedHtml) {
        wishListContainer.innerHTML = savedHtml;
    }
}

loadFromStorage();
