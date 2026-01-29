let currentModalId = null;

// 1. Hiển thị sản phẩm
function render(list) {
    const container = document.getElementById('product-list');
    container.innerHTML = "";
    
    if(list.length === 0) {
        container.innerHTML = "<p style='grid-column: 1/-1; text-align:center;'>Không tìm thấy sản phẩm nào!</p>";
        return;
    }

    list.forEach(p => {
        container.innerHTML += `
            <div class="card">
                <img src="${p.img}" alt="${p.name}" onclick="openModal(${p.id})">
                <h3>${p.name}</h3>
                <span class="price">${p.price.toLocaleString()}đ</span>
                <button class="btn-add" onclick="addQuick(${p.id})">Thêm vào giỏ</button>
            </div>`;
    });
    updateCartCount();
}

// 2. Chức năng Tìm kiếm
function searchProduct() {
    const text = document.getElementById('searchInput').value.toLowerCase();
    const filtered = products.filter(p => p.name.toLowerCase().includes(text));
    render(filtered);
}

// 3. Chức năng Lọc danh mục
function filterProduct(category) {
    // Đổi màu nút active
    document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');

    if(category === 'all') {
        render(products);
    } else {
        const filtered = products.filter(p => p.group === category);
        render(filtered);
    }
}

// 4. Modal (Popup) Xem chi tiết
function openModal(id) {
    const p = products.find(x => x.id === id);
    if(p) {
        currentModalId = id;
        document.getElementById('m-img').src = p.img;
        document.getElementById('m-name').innerText = p.name;
        document.getElementById('m-price').innerText = p.price.toLocaleString() + "đ";
        document.getElementById('m-qty').value = 1;
        document.getElementById('productModal').style.display = "flex";
    }
}

function closeModal() {
    document.getElementById('productModal').style.display = "none";
}

// Đóng modal khi click ra ngoài
window.onclick = function(event) {
    if (event.target == document.getElementById('productModal')) {
        closeModal();
    }
}

// 5. Thêm vào giỏ hàng
function addCartLogic(id, qty) {
    const item = products.find(p => p.id === id);
    let cart = JSON.parse(localStorage.getItem('myStoreCart')) || [];
    
    let exist = cart.find(x => x.id === id);
    if (exist) {
        exist.qty += qty;
    } else {
        cart.push({ ...item, qty: qty });
    }
    localStorage.setItem('myStoreCart', JSON.stringify(cart));
    
    updateCartCount();
    showToast(`Đã thêm ${qty} ${item.name} vào giỏ!`);
}

function addQuick(id) {
    addCartLogic(id, 1);
}

function addToCartFromModal() {
    const qty = parseInt(document.getElementById('m-qty').value);
    if(currentModalId !== null) {
        addCartLogic(currentModalId, qty);
        closeModal();
    }
}

// 6. Tiện ích: Đếm số lượng icon giỏ hàng & Toast Message
function updateCartCount() {
    let cart = JSON.parse(localStorage.getItem('myStoreCart')) || [];
    let totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
    document.getElementById('cart-count').innerText = totalQty;
}

function showToast(message) {
    var x = document.getElementById("toast");
    x.innerText = message;
    x.className = "show";
    setTimeout(function(){ x.className = x.className.replace("show", ""); }, 3000);
}

// Khởi chạy khi vào trang
window.onload = function() {
    render(products);
};

// 1. Điều khiển ẩn hiện (Mặc định không tự hiện khi vào web)
function openLoginOverlay() { document.getElementById('login-overlay').style.display = "flex"; }
function closeLoginOverlay() { document.getElementById('login-overlay').style.display = "none"; }
function openRegisterOverlay() {
    document.getElementById('login-overlay').style.display = "none";
    document.getElementById('register-overlay').style.display = "flex";
}
function closeRegisterOverlay() { document.getElementById('register-overlay').style.display = "none"; }
function switchToLogin() {
    document.getElementById('register-overlay').style.display = "none";
    document.getElementById('login-overlay').style.display = "flex";
}

// 2. Xử lý Đăng ký và Đăng nhập
function handleRegisterSubmit() {
    const user = document.getElementById('reg-user').value.trim();
    const pass = document.getElementById('reg-pass').value.trim();
    const confirm = document.getElementById('reg-pass-confirm').value.trim();
    if (!user || !pass || pass !== confirm) { alert("Thông tin không hợp lệ!"); return; }
    localStorage.setItem('savedUser', user);
    localStorage.setItem('savedPass', pass);
    alert("Đăng ký thành công!");
    switchToLogin();
}

function checkLoginNow() {
    const user = document.getElementById('user-input').value;
    const pass = document.getElementById('pass-input').value;
    const sU = localStorage.getItem('savedUser'), sP = localStorage.getItem('savedPass');
    if ((user === "admin" && pass === "123") || (user === sU && pass === sP)) {
        localStorage.setItem('isLogged', 'true');
        localStorage.setItem('currentUser', user); // Sửa lỗi null
        location.reload(); 
    } else { alert("Sai thông tin!"); }
}

function updateHeaderAuth() {
    const isLogged = localStorage.getItem('isLogged') === 'true';
    const user = localStorage.getItem('currentUser');
    if (isLogged && user) {
        document.getElementById('auth-buttons').style.display = "none";
        document.getElementById('user-info').style.display = "flex";
        document.getElementById('user-display-name').innerText = "Chào, " + user;
    }
}
function logout() { localStorage.clear(); location.reload(); }
window.addEventListener('load', updateHeaderAuth);