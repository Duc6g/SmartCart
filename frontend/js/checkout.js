
// ======================================
//       CRAFT COFFEE CO. - CHECKOUT JS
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

// ======================================
//       HIỂN THỊ SẢN PHẨM
// ======================================

function renderCheckout() {
    const productsContainer = document.getElementById("checkout-products");
    const subtotalElement = document.getElementById("subtotal");
    const serviceFeeElement = document.getElementById("service-fee");
    const totalElement = document.getElementById("total-price");

    if (!productsContainer) return;

    productsContainer.innerHTML = "";

    let subtotal = 0;

    if (cart.length === 0) {
        productsContainer.innerHTML = "<p>Giỏ hàng đang trống!</p>";
    } else {
        cart.forEach(item => {
            const price = Number(item.price) || 0;
            const quantity = Number(item.quantity) || 1;
            const itemTotal = price * quantity;

            subtotal += itemTotal;

            productsContainer.innerHTML += `
                <div class="checkout-product">
                    <div class="product-info">
                        <span>${item.name}</span>
                        <span>x${quantity}</span>
                    </div>
                    <span>${formatPrice(itemTotal)}</span>
                </div>
            `;
        });
    }

    // Không tính phí vận chuyển
    const serviceFee = 0;
    const total = subtotal + serviceFee;

    if (subtotalElement) {
        subtotalElement.textContent = formatPrice(subtotal);
    }

    if (serviceFeeElement) {
        serviceFeeElement.textContent = formatPrice(serviceFee);
    }

    if (totalElement) {
        totalElement.textContent = formatPrice(total);
    }
}

// ======================================
//       CHỌN HÌNH THỨC ĐẶT HÀNG
// ======================================

function updateOrderMethod() {
    const dineIn = document.getElementById("dine-in");
    const takeAway = document.getElementById("take-away");

    const tableSection = document.getElementById("table-section");
    const takeawaySection = document.getElementById("takeaway-section");

    if (!dineIn || !takeAway) return;

    if (dineIn.checked) {
        tableSection.style.display = "block";
        takeawaySection.style.display = "none";
    } else {
        tableSection.style.display = "none";
        takeawaySection.style.display = "block";
    }
}

// ======================================
//          XÁC NHẬN ĐẶT HÀNG
// ======================================

function confirmOrder() {
    if (cart.length === 0) {
        alert("Giỏ hàng đang trống!");
        return;
    }

    const dineIn = document.getElementById("dine-in");
    const takeAway = document.getElementById("take-away");

    let orderMethod = "";
    let customer = {};

    // Đặt tại quán
    if (dineIn.checked) {
        orderMethod = "Tại quán";

        const selectedTable = document.querySelector(
            'input[name="table-number"]:checked'
        );

        if (!selectedTable) {
            alert("Vui lòng chọn bàn!");
            return;
        }

        customer.table = selectedTable.value;
    }

    // Mang đi
    else if (takeAway.checked) {
        orderMethod = "Mang đi";

        const nameInput = document.getElementById("customer-name");
        const phoneInput = document.getElementById("customer-phone");
        const noteInput = document.getElementById("order-note");

        const customerName = nameInput.value.trim();
        const customerPhone = phoneInput.value.trim();
        const orderNote = noteInput.value.trim();

        if (customerName === "") {
            alert("Vui lòng nhập họ tên!");
            nameInput.focus();
            return;
        }

        if (customerPhone === "") {
            alert("Vui lòng nhập số điện thoại!");
            phoneInput.focus();
            return;
        }

        customer.name = customerName;
        customer.phone = customerPhone;
        customer.note = orderNote;
    }

    // Tính tổng tiền
    const subtotal = cart.reduce((sum, item) => {
        return sum + (Number(item.price) || 0) *
            (Number(item.quantity) || 1);
    }, 0);

    // Tạo đơn hàng
    const order = {
        id: Date.now(),
        method: orderMethod,
        customer: customer,
        products: cart,
        total: subtotal,
        date: new Date().toLocaleString("vi-VN")
    };

    // Lưu đơn hàng
    let orders = JSON.parse(localStorage.getItem("orders")) || [];
    orders.push(order);
    localStorage.setItem("orders", JSON.stringify(orders));

    // Xóa giỏ hàng sau khi đặt hàng
    localStorage.removeItem("cart");

    alert(
        "Đặt hàng thành công!\n" +
        "Hình thức: " + orderMethod + "\n" +
        "Tổng tiền: " + formatPrice(subtotal)
    );

    // Quay về trang chủ
    window.location.href = "../coffee/coffee.html";
}

// ======================================
//          KHỞI TẠO TRANG
// ======================================

document.addEventListener("DOMContentLoaded", function () {
    renderCheckout();

    const dineIn = document.getElementById("dine-in");
    const takeAway = document.getElementById("take-away");
    const confirmButton = document.getElementById("confirm-order");

    if (dineIn) {
        dineIn.addEventListener("change", updateOrderMethod);
    }

    if (takeAway) {
        takeAway.addEventListener("change", updateOrderMethod);
    }

    if (confirmButton) {
        confirmButton.addEventListener("click", confirmOrder);
    }

    updateOrderMethod();
});
