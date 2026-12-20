
const cartItems = document.querySelector("#cart-items");
const cartEmpty = document.querySelector("#cart-empty");
const orderSummary = document.querySelector("#order-summary");
const cartTotal = document.querySelector("#cart-total");
const finalTotal = document.querySelector(".final-total strong");

// قالب‌بندی قیمت به شکل فارسی
function formatPrice(price) {
    return Number(price).toLocaleString("fa-IR") + " تومان";
}

// نمایش محصولات سبد خرید
function renderCart() {
    const cart = getCart();

    cartItems.innerHTML = "";

    let totalPrice = 0;

    if (cart.length === 0) {
        cartEmpty.style.display = "block";
        orderSummary.style.display = "none";
    } else {
        cartEmpty.style.display = "none";
        orderSummary.style.display = "block";
    }

    cart.forEach(function (item) {
        const price = Number(item.price);
        const quantity = Number(item.qty);
        const itemTotal = price * quantity;

        totalPrice += itemTotal;

        const article = document.createElement("article");
        article.className = "cart-item";

        const imageContainer = document.createElement("div");
        imageContainer.className = "cart-item-image";

        const image = document.createElement("img");
        image.src = item.image;
        image.alt = item.name;

        imageContainer.appendChild(image);

        const info = document.createElement("div");
        info.className = "cart-item-info";

        const title = document.createElement("h2");
        title.textContent = item.name;

        const priceText = document.createElement("p");
        priceText.className = "cart-item-price";
        priceText.textContent = "قیمت واحد: " + formatPrice(price);

        const quantityContainer = document.createElement("div");
        quantityContainer.className = "cart-item-quantity";

        const decreaseButton = document.createElement("button");
        decreaseButton.type = "button";
        decreaseButton.textContent = "−";
        decreaseButton.dataset.action = "decrease";
        decreaseButton.dataset.id = item.id;
        decreaseButton.setAttribute("aria-label", "کاهش تعداد");

        const quantityText = document.createElement("span");
        quantityText.textContent = quantity.toLocaleString("fa-IR");

        const increaseButton = document.createElement("button");
        increaseButton.type = "button";
        increaseButton.textContent = "+";
        increaseButton.dataset.action = "increase";
        increaseButton.dataset.id = item.id;
        increaseButton.setAttribute("aria-label", "افزایش تعداد");

        quantityContainer.append(
            decreaseButton,
            quantityText,
            increaseButton
        );

        const itemTotalText = document.createElement("strong");
        itemTotalText.className = "cart-item-total";
        itemTotalText.textContent = "جمع: " + formatPrice(itemTotal);

        const removeButton = document.createElement("button");
        removeButton.type = "button";
        removeButton.className = "remove-item";
        removeButton.textContent = "حذف محصول";
        removeButton.dataset.action = "remove";
        removeButton.dataset.id = item.id;

        info.append(
            title,
            priceText,
            quantityContainer,
            itemTotalText,
            removeButton
        );

        article.append(imageContainer, info);
        cartItems.appendChild(article);
    });

    cartTotal.textContent = formatPrice(totalPrice);
    finalTotal.textContent = formatPrice(totalPrice);

    updateCartCount();
}

// مدیریت دکمه‌های افزایش، کاهش و حذف
cartItems.addEventListener("click", function (event) {
    const button = event.target.closest("button");

    if (!button) {
        return;
    }

    const action = button.dataset.action;
    const productId = Number(button.dataset.id);

    let cart = getCart();

    const product = cart.find(function (item) {
        return Number(item.id) === productId;
    });

    if (!product) {
        return;
    }

    if (action === "increase") {
        product.qty++;
    }

    else if (action === "decrease") {
        if (product.qty > 1) {
            product.qty--;
        } else {
            cart = cart.filter(function (item) {
                return Number(item.id) !== productId;
            });
        }
    }

    else if (action === "remove") {
        cart = cart.filter(function (item) {
            return Number(item.id) !== productId;
        });
    }

    saveCart(cart);
    renderCart();
});

// نمایش اولیه سبد خرید
renderCart();
