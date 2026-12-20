
function getCart() {
    const cart = localStorage.getItem("cart");

    if (cart === null) {
        return [];
    }

    return JSON.parse(cart);
}

function saveCart(cart) {
    localStorage.setItem("cart", JSON.stringify(cart));
}

function getOrders() {
    const orders = localStorage.getItem("orders");

    if (orders === null) {
        return [];
    }

    return JSON.parse(orders);
}

function saveOrders(orders) {
    localStorage.setItem("orders", JSON.stringify(orders));
}

// به‌روزرسانی شمارنده سبد خرید در تمام صفحات
function updateCartCount() {
    const cart = getCart();
    const cartCount = document.querySelector("#cart-count");

    let totalCount = 0;

    cart.forEach(function (item) {
        totalCount += Number(item.qty);
    });

    if (cartCount) {
        cartCount.textContent = totalCount;
    }
}

// مقداردهی شمارنده هنگام بارگذاری صفحه
updateCartCount();
