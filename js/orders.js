const ordersList = document.querySelector("#orders-list");
const ordersEmpty = document.querySelector("#orders-empty");
const ordersTable = document.querySelector(".orders-table-container");

// دریافت سفارش‌ها از localStorage
const orders = getOrders();

// اگر سفارشی وجود نداشت
if (orders.length === 0) {
    ordersEmpty.style.display = "block";
    ordersTable.style.display = "none";
} else {
    ordersEmpty.style.display = "none";
    ordersTable.style.display = "block";

    // نمایش سفارش‌ها
    orders.forEach(function (order) {
        const row = document.createElement("tr");

        // کد سفارش
        const idCell = document.createElement("td");
        idCell.textContent = order.id;

        // تاریخ سفارش
        const dateCell = document.createElement("td");
        dateCell.textContent = order.date;

        // اقلام سفارش
        const itemsCell = document.createElement("td");

        order.items.forEach(function (item, index) {
            const itemText = document.createElement("div");

            itemText.textContent =
                item.name + " - تعداد: " + item.qty;

            itemsCell.appendChild(itemText);
        });

        // مبلغ نهایی
        const totalCell = document.createElement("td");
        totalCell.textContent =
            Number(order.total).toLocaleString("fa-IR") + " تومان";

        // اضافه کردن سلول‌ها به ردیف
        row.append(
            idCell,
            dateCell,
            itemsCell,
            totalCell
        );

        // اضافه کردن ردیف به جدول
        ordersList.appendChild(row);
    });
}