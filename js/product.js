const selectedProduct = JSON.parse(
    localStorage.getItem("selectedProduct")
);

if (selectedProduct) {

    // نمایش اطلاعات اصلی محصول
    document.querySelector("#breadcrumb-name").textContent =
        selectedProduct.name;

    document.querySelector("#product-name").textContent =
        selectedProduct.name;

    document.querySelector("#product-description").textContent =
        selectedProduct.description;

    document.querySelector("#product-image").src =
        selectedProduct.image;

    document.querySelector("#product-image").alt =
        selectedProduct.name;

    document.querySelector("#product-price").textContent =
        Number(selectedProduct.price).toLocaleString("fa-IR") + " تومان";


    // تعیین نام دسته‌بندی محصول
    const categories = {
        gpu: "کارت گرافیک",
        cpu: "پردازنده",
        motherboard: "مادربرد",
        ram: "حافظه رم"
    };

    const categoryName = categories[selectedProduct.category] || "نامشخص";

    // استخراج برند از نام محصول
    const brand = selectedProduct.name.split(" ")[0];


    // ساخت مشخصات فنی محصول
    const specifications = [
        ["نام محصول", selectedProduct.name],
        ["برند", brand],
        ["نوع قطعه", categoryName],
        ["دسته‌بندی", categoryName],
        ["کاربری", selectedProduct.description]
    ];

    const specificationsTable = document.querySelector(
        "#product-specifications"
    );

    specificationsTable.innerHTML = "";

    specifications.forEach(function (specification) {

        const row = document.createElement("tr");

        const title = document.createElement("th");
        title.textContent = specification[0];

        const value = document.createElement("td");
        value.textContent = specification[1];

        row.append(title, value);
        specificationsTable.appendChild(row);

    });


    // افزودن محصول به سبد خرید
    const addToCartButton = document.querySelector("#add-to-cart");

    addToCartButton.addEventListener("click", function () {

        const cart = getCart();

        const existingProduct = cart.find(function (item) {
            return Number(item.id) === Number(selectedProduct.id);
        });

        if (existingProduct) {
            existingProduct.qty++;
        } else {

            const product = {
                id: selectedProduct.id,
                name: selectedProduct.name,
                price: Number(selectedProduct.price),
                image: selectedProduct.image,
                qty: 1
            };

            cart.push(product);
        }

        saveCart(cart);
        updateCartCount();

    });

} else {

    alert("محصولی برای نمایش انتخاب نشده است.");
    window.location.href = "products.html";

}