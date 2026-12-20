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
            name: card.dataset.name,
            price: Number(card.dataset.price),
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