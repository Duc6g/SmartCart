
document.addEventListener("DOMContentLoaded", function () {

    // Lấy các phần tử
    const loginForm = document.getElementById("loginForm");
    const registerForm = document.getElementById("registerForm");

    const showRegister = document.getElementById("showRegister");
    const showLogin = document.getElementById("showLogin");

    // Chuyển sang đăng ký
    showRegister.addEventListener("click", function (e) {
        e.preventDefault();

        loginForm.classList.add("hidden");
        registerForm.classList.remove("hidden");
    });

    // Chuyển sang đăng nhập
    showLogin.addEventListener("click", function (e) {
        e.preventDefault();

        registerForm.classList.add("hidden");
        loginForm.classList.remove("hidden");
    });

    // Xử lý đăng ký
    const registerFormElement = registerForm.querySelector("form");

    registerFormElement.addEventListener("submit", function (e) {
        e.preventDefault();

        const inputs = registerFormElement.querySelectorAll("input");

        const name = inputs[0].value.trim();
        const email = inputs[1].value.trim();
        const password = inputs[2].value;
        const confirmPassword = inputs[3].value;

        if (password.length < 6) {
            alert("Mật khẩu phải có ít nhất 6 ký tự!");
            return;
        }

        if (password !== confirmPassword) {
            alert("Mật khẩu xác nhận không khớp!");
            return;
        }

        // Kiểm tra tài khoản đã tồn tại
        let users = JSON.parse(localStorage.getItem("users")) || [];

        const existingUser = users.find(user => user.email === email);

        if (existingUser) {
            alert("Email này đã được đăng ký!");
            return;
        }

        // Lưu tài khoản
        users.push({
            name: name,
            email: email,
            password: password
        });

        localStorage.setItem("users", JSON.stringify(users));

        alert("Đăng ký thành công!");

        registerFormElement.reset();

        registerForm.classList.add("hidden");
        loginForm.classList.remove("hidden");
    });

    // Xử lý đăng nhập
    const loginFormElement = loginForm.querySelector("form");

    loginFormElement.addEventListener("submit", function (e) {
        e.preventDefault();

        const inputs = loginFormElement.querySelectorAll("input");

        const email = inputs[0].value.trim();
        const password = inputs[1].value;

        let users = JSON.parse(localStorage.getItem("users")) || [];

        const user = users.find(user =>
            user.email === email && user.password === password
        );

        if (user) {
            // Lưu thông tin người đang đăng nhập
            localStorage.setItem("currentUser", JSON.stringify({
                name: user.name,
                email: user.email
            }));

            alert("Đăng nhập thành công! Xin chào " + user.name);

            // Chuyển về trang chủ
            window.location.href = "../coffee/coffee.html";

        } else {
            alert("Email hoặc mật khẩu không chính xác!");
        }
    });

});
