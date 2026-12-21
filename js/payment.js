const paymentForm = document.querySelector("#payment-form");

paymentForm.addEventListener("submit", function (event) {
    event.preventDefault();

    // دریافت سبد خرید
    const cart = getCart();

    if (cart.length === 0) {
        alert("سبد خرید شما خالی است.");
        window.location.href = "cart.html";
        return;
    }

    // دریافت اطلاعات فرم
    const customerName = document.querySelector("#customer-name").value.trim();
    const customerPhone = document.querySelector("#customer-phone").value.trim();
    const provinceSelect = document.querySelector("#province");
    const province = provinceSelect.options[provinceSelect.selectedIndex].text;
    const address = document.querySelector("#address").value.trim();
    const postalCode = document.querySelector("#postal-code").value.trim();

    const shippingInput = document.querySelector('input[name="shipping"]:checked');
    const shipping = shippingInput.value;

    // محاسبه مبلغ نهایی
    const total = cart.reduce(function (sum, item) {
        return sum + Number(item.price) * Number(item.qty);
    }, 0);

    // ساخت سفارش جدید
    const order = {
        id: "ORD-" + Date.now(),
        date: new Date().toLocaleDateString("fa-IR"),
        customer: {
            name: customerName,
            phone: customerPhone,
            province: province,
            address: address,
            postalCode: postalCode
        },
        shipping: shipping,
        items: cart,
        total: total
    };

    // ذخیره سفارش
    const orders = getOrders();
    orders.push(order);
    saveOrders(orders);

    // خالی کردن سبد خرید
    saveCart([]);
    updateCartCount();

    alert("سفارش شما با موفقیت ثبت شد.");

    // انتقال به صفحه سفارش‌های من
    window.location.href = "orders.html";
});