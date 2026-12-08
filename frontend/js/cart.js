
// ======================================
//       CRAFT COFFEE CO. - CART JS
// ======================================

// Lấy dữ liệu giỏ hàng
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Bổ sung số lượng mặc định cho sản phẩm cũ
cart.forEach(item => {
    if (!item.quantity || item.quantity < 1) {
        item.quantity = 1;
    }
});


// ======================================
//          HÀM HỖ TRỢ
// ======================================

// Định dạng tiền Việt Nam
function formatPrice(price) {
    return Number(price).toLocaleString("vi-VN") + "đ";
}

// Chống lỗi HTML
function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, function(char) {
        return {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        }[char];
    });
}

// Tạo ID sản phẩm từ tên
function createId(name) {
    return name
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/đ/g, "d")
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");
}

// Lưu giỏ hàng
function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
}

// Cập nhật số sản phẩm trên icon giỏ hàng
function updateCartCount() {

    const totalQuantity = cart.reduce(function(sum, item) {
        return sum + (Number(item.quantity) || 1);
    }, 0);

    const count = document.querySelector(".cart-count");

    if (count) {
        count.textContent = totalQuantity;
    }

    const cartCount = document.getElementById("cart-count");

    if (cartCount) {
        cartCount.textContent = totalQuantity + " sản phẩm";
    }
}


// ======================================
//          THÊM SẢN PHẨM
// ======================================

document.addEventListener("click", function(event) {

    const button = event.target.closest(
        ".add-to-cart, .add-cart"
    );

    if (!button) return;

    // Tìm thẻ sản phẩm
    const product = button.closest(
        ".panel-card, .slider-card"
    );

    if (!product) return;

    // Lấy tên sản phẩm
    const nameElement = product.querySelector(
        ".name, .panel-info h3"
    );

    if (!nameElement) return;

    const name = nameElement.textContent.trim();

    // Lấy giá sản phẩm
    const priceElement = product.querySelector(
        ".price, .panel-info span"
    );

    if (!priceElement) return;

    const price = Number(
        priceElement.textContent.replace(/[^\d]/g, "")
    );

    if (!price || price <= 0) {
        alert("Giá sản phẩm không hợp lệ!");
        return;
    }

    // Lấy hình ảnh
    const imageElement = product.querySelector("img");

    const image = imageElement ? imageElement.src : "";

    // Tạo ID
    const id = product.dataset.id || createId(name);

    // Kiểm tra sản phẩm đã tồn tại
    const existed = cart.find(item => item.id === id);

    if (existed) {

        // Tăng số lượng nếu sản phẩm đã có
        existed.quantity = (Number(existed.quantity) || 1) + 1;

    } else {

        // Thêm sản phẩm mới
        cart.push({
            id: id,
            name: name,
            price: price,
            image: image,
            quantity: 1
        });

    }

    // Lưu và cập nhật
    saveCart();
    updateCartCount();

    alert("Đã thêm " + name + " vào giỏ hàng!");

});


// ======================================
//       HIỂN THỊ SẢN PHẨM GIỎ HÀNG
// ======================================

function renderCart() {

    const cartItems = document.getElementById("cart-items");

    // Không phải trang giỏ hàng thì bỏ qua
    if (!cartItems) return;

    cartItems.innerHTML = "";

    let subtotal = 0;

    // Giỏ hàng trống
    if (cart.length === 0) {

        cartItems.innerHTML = `
            <div class="empty-cart">

                <i class="fa-solid fa-cart-shopping"></i>

                <h3>Giỏ hàng đang trống!</h3>

                <p>
                    Hãy chọn những món đồ uống yêu thích của bạn.
                </p>

                <a href="../coffee/product.html">
                    Mua sắm ngay
                </a>

            </div>
        `;

    }

    // Hiển thị từng sản phẩm
    cart.forEach(function(item) {

        let quantity = Number(item.quantity) || 1;

        let price = Number(item.price) || 0;

        let itemTotal = price * quantity;

        subtotal += itemTotal;

        cartItems.innerHTML += `
            <div class="cart-list" data-id="${escapeHTML(item.id)}">

                <div class="cart-image">
                    <img src="${escapeHTML(item.image)}"
                         alt="${escapeHTML(item.name)}">
                </div>

                <h3 class="name">
                    ${escapeHTML(item.name)}
                </h3>

                <p class="price">
                    ${formatPrice(price)}
                </p>

                <div class="quantity-control">

                    <button class="quantity-btn decrease"
                            data-id="${escapeHTML(item.id)}"
                            type="button">
                        -
                    </button>

                    <span class="quantity">
                        ${quantity}
                    </span>

                    <button class="quantity-btn increase"
                            data-id="${escapeHTML(item.id)}"
                            type="button">
                        +
                    </button>

                </div>

                <p class="item-total">
                    ${formatPrice(itemTotal)}
                </p>

                <p class="remove">

                    <button class="remove-item"
                            data-id="${escapeHTML(item.id)}"
                            type="button">

                        <i class="fa-solid fa-trash"></i>
                        Xóa

                    </button>

                </p>

            </div>
        `;

    });

    // Tổng tiền (không có phí vận chuyển)
    const total = subtotal;

    // Cập nhật hóa đơn
    const subtotalElement = document.getElementById("subtotal");

    const totalElement = document.getElementById("grand-total");

    if (subtotalElement) {
        subtotalElement.textContent = formatPrice(subtotal);
    }

    if (totalElement) {
        totalElement.textContent = formatPrice(total);
    }

    // Cập nhật số lượng
    updateCartCount();

}


// ======================================
//          TĂNG GIẢM SỐ LƯỢNG
// ======================================

document.addEventListener("click", function(event) {

    const increaseButton = event.target.closest(".increase");

    const decreaseButton = event.target.closest(".decrease");

    if (!increaseButton && !decreaseButton) return;

    const button = increaseButton || decreaseButton;

    const id = button.dataset.id;

    const item = cart.find(item => item.id === id);

    if (!item) return;

    if (increaseButton) {

        // Tăng số lượng
        item.quantity = (Number(item.quantity) || 1) + 1;

    }

    if (decreaseButton) {

        // Giảm số lượng, tối thiểu là 1
        if (item.quantity > 1) {
            item.quantity--;
        }

    }

    saveCart();

    renderCart();

});


// ======================================
//          XÓA SẢN PHẨM
// ======================================

document.addEventListener("click", function(event) {

    const button = event.target.closest(".remove-item");

    if (!button) return;

    const id = button.dataset.id;

    // Xóa sản phẩm
    cart = cart.filter(item => item.id !== id);

    // Lưu lại
    saveCart();

    // Hiển thị lại giỏ hàng
    renderCart();

});


// ======================================
//          KHỞI TẠO GIỎ HÀNG
// ======================================

document.addEventListener("DOMContentLoaded", function() {

    saveCart();

    updateCartCount();

    renderCart();

});
