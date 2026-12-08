
// ==========================================
//       CRAFT COFFEE CO. - PRODUCT JS
// ==========================================

document.addEventListener("DOMContentLoaded", function () {

    // ======================================
    //          DANH SÁCH SẢN PHẨM
    // ======================================

    const products = [
        {
            id: 1,
            name: "Cà phê đen",
            description: "Cà phê nguyên chất đậm đà.",
            price: 25000,
            category: "coffee",
            image: "https://images.unsplash.com/photo-1517701604599-bb29b565090c"
        },
        {
            id: 2,
            name: "Cà phê sữa",
            description: "Cà phê hòa quyện cùng sữa thơm béo.",
            price: 30000,
            category: "coffee",
            image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735"
        },
        {
            id: 3,
            name: "Bạc xỉu",
            description: "Hương vị cà phê nhẹ nhàng, béo ngậy.",
            price: 35000,
            category: "coffee",
            image: "https://images.unsplash.com/photo-1442512595331-e89e73853f31"
        },
        {
            id: 4,
            name: "Trà đào",
            description: "Trà đào thanh mát kết hợp đào tươi.",
            price: 35000,
            category: "tea",
            image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc"
        },
        {
            id: 5,
            name: "Trà vải",
            description: "Trà vải thơm ngọt, giải nhiệt.",
            price: 35000,
            category: "tea",
            image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc"
        },
        {
            id: 6,
            name: "Trà sữa truyền thống",
            description: "Trà sữa thơm béo với vị trà đậm đà.",
            price: 30000,
            category: "milktea",
            image: "https://images.unsplash.com/photo-1558857563-b371033873b8"
        },
        {
            id: 7,
            name: "Trà sữa matcha",
            description: "Matcha thơm dịu hòa quyện cùng sữa.",
            price: 40000,
            category: "milktea",
            image: "https://images.unsplash.com/photo-1515823064-d6e0c04616a7"
        },
        {
            id: 8,
            name: "Nước ép cam",
            description: "Nước cam tươi nguyên chất.",
            price: 35000,
            category: "juice",
            image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba"
        },
        {
            id: 9,
            name: "Nước ép dưa hấu",
            description: "Dưa hấu tươi mát, ngọt tự nhiên.",
            price: 30000,
            category: "juice",
            image: "https://images.unsplash.com/photo-1525385133512-2f3bdd039054"
        },
        {
            id: 10,
            name: "Sinh tố dâu",
            description: "Sinh tố dâu tươi thơm ngon.",
            price: 40000,
            category: "smoothie",
            image: "https://images.unsplash.com/photo-1505252585461-04db1eb84625"
        },
        {
            id: 11,
            name: "Sinh tố xoài",
            description: "Sinh tố xoài chín ngọt dịu.",
            price: 40000,
            category: "smoothie",
            image: "https://images.unsplash.com/photo-1546173159-315724a31696"
        }
    ];

    // ======================================
    //          DANH MỤC SẢN PHẨM
    // ======================================

    const categoryNames = {
        all: "Tất cả sản phẩm",
        coffee: "Cà phê",
        tea: "Trà trái cây",
        milktea: "Trà sữa",
        juice: "Nước ép",
        smoothie: "Sinh tố"
    };

    // ======================================
    //          LẤY PHẦN TỬ HTML
    // ======================================

    const productList = document.getElementById("product-list");
    const categoryTitle = document.getElementById("category-title");

    if (!productList || !categoryTitle) {
        console.error("Không tìm thấy product-list hoặc category-title!");
        return;
    }

    // ======================================
    //          LẤY CATEGORY TỪ URL
    // ======================================

    const params = new URLSearchParams(window.location.search);
    const currentCategory = params.get("category") || "all";

    // ======================================
    //          ĐỊNH DẠNG GIÁ
    // ======================================

    function formatPrice(price) {
        return Number(price).toLocaleString("vi-VN") + "đ";
    }

    // ======================================
    //          HIỂN THỊ TIÊU ĐỀ
    // ======================================

    function displayCategoryTitle() {
        categoryTitle.textContent =
            categoryNames[currentCategory] || "Tất cả sản phẩm";
    }

    // ======================================
    //          LỌC SẢN PHẨM
    // ======================================

    function filterProducts() {

        if (currentCategory === "all") {
            return products;
        }

        return products.filter(function (product) {
            return product.category === currentCategory;
        });
    }

    // ======================================
    //          HIỂN THỊ SẢN PHẨM
    // ======================================

    function displayProducts() {

        const filteredProducts = filterProducts();

        if (filteredProducts.length === 0) {
            productList.innerHTML = `
                <p class="empty-product">
                    Hiện chưa có sản phẩm trong danh mục này.
                </p>
            `;
            return;
        }

        productList.innerHTML = filteredProducts.map(function (product) {

            return `
                <div class="product-card">

                    <img
                        src="${product.image}"
                        alt="${product.name}"
                        loading="lazy"
                    >

                    <div class="product-info">

                        <h3>${product.name}</h3>

                        <p>${product.description}</p>

                        <div class="product-price">
                            ${formatPrice(product.price)}
                        </div>

                        <button
                            type="button"
                            onclick="addToCart(${product.id})"
                        >
                            <i class="fa-solid fa-cart-plus"></i>
                            Thêm vào giỏ hàng
                        </button>

                    </div>

                </div>
            `;

        }).join("");
    }

    // ======================================
    //          DANH MỤC ĐANG CHỌN
    // ======================================

    function updateCategoryActive() {

        const categoryButtons =
            document.querySelectorAll(".category-btn");

        categoryButtons.forEach(function (button) {

            const url = new URL(button.href);

            const buttonCategory =
                url.searchParams.get("category") || "all";

            button.classList.toggle(
                "active",
                buttonCategory === currentCategory
            );
        });
    }

    // ======================================
    //          THÊM VÀO GIỎ HÀNG
    // ======================================

    window.addToCart = function (id) {

        const product = products.find(function (item) {
            return String(item.id) === String(id);
        });

        if (!product) {
            alert("Không tìm thấy sản phẩm!");
            return;
        }

        let cart = [];

        try {
            const savedCart = JSON.parse(
                localStorage.getItem("cart")
            );

            cart = Array.isArray(savedCart) ? savedCart : [];

        } catch (error) {
            console.error("Lỗi đọc giỏ hàng:", error);
            cart = [];
        }

        const existingProduct = cart.find(function (item) {
            return String(item.id) === String(product.id);
        });

        if (existingProduct) {

            existingProduct.quantity =
                Number(existingProduct.quantity || 0) + 1;

        } else {

            cart.push({
                id: String(product.id),
                name: product.name,
                price: Number(product.price),
                image: product.image,
                quantity: 1
            });
        }

        // Lưu giỏ hàng
        localStorage.setItem("cart", JSON.stringify(cart));

        // Phát sự kiện để cart.js cập nhật ngay lập tức
        window.dispatchEvent(
            new CustomEvent("cartUpdated")
        );

        alert("Đã thêm " + product.name + " vào giỏ hàng!");
    };

    // ======================================
    //          KHỞI CHẠY
    // ======================================

    displayCategoryTitle();
    displayProducts();
    updateCategoryActive();

    console.log("Product JS đã kết nối thành công!");
    console.log("Danh mục hiện tại:", currentCategory);
    console.log("Số sản phẩm hiển thị:", filterProducts().length);

});
