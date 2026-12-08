
// ======================================
//       CRAFT COFFEE CO. - CART JS
// ======================================

// Lấy dữ liệu giỏ hàng
let cart = JSON.parse(localStorage.getItem("cart")) || [];


// ======================================
//          HÀM HỖ TRỢ
// ======================================

// Định dạng tiền Việt Nam
function formatPrice(price) {
    return Number(price).toLocaleString("vi-VN") + "đ";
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

    const count = document.querySelector(".cart-count");

    if (count) {
        count.textContent = cart.length;
    }

    const cartCount = document.getElementById("cart-count");

    if (cartCount) {
        cartCount.textContent = cart.length + " sản phẩm";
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

    // Lấy hình ảnh sản phẩm
    const imageElement = product.querySelector("img");

    if (!imageElement) return;

    const image = imageElement.src;

    // Tạo ID sản phẩm
    const id = product.dataset.id || createId(name);

    // Kiểm tra sản phẩm đã có trong giỏ hàng
    const existed = cart.some(item => item.id === id);

    if (existed) {
        alert("Sản phẩm đã có trong giỏ hàng!");
        return;
    }

    // Thêm sản phẩm vào giỏ hàng
    cart.push({
        id: id,
        name: name,
        price: price,
        image: image
    });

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

    // Nếu không phải trang giỏ hàng thì bỏ qua
    if (!cartItems) return;

    cartItems.innerHTML = "";

    let subtotal = 0;

    // Nếu giỏ hàng trống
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

        subtotal += item.price;

        cartItems.innerHTML += `
            <div class="cart-list" data-id="${item.id}">

                <div class="cart-image">
                    <img src="${item.image}" alt="${item.name}">
                </div>

                <h3 class="name">
                    ${item.name}
                </h3>

                <p class="price">
                    ${formatPrice(item.price)}
                </p>

                <p class="remove">
                    <button class="remove-item" data-id="${item.id}">
                        <i class="fa-solid fa-trash"></i>
                        Xóa
                    </button>
                </p>

            </div>
        `;

    });

    // Phí vận chuyển
    const shipping = 0;

    // Tổng hóa đơn
    const total = subtotal + shipping;

    // Cập nhật hóa đơn
    const subtotalElement = document.getElementById("subtotal");
    const shippingElement = document.getElementById("shipping");
    const totalElement = document.getElementById("grand-total");

    if (subtotalElement) {
        subtotalElement.textContent = formatPrice(subtotal);
    }

    if (shippingElement) {
        shippingElement.textContent = formatPrice(shipping);
    }

    if (totalElement) {
        totalElement.textContent = formatPrice(total);
    }

    // Cập nhật số lượng
    updateCartCount();

}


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

    updateCartCount();

    renderCart();

});
