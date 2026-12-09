
// ==========================================
//       CRAFT COFFEE CO. - CHECKOUT JS
// ==========================================

document.addEventListener("DOMContentLoaded", function () {

    // ======================================
    //          LẤY GIỎ HÀNG
    // ======================================

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    const checkoutProducts = document.getElementById("checkout-products");
    const subtotalElement = document.getElementById("subtotal");
    const serviceFeeElement = document.getElementById("service-fee");
    const totalPriceElement = document.getElementById("total-price");

    const cartCountElements = document.querySelectorAll(".cart-count");

    const dineIn = document.getElementById("dine-in");
    const takeAway = document.getElementById("take-away");

    const tableSection = document.getElementById("table-section");
    const takeawaySection = document.getElementById("takeaway-section");

    const confirmButton = document.getElementById("confirm-order");

    // Phí phục vụ
    const SERVICE_FEE = 0;

    // ======================================
    //          ĐỊNH DẠNG TIỀN
    // ======================================

    function formatMoney(amount) {
        return Number(amount || 0).toLocaleString("vi-VN") + "đ";
    }

    // ======================================
    //          CẬP NHẬT GIỎ HÀNG
    // ======================================

    function updateCartCount() {

        const totalQuantity = cart.reduce((total, item) => {
            return total + Number(item.quantity || 0);
        }, 0);

        cartCountElements.forEach(element => {
            element.textContent = totalQuantity;
        });
    }

    // ======================================
    //          HIỂN THỊ SẢN PHẨM
    // ======================================

    function renderCheckout() {

        if (!checkoutProducts) return;

        if (cart.length === 0) {

            checkoutProducts.innerHTML = `
                <div class="empty-checkout">
                    <i class="fa-solid fa-cart-shopping"></i>
                    <p>Giỏ hàng của bạn đang trống!</p>
                    <a href="product.html">Tiếp tục mua hàng</a>
                </div>
            `;

            if (subtotalElement) subtotalElement.textContent = "0đ";
            if (serviceFeeElement) serviceFeeElement.textContent = "0đ";
            if (totalPriceElement) totalPriceElement.textContent = "0đ";

            if (confirmButton) confirmButton.disabled = true;

            updateCartCount();
            return;
        }

        if (confirmButton) confirmButton.disabled = false;

        let subtotal = 0;

        checkoutProducts.innerHTML = cart.map(item => {

            const price = Number(item.price) || 0;
            const quantity = Number(item.quantity) || 1;
            const itemTotal = price * quantity;

            subtotal += itemTotal;

            return `
                <div class="checkout-product">
                    <div class="checkout-product-info">
                        <h3>${item.name}</h3>
                        <p>${formatMoney(price)} x ${quantity}</p>
                    </div>

                    <strong>${formatMoney(itemTotal)}</strong>
                </div>
            `;

        }).join("");

        const total = subtotal + SERVICE_FEE;

        if (subtotalElement) {
            subtotalElement.textContent = formatMoney(subtotal);
        }

        if (serviceFeeElement) {
            serviceFeeElement.textContent = formatMoney(SERVICE_FEE);
        }

        if (totalPriceElement) {
            totalPriceElement.textContent = formatMoney(total);
        }

        updateCartCount();
    }

    // ======================================
    //          CHỌN HÌNH THỨC ĐẶT HÀNG
    // ======================================

    function updateOrderMethod() {

        if (!dineIn || !takeAway) return;

        if (dineIn.checked) {

            if (tableSection) tableSection.style.display = "block";
            if (takeawaySection) takeawaySection.style.display = "none";

        } else if (takeAway.checked) {

            if (tableSection) tableSection.style.display = "none";
            if (takeawaySection) takeawaySection.style.display = "block";
        }
    }

    if (dineIn) {
        dineIn.addEventListener("change", updateOrderMethod);
    }

    if (takeAway) {
        takeAway.addEventListener("change", updateOrderMethod);
    }

    // ======================================
    //          KIỂM TRA THÔNG TIN
    // ======================================

    function validateOrder() {

        if (cart.length === 0) {
            alert("Giỏ hàng đang trống!");
            return false;
        }

        if (!dineIn || !takeAway || (!dineIn.checked && !takeAway.checked)) {
            alert("Vui lòng chọn hình thức đặt hàng!");
            return false;
        }

        // Kiểm tra mang đi
        if (takeAway.checked) {

            const customerName = document.getElementById("customer-name");
            const customerPhone = document.getElementById("customer-phone");

            if (!customerName || !customerName.value.trim()) {
                alert("Vui lòng nhập họ và tên!");
                if (customerName) customerName.focus();
                return false;
            }

            if (!customerPhone || !customerPhone.value.trim()) {
                alert("Vui lòng nhập số điện thoại!");
                if (customerPhone) customerPhone.focus();
                return false;
            }

            const phone = customerPhone.value.trim();
            const phoneRegex = /^(0|\+84)[0-9]{9}$/;

            if (!phoneRegex.test(phone)) {
                alert("Số điện thoại không hợp lệ!");
                customerPhone.focus();
                return false;
            }
        }

        // Kiểm tra chọn bàn
        if (dineIn.checked) {

            const selectedTable = document.querySelector(
                'input[name="table-number"]:checked'
            );

            if (!selectedTable) {
                alert("Vui lòng chọn bàn!");
                return false;
            }
        }

        return true;
    }

    // ======================================
    //          XÁC NHẬN ĐƠN HÀNG
    // ======================================

    function confirmOrder() {

        if (!validateOrder()) return;

        // Tính tiền
        const subtotal = cart.reduce((total, item) => {

            return total +
                Number(item.price || 0) *
                Number(item.quantity || 1);

        }, 0);

        const total = subtotal + SERVICE_FEE;

        // Hình thức đặt hàng
        const orderMethod = dineIn.checked
            ? "Uống tại quán"
            : "Mang đi";

        // Lấy số bàn
        const selectedTable = document.querySelector(
            'input[name="table-number"]:checked'
        );

        // Lấy thông tin khách hàng
        const customerName = document.getElementById("customer-name");
        const customerPhone = document.getElementById("customer-phone");
        const orderNote = document.getElementById("order-note");

        // Tạo mã đơn hàng
        const orderId = "CC" + Date.now();

        // ==================================
        //       TẠO DỮ LIỆU ĐƠN HÀNG
        // ==================================

        const order = {

            id: orderId,

            date: new Date().toLocaleString("vi-VN"),

            method: orderMethod,

            table: dineIn.checked
                ? selectedTable.value
                : null,

            customer: {

                name: takeAway.checked
                    ? customerName.value.trim()
                    : "Khách tại quán",

                phone: takeAway.checked
                    ? customerPhone.value.trim()
                    : ""

            },

            note: takeAway.checked && orderNote
                ? orderNote.value.trim()
                : "",

            products: cart.map(item => ({

                id: item.id,
                name: item.name,
                price: Number(item.price),
                quantity: Number(item.quantity || 1),

                total:
                    Number(item.price) *
                    Number(item.quantity || 1)

            })),

            subtotal: subtotal,

            serviceFee: SERVICE_FEE,

            total: total,

            payment: "Thanh toán tại quầy",

            status: "Chờ xác nhận"

        };

        // ==================================
        //       LƯU ĐƠN HÀNG
        // ==================================

        try {

            let orders = JSON.parse(
                localStorage.getItem("orders")
            ) || [];

            // Lưu lịch sử đơn hàng
            orders.push(order);

            localStorage.setItem(
                "orders",
                JSON.stringify(orders)
            );

            // Lưu đơn hàng vừa đặt
            localStorage.setItem(
                "lastOrder",
                JSON.stringify(order)
            );

        } catch (error) {

            alert("Không thể lưu đơn hàng. Vui lòng thử lại!");
            console.error("Lỗi lưu đơn hàng:", error);

            return;
        }

        // ==================================
        //       XÓA GIỎ HÀNG
        // ==================================

        localStorage.removeItem("cart");

        cart = [];

        updateCartCount();

        // ==================================
        //       THÔNG BÁO VÀ CHUYỂN TRANG
        // ==================================

        alert(
            "Đặt hàng thành công!\n\n" +
            "Mã đơn hàng: " + orderId + "\n" +
            "Hình thức: " + orderMethod + "\n" +
            "Tổng thanh toán: " + formatMoney(total)
        );

        window.location.href = "success.html";
    }

    // ======================================
    //          SỰ KIỆN XÁC NHẬN
    // ======================================

    if (confirmButton) {
        confirmButton.addEventListener("click", confirmOrder);
    }

    // ======================================
    //          KHỞI TẠO
    // ======================================

    updateOrderMethod();
    renderCheckout();

});
