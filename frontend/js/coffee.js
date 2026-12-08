
document.addEventListener("DOMContentLoaded", function () {

    // =====================================
    //          DANH SÁCH DANH MỤC
    // =====================================

    const categories = [
        {
            id: 1,
            name: "Cà phê",
            description: "Đậm đà hương vị truyền thống",
            image: "https://th.bing.com/th/id/OIP.BWiOXB1kZU2AFUTwg5WPywHaEo",
            slug: "coffee"
        },
        {
            id: 2,
            name: "Trà sữa",
            description: "Béo thơm, ngọt dịu hấp dẫn",
            image: "https://tse1.mm.bing.net/th/id/OIP.KNzxaLJFyRJQKMMMi7sPRAHaHa",
            slug: "milktea"
        },
        {
            id: 3,
            name: "Trà trái cây",
            description: "Tươi mát từ thiên nhiên",
            image: "https://th.bing.com/th/id/OIP.Ca3gdtr_8gNCGI-NPoXS9AHaE8",
            slug: "tea"
        },
        {
            id: 4,
            name: "Nước ép",
            description: "Thanh mát và giàu vitamin",
            image: "https://www.bing.com/th/id/OIP.1g1EwtgEM0EnT4MDPojA5AHaE8",
            slug: "juice"
        },
        {
            id: 5,
            name: "Sinh tố",
            description: "Thơm ngon từ trái cây tươi",
            image: "https://i.pinimg.com/originals/db/43/2c/db432cd3feddebe5f9fb477b229d52f6.jpg",
            slug: "smoothie"
        }
    ];


    // =====================================
    //          SẢN PHẨM NỔI BẬT
    // =====================================

    const products = [
        {
            id: "CF001",
            name: "Espresso",
            description: "Cà phê nguyên chất đậm đà.",
            price: 35000,
            image: "https://www.bing.com/th/id/OIP.gU-OBzuBr_Z-lVhUtZJsZAHaE8"
        },
        {
            id: "CF002",
            name: "Cà phê sữa",
            description: "Hương vị truyền thống thơm ngon.",
            price: 30000,
            image: "https://www.bing.com/th/id/OIP.-kwobbU7-_CkAir5ejO4vgHaFy"
        },
        {
            id: "CF003",
            name: "Latte",
            description: "Cà phê kết hợp cùng sữa tươi.",
            price: 45000,
            image: "https://www.bing.com/th/id/OIP.K3wiOh6WN6Ynztm8vYfgtgHaE8"
        },
        {
            id: "CF004",
            name: "Cappuccino",
            description: "Bọt sữa mềm mịn, thơm béo.",
            price: 45000,
            image: "https://ts3.mm.bing.net/th?id=OIP.bMCzUt7cNrU3PcvdDW1QBgHaHa"
        },
        {
            id: "CF005",
            name: "Cold Brew",
            description: "Cà phê ủ lạnh thanh mát.",
            price: 40000,
            image: "https://th.bing.com/th/id/OIP.13XXunH4vt2KzROPDl3xaQHaE8"
        },
        {
            id: "CF006",
            name: "Bạc xỉu",
            description: "Ngọt béo, thơm nhẹ vị cà phê.",
            price: 35000,
            image: "https://th.bing.com/th/id/OIP.TmIx0Z18Usrr4odaTtZDmwHaEL"
        }
    ];


    // =====================================
    //          HIỂN THỊ DANH MỤC
    // =====================================

    function renderCategories() {

        const categoryList = document.getElementById("category-list");

        if (!categoryList) return;

        categoryList.innerHTML = categories.map(category => `
            <a href="/frontend/coffee/product.html?category=${category.slug}"
               class="category-card">

                <img src="${category.image}"
                     alt="${category.name}"
                     class="category-image">

                <h2>${category.name}</h2>

                <p>${category.description}</p>

            </a>
        `).join("");
    }


    // =====================================
    //          HIỂN THỊ SẢN PHẨM
    // =====================================

    function renderProducts() {

        const productList = document.getElementById("featured-products");

        if (!productList) return;

        productList.innerHTML = products.map(product => `
            <div class="panel-card">

                <img src="${product.image}" alt="${product.name}">

                <div class="panel-info">

                    <h3>${product.name}</h3>

                    <p>${product.description}</p>

                    <span>
                        ${product.price.toLocaleString("vi-VN")}đ
                    </span>

                    <button class="add-to-cart"
                            data-id="${product.id}">
                        Thêm giỏ hàng
                    </button>

                </div>

            </div>
        `).join("");
    }


    // =====================================
    //          THÊM VÀO GIỎ HÀNG
    // =====================================

    document.addEventListener("click", function(event) {

        const button = event.target.closest(".add-to-cart");

        if (!button) return;

        const id = button.dataset.id;

        const product = products.find(item => item.id === id);

        if (!product) return;

        let cart = JSON.parse(localStorage.getItem("cart")) || [];

        const existingProduct = cart.find(item => item.id === id);

        if (existingProduct) {
            existingProduct.quantity += 1;
        } else {
            cart.push({
                id: product.id,
                name: product.name,
                price: product.price,
                image: product.image,
                quantity: 1
            });
        }

        localStorage.setItem("cart", JSON.stringify(cart));

        alert("Đã thêm " + product.name + " vào giỏ hàng!");

    });


    // =====================================
    //          KHỞI CHẠY
    // =====================================

    renderCategories();
    renderProducts();

});
