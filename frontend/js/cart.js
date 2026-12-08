
// ==========================================
//          CRAFT COFFEE CO. - CART JS
// ==========================================

document.addEventListener("DOMContentLoaded", function () {

    const CART_KEY = "cart";

    // ======================================
    //          KHAI BÁO GIỎ HÀNG
    // ======================================

    function getCart() {
        try {
            const data = JSON.parse(localStorage.getItem(CART_KEY));
            return Array.isArray(data) ? data : [];
        } catch (error) {
            console.error("Lỗi đọc giỏ hàng:", error);
            return [];
        }
    }

    let cart = getCart();

    // Lưu giỏ hàng
    function saveCart() {
        localStorage.setItem(CART_KEY, JSON.stringify(cart));
    }

    // Định dạng tiền
    function formatPrice(price) {
        return Number(price || 0).toLocaleString("vi-VN") + "đ";
    }

    // Chuyển giá thành số
    function parsePrice(value) {
        return Number(String(value).replace(/[^\d]/g, "")) || 0;
    }

    // Chống lỗi HTML
    function escapeHTML(value) {
        return String(value ?? "").replace(/[&<>"']/g, char => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        })[char]);
    }

    // ======================================
    //          CẬP NHẬT SỐ LƯỢNG
    // ======================================

    function updateCartCount() {

        const totalQuantity = cart.reduce(
            (total, item) => total + Number(item.quantity || 0),
            0
        );

        document.querySelectorAll(
            "#cart-count, .cart-count, .item-count"
        ).forEach(element => {
            element.textContent = totalQuantity;
        });
    }

    // ======================================
    //          THÊM SẢN PHẨM
    // ======================================

    function addToCart(product) {

        if (
            !product ||
            !product.id ||
            !product.name ||
            product.price == null
        ) {
            alert("Thông tin sản phẩm không hợp lệ!");
            return;
        }

        // Luôn lấy dữ liệu mới nhất
        cart = getCart();

        const existingProduct = cart.find(
            item => String(item.id) === String(product.id)
        );

        if (existingProduct) {

            existingProduct.quantity =
                Number(existingProduct.quantity || 0) + 1;

        } else {

            cart.push({
                id: String(product.id),
                name: product.name,
                price: Number(product.price),
                image: product.image || "",
                quantity: 1
            });
        }

        saveCart();

        // Cập nhật ngay trong trang hiện tại
        updateCartCount();

        // Thông báo cho các thành phần khác
        window.dispatchEvent(new CustomEvent("cartUpdated"));

        alert("Đã thêm " + product.name + " vào giỏ hàng!");
    }

    // ======================================
    //          LẤY THÔNG TIN SẢN PHẨM
    // ======================================

    function getProductFromCard(button) {

        const card = button.closest(
            ".panel-card, .slider-card, .product-card"
        );

        if (!card) return null;

        const nameElement = card.querySelector(
            ".name, .panel-info h3, .product-name, h3"
        );

        const priceElement = card.querySelector(
            ".price, .panel-info span, .product-price"
        );

        const imageElement = card.querySelector("img");

        const id = button.dataset.id || card.dataset.id;

        if (!id || !nameElement || !priceElement) {
            console.error("Thiếu thông tin sản phẩm:", card);
            return null;
        }

        return {
            id: id,
            name: nameElement.textContent.trim(),
            price: parsePrice(priceElement.textContent),
            image: imageElement ? imageElement.src : ""
        };
    }

    // ======================================
    //          TĂNG / GIẢM SỐ LƯỢNG
    // ======================================

    function changeQuantity(id, amount) {

        cart = getCart();

        const product = cart.find(
            item => String(item.id) === String(id)
        );

        if (!product) return;

        product.quantity =
            Number(product.quantity || 1) + amount;

        if (product.quantity <= 0) {
            cart = cart.filter(
                item => String(item.id) !== String(id)
            );
        }

        saveCart();
        renderCart();
        updateCartCount();

        window.dispatchEvent(new CustomEvent("cartUpdated"));
    }

    // ======================================
    //          XÓA SẢN PHẨM
    // ======================================

    function removeProduct(id) {

        cart = getCart();

        cart = cart.filter(
            item => String(item.id) !== String(id)
        );

        saveCart();
        renderCart();
        updateCartCount();

        window.dispatchEvent(new CustomEvent("cartUpdated"));
    }

    // ======================================
    //          XÓA TOÀN BỘ GIỎ HÀNG
    // ======================================

    function clearCart() {

        cart = getCart();

        if (cart.length === 0) return;

        if (!confirm("Bạn có chắc muốn xóa toàn bộ giỏ hàng?")) {
            return;
        }

        cart = [];

        saveCart();
        renderCart();
        updateCartCount();

        window.dispatchEvent(new CustomEvent("cartUpdated"));
    }

    // ======================================
    //          HIỂN THỊ GIỎ HÀNG
    // ======================================

    function renderCart() {

        const cartContainer =
            document.getElementById("cart-items");

        if (!cartContainer) return;

        if (cart.length === 0) {

            cartContainer.innerHTML = `
                <div class="empty-cart">
                    <i class="fa-solid fa-cart-shopping"></i>
                    <h3>Giỏ hàng của bạn đang trống!</h3>
                    <p>Hãy chọn những món đồ uống yêu thích nhé.</p>
                    <a href="/frontend/coffee/product.html">
                        Tiếp tục mua hàng
                    </a>
                </div>
            `;

            updateCartTotals(0);
            return;
        }

        cartContainer.innerHTML = cart.map(item => {

            const quantity = Number(item.quantity || 1);
            const price = Number(item.price || 0);

            return `
                <div class="cart-item">

                    <div class="cart-item-image">
                        <img
                            src="${escapeHTML(item.image)}"
                            alt="${escapeHTML(item.name)}"
                        >
                    </div>

                    <div class="cart-item-info">

                        <h3>${escapeHTML(item.name)}</h3>

                        <p class="cart-item-price">
                            ${formatPrice(price)}
                        </p>

                        <div class="quantity-control">

                            <button
                                class="quantity-minus"
                                data-id="${escapeHTML(item.id)}"
                                type="button"
                            >
                                -
                            </button>

                            <span class="quantity">
                                ${quantity}
                            </span>

                            <button
                                class="quantity-plus"
                                data-id="${escapeHTML(item.id)}"
                                type="button"
                            >
                                +
                            </button>

                        </div>

                    </div>

                    <div class="cart-item-total">

                        <strong>
                            ${formatPrice(price * quantity)}
                        </strong>

                        <button
                            class="remove-item"
                            data-id="${escapeHTML(item.id)}"
                            type="button"
                        >
                            <i class="fa-solid fa-trash"></i>
                            Xóa
                        </button>

                    </div>

                </div>
            `;

        }).join("");

        const subtotal = cart.reduce(
            (total, item) =>
                total + Number(item.price) * Number(item.quantity),
            0
        );

        updateCartTotals(subtotal);
    }

    // ======================================
    //          TÍNH TỔNG TIỀN
    //          KHÔNG CÓ PHÍ VẬN CHUYỂN
    // ======================================

    function updateCartTotals(subtotal) {

        const subtotalElement =
            document.getElementById("subtotal");

        const shippingElement =
            document.getElementById("shipping");

        const totalElement =
            document.getElementById("grand-total");

        if (subtotalElement) {
            subtotalElement.textContent = formatPrice(subtotal);
        }

        if (shippingElement) {
            shippingElement.textContent = formatPrice(0);
        }

        if (totalElement) {
            totalElement.textContent = formatPrice(subtotal);
        }
    }

    // ======================================
    //          XỬ LÝ CLICK
    // ======================================

    document.addEventListener("click", function (event) {

        // Thêm sản phẩm ở coffee.html
        const addButton = event.target.closest(
            ".add-to-cart, .add-cart"
        );

        if (addButton) {

            const product = getProductFromCard(addButton);

            if (product) {
                addToCart(product);
            }

            return;
        }

        // Xóa sản phẩm
        const removeButton =
            event.target.closest(".remove-item");

        if (removeButton) {
            removeProduct(removeButton.dataset.id);
            return;
        }

        // Giảm số lượng
        const minusButton =
            event.target.closest(".quantity-minus");

        if (minusButton) {
            changeQuantity(minusButton.dataset.id, -1);
            return;
        }

        // Tăng số lượng
        const plusButton =
            event.target.closest(".quantity-plus");

        if (plusButton) {
            changeQuantity(plusButton.dataset.id, 1);
            return;
        }

        // Xóa tất cả
        const clearButton =
            event.target.closest(".clear-cart");

        if (clearButton) {
            clearCart();
        }
    });

    // ======================================
    //          ĐỒNG BỘ CÙNG TRANG
    // ======================================

    // Nhận sự kiện từ product.js
    // LƯU Ý: Phải nằm bên trong DOMContentLoaded

    window.addEventListener("cartUpdated", function () {

        cart = getCart();

        renderCart();
        updateCartCount();
    });

    // ======================================
    //          ĐỒNG BỘ KHÁC TAB
    // ======================================

    window.addEventListener("storage", function (event) {

        if (event.key === CART_KEY || event.key === null) {

            cart = getCart();

            renderCart();
            updateCartCount();
        }
    });

    // ======================================
    //          ĐỒNG BỘ KHI QUAY LẠI TRANG
    // ======================================

    window.addEventListener("pageshow", function () {

        cart = getCart();

        renderCart();
        updateCartCount();
    });

    // ======================================
    //          ĐỒNG BỘ KHI QUAY LẠI TAB
    // ======================================

    document.addEventListener("visibilitychange", function () {

        if (!document.hidden) {

            cart = getCart();

            renderCart();
            updateCartCount();
        }
    });

    // ======================================
    //          THANH TOÁN
    // ======================================

    function checkout() {

        cart = getCart();

        if (cart.length === 0) {
            alert("Giỏ hàng đang trống!");
            return;
        }

        window.location.href = "checkout.html";
    }

    // ======================================
    //          KHỞI CHẠY
    // ======================================

    cart = getCart();

    renderCart();
    updateCartCount();

    // Cho phép gọi checkout() từ HTML
    window.checkout = checkout;

});
