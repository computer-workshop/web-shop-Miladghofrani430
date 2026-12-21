const productCards = document.querySelectorAll(".product-card");

// افزودن محصولات به سبد خرید
productCards.forEach(function (card) {
    const addButton = card.querySelector("button");

    if (!addButton) {
        return;
    }

    addButton.addEventListener("click", function () {

        const product = {
            id: Number(card.dataset.id),
            name: card.querySelector("h2").textContent.trim(),
            price: Number(
                card.querySelector("strong").textContent.replace(/[^\d]/g, "")
            ),
            image: card.querySelector("img").getAttribute("src"),
            qty: 1
        };

        const cart = getCart();

        const existingProduct = cart.find(function (item) {
            return item.id === product.id;
        });

        if (existingProduct) {
            existingProduct.qty++;
        } else {
            cart.push(product);
        }

        saveCart(cart);
        updateCartCount();

    });
});


// ذخیره اطلاعات محصول انتخاب‌شده
productCards.forEach(function (card) {

    const productLinks = card.querySelectorAll('a[href="product.html"]');

    productLinks.forEach(function (link) {

        link.addEventListener("click", function () {

            const product = {
                id: Number(card.dataset.id),
                name: card.querySelector("h2").textContent.trim(),
                price: Number(
                    card.querySelector("strong").textContent.replace(/[^\d]/g, "")
                ),
                image: card.querySelector("img").getAttribute("src"),
                description: card.querySelector("p").textContent.trim(),
                category: card.dataset.category
            };

            localStorage.setItem(
                "selectedProduct",
                JSON.stringify(product)
            );

        });

    });

});


// جست‌وجو و فیلتر محصولات

const searchInput = document.querySelector("#search");
const filterButtons = document.querySelectorAll(".filters button");
const noResults = document.querySelector("#no-results");

let selectedCategory = "all";

// تابع نمایش محصولات بر اساس جست‌وجو و دسته‌بندی
function filterProducts() {

    const searchText = searchInput.value.trim().toLowerCase();

    let visibleProducts = 0;

    productCards.forEach(function (card) {

        const productName = card.dataset.name.toLowerCase();
        const productCategory = card.dataset.category;

        const matchesSearch = productName.includes(searchText);

        const matchesCategory =
            selectedCategory === "all" ||
            productCategory === selectedCategory;

        if (matchesSearch && matchesCategory) {
            card.style.display = "";
            visibleProducts++;
        } else {
            card.style.display = "none";
        }

    });

    // نمایش پیام در صورت پیدا نشدن محصول
    if (visibleProducts === 0) {
        noResults.style.display = "block";
    } else {
        noResults.style.display = "none";
    }

}


// اجرای جست‌وجو هنگام تایپ
searchInput.addEventListener("input", filterProducts);


// فیلتر محصولات با دکمه‌های دسته‌بندی
filterButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        selectedCategory = button.dataset.category;

        filterButtons.forEach(function (filterButton) {
            filterButton.setAttribute("aria-pressed", "false");
        });

        button.setAttribute("aria-pressed", "true");

        filterProducts();

    });

});


// انتخاب دسته‌بندی همه در شروع
filterButtons.forEach(function (button) {
    button.setAttribute(
        "aria-pressed",
        button.dataset.category === "all" ? "true" : "false"
    );
});

// نمایش اولیه محصولات
filterProducts();