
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

    // Phí phục vụ (để 0 nếu không tính phí)
    const SERVICE_FEE = 0;

    // ======================================
    //          ĐỊNH DẠNG TIỀN
    // ======================================

    function formatMoney(amount) {
        return Number(amount).toLocaleString("vi-VN") + "đ";
    }

    // ======================================
    //          CẬP NHẬT SỐ LƯỢNG GIỎ HÀNG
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

            subtotalElement.textContent = "0đ";
            serviceFeeElement.textContent = "0đ";
            totalPriceElement.textContent = "0đ";

            confirmButton.disabled = true;
            updateCartCount();
            return;
        }

        confirmButton.disabled = false;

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
                        <p>
                            ${formatMoney(price)} x ${quantity}
                        </p>
                    </div>

                    <strong>${formatMoney(itemTotal)}</strong>
                </div>
            `;

        }).join("");

        const total = subtotal + SERVICE_FEE;

        subtotalElement.textContent = formatMoney(subtotal);
        serviceFeeElement.textContent = formatMoney(SERVICE_FEE);
        totalPriceElement.textContent = formatMoney(total);

        updateCartCount();
    }

    // ======================================
    //          CHỌN HÌNH THỨC ĐẶT HÀNG
    // ======================================

    function updateOrderMethod() {

        if (dineIn.checked) {

            tableSection.style.display = "block";
            takeawaySection.style.display = "none";

        } else if (takeAway.checked) {

            tableSection.style.display = "none";
            takeawaySection.style.display = "block";

        }
    }

    dineIn.addEventListener("change", updateOrderMethod);
    takeAway.addEventListener("change", updateOrderMethod);

    // ======================================
    //          KIỂM TRA THÔNG TIN
    // ======================================

    function validateOrder() {

        if (cart.length === 0) {
            alert("Giỏ hàng đang trống!");
            return false;
        }

        if (takeAway.checked) {

            const customerName = document.getElementById("customer-name").value.trim();
            const customerPhone = document.getElementById("customer-phone").value.trim();

            if (!customerName) {
                alert("Vui lòng nhập họ và tên!");
                document.getElementById("customer-name").focus();
                return false;
            }

            if (!customerPhone) {
                alert("Vui lòng nhập số điện thoại!");
                document.getElementById("customer-phone").focus();
                return false;
            }

            const phoneRegex = /^(0|\+84)[0-9]{9}$/;

            if (!phoneRegex.test(customerPhone)) {
                alert("Số điện thoại không hợp lệ!");
                document.getElementById("customer-phone").focus();
                return false;
            }
        }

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

        const subtotal = cart.reduce((total, item) => {
            return total + Number(item.price) * Number(item.quantity || 1);
        }, 0);

        const total = subtotal + SERVICE_FEE;

        const orderMethod = dineIn.checked ? "Uống tại quán" : "Mang đi";

        const selectedTable = document.querySelector(
            'input[name="table-number"]:checked'
        );

        const customerName = document.getElementById("customer-name").value.trim();
        const customerPhone = document.getElementById("customer-phone").value.trim();
        const orderNote = document.getElementById("order-note").value.trim();

        // Tạo mã đơn hàng
        const orderId = "CC" + Date.now();

        // Tạo dữ liệu đơn hàng
        const order = {
            id: orderId,

            date: new Date().toLocaleString("vi-VN"),

            method: orderMethod,

            table: dineIn.checked ? selectedTable.value : null,

            customer: {
                name: takeAway.checked ? customerName : "",
                phone: takeAway.checked ? customerPhone : ""
            },

            note: takeAway.checked ? orderNote : "",

            products: cart.map(item => ({
                id: item.id,
                name: item.name,
                price: Number(item.price),
                quantity: Number(item.quantity || 1),
                total: Number(item.price) * Number(item.quantity || 1)
            })),

            subtotal: subtotal,
            serviceFee: SERVICE_FEE,
            total: total,

            status: "Chờ xác nhận"
        };

        // Lưu đơn hàng
        let orders = JSON.parse(localStorage.getItem("orders")) || [];

        orders.push(order);

        localStorage.setItem("orders", JSON.stringify(orders));

        // Xóa giỏ hàng
        localStorage.removeItem("cart");

        alert(
            "Đặt hàng thành công!\n" +
            "Mã đơn hàng: " + orderId + "\n" +
            "Tổng thanh toán: " + formatMoney(total)
        );

        // Cập nhật số lượng giỏ hàng
        cart = [];

        updateCartCount();

        // Chuyển về trang sản phẩm
        window.location.href = "product.html";
    }

    // ======================================
    //          SỰ KIỆN XÁC NHẬN
    // ======================================

    confirmButton.addEventListener("click", confirmOrder);

    // ======================================
    //          KHỞI TẠO
    // ======================================

    updateOrderMethod();
    renderCheckout();

});
