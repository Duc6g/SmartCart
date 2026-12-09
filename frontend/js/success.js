
// ==========================================
//       CRAFT COFFEE CO. - SUCCESS JS
// ==========================================

document.addEventListener("DOMContentLoaded", function () {

    // ======================================
    //       1. LẤY ĐƠN HÀNG VỪA ĐẶT
    // ======================================

    let order;

    try {
        order = JSON.parse(
            localStorage.getItem("lastOrder")
        );
    } catch (error) {
        console.error("Lỗi đọc đơn hàng:", error);
    }

    if (!order) {

        alert("Không tìm thấy thông tin đơn hàng!");

        window.location.href = "/frontend/index.html";
        return;
    }


    // ======================================
    //       2. HÀM HỖ TRỢ
    // ======================================

    function formatMoney(amount) {
        return Number(amount || 0).toLocaleString("vi-VN") + "đ";
    }

    function setText(id, value) {

        const element = document.getElementById(id);

        if (element) {
            element.textContent = value ?? "";
        }
    }


    // ======================================
    //       3. THÔNG TIN ĐƠN HÀNG
    // ======================================

    setText("order-id", order.id);

    setText("order-date", order.date);

    setText("order-status", order.status || "Chờ xác nhận");

    setText("order-type", order.method);


    // ======================================
    //       4. THÔNG TIN KHÁCH HÀNG
    // ======================================

    const customer = order.customer || {};

    setText(
        "customer-name",
        customer.name || "Khách tại quán"
    );

    setText(
        "customer-phone",
        customer.phone || "Không cung cấp"
    );


    // ======================================
    //       5. HÌNH THỨC NHẬN HÀNG
    // ======================================

    let deliveryMethod = "";

    if (order.method === "Uống tại quán") {

        deliveryMethod = order.table
            ? "Dùng tại bàn - Bàn " + order.table
            : "Dùng tại quán";

    } else if (order.method === "Mang đi") {

        deliveryMethod = "Mang đi";

    } else {

        deliveryMethod = order.method || "Chưa xác định";
    }

    setText("delivery-method", deliveryMethod);


    // ======================================
    //       6. ĐỊA CHỈ NHẬN HÀNG
    // ======================================

    const addressRow = document
        .getElementById("customer-address")
        ?.closest(".info-item");

    if (addressRow) {
        addressRow.style.display = "none";
    }


    // ======================================
    //       7. PHƯƠNG THỨC THANH TOÁN
    // ======================================

    setText(
        "payment-method",
        order.payment || "Thanh toán tại quầy"
    );


    // ======================================
    //       8. GHI CHÚ
    // ======================================

    setText(
        "customer-note",
        order.note || "Không có"
    );


    // ======================================
    //       9. HIỂN THỊ DANH SÁCH SẢN PHẨM
    // ======================================

    const productContainer = document.getElementById(
        "order-products"
    );

    if (productContainer) {

        productContainer.innerHTML = "";

        const products = order.products || [];

        if (products.length === 0) {

            productContainer.textContent =
                "Không có sản phẩm trong đơn hàng.";

        } else {

            products.forEach(function (item) {

                const productItem = document.createElement("div");
                productItem.className = "product-item";

                // Thông tin sản phẩm
                const productInfo = document.createElement("div");

                const productName = document.createElement("div");
                productName.className = "product-name";
                productName.textContent = item.name;

                const productQuantity = document.createElement("div");
                productQuantity.className = "product-quantity";
                productQuantity.textContent =
                    "Số lượng: " + item.quantity;

                productInfo.appendChild(productName);
                productInfo.appendChild(productQuantity);

                // Thành tiền
                const productPrice = document.createElement("strong");
                productPrice.className = "product-price";

                productPrice.textContent = formatMoney(
                    item.total !== undefined
                        ? item.total
                        : Number(item.price) * Number(item.quantity)
                );

                productItem.appendChild(productInfo);
                productItem.appendChild(productPrice);

                productContainer.appendChild(productItem);

            });
        }
    }


    // ======================================
    //       10. TỔNG THANH TOÁN
    // ======================================

    setText(
        "order-total",
        formatMoney(order.total)
    );


    // ======================================
    //       11. THÔNG BÁO ĐẶT HÀNG
    // ======================================

    const orderMessage = document.getElementById(
        "order-message"
    );

    if (orderMessage) {

        if (order.method === "Uống tại quán") {

            orderMessage.textContent =
                "Đơn hàng của bạn đã được ghi nhận. " +
                "Craft Coffee Co. sẽ chuẩn bị và phục vụ " +
                "tại bàn " + order.table + ".";

        } else if (order.method === "Mang đi") {

            orderMessage.textContent =
                "Đơn hàng mang đi của bạn đã được ghi nhận. " +
                "Vui lòng đến quán nhận đồ theo thông tin đã đặt.";

        }
    }

});
