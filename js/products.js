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