function renderCartPro() {
    let cart = JSON.parse(localStorage.getItem('myStoreCart')) || [];
    const container = document.getElementById('cart-container');
    
    if (cart.length === 0) {
        container.innerHTML = `
            <div style="width:100%; text-align:center; padding:50px;">
                <img src="https://cdn-icons-png.flaticon.com/512/2038/2038854.png" width="100" style="opacity:0.5">
                <p>Giỏ hàng đang trống!</p>
                <button onclick="location.href='index.html'" class="btn-checkout" style="width:200px">QUAY LẠI MUA SẮM</button>
            </div>`;
        return;
    }

    let totalMoney = 0;
    let itemsHTML = '';

    cart.forEach((item, index) => {
        let subtotal = item.price * item.qty;
        totalMoney += subtotal;

        itemsHTML += `
        <div class="cart-item">
            <img src="${item.img}" class="item-img" alt="${item.name}">
            <div class="item-info">
                <h4>${item.name}</h4>
                <div class="price">${item.price.toLocaleString()}đ</div>
            </div>
            
            <div class="qty-control">
                <button class="qty-btn" onclick="updateQty(${index}, -1)">-</button>
                <div class="qty-val">${item.qty}</div>
                <button class="qty-btn" onclick="updateQty(${index}, 1)">+</button>
            </div>
            
            <div class="total-col">${subtotal.toLocaleString()}đ</div>
            
            <button class="del-btn" onclick="removeItem(${index})">×</button>
        </div>`;
    });

    container.innerHTML = `
        <div class="cart-items-col">
            ${itemsHTML}
            
            <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 20px;">
                <a href="index.html" style="text-decoration:none; color:#d81b60; font-weight:bold;">← Tiếp tục mua sắm</a>
                <button class="btn-clear-all" onclick="clearAllCart()">🗑 Xóa tất cả sản phẩm</button>
            </div>
        </div>

        <div class="summary-col">
            <h3>Đơn Hàng</h3>
            <div class="sum-row">
                <span>Tạm tính:</span>
                <span>${totalMoney.toLocaleString()}đ</span>
            </div>
            <div class="sum-row">
                <span>Phí vận chuyển:</span>
                <span style="color:green">Miễn phí</span>
            </div>
            <div class="sum-total">
                <span>TỔNG CỘNG:</span>
                <span style="color:#d81b60">${totalMoney.toLocaleString()}đ</span>
            </div>
            <button class="btn-checkout" onclick="checkout()">THANH TOÁN NGAY</button>
        </div>
    `;
}

// Hàm Xóa tất cả
function clearAllCart() {
    if (confirm("Bạn có chắc chắn muốn xóa toàn bộ sản phẩm trong giỏ hàng không?")) {
        localStorage.removeItem('myStoreCart');
        renderCartPro();
    }
}

function updateQty(index, change) {
    let cart = JSON.parse(localStorage.getItem('myStoreCart')) || [];
    cart[index].qty += change;
    if (cart[index].qty < 1) {
        if(confirm("Bạn muốn bỏ sản phẩm này?")) {
            cart.splice(index, 1);
        } else {
            cart[index].qty = 1;
        }
    }
    localStorage.setItem('myStoreCart', JSON.stringify(cart));
    renderCartPro();
}

function removeItem(index) {
    if(confirm("Xóa sản phẩm này khỏi giỏ?")) {
        let cart = JSON.parse(localStorage.getItem('myStoreCart')) || [];
        cart.splice(index, 1);
        localStorage.setItem('myStoreCart', JSON.stringify(cart));
        renderCartPro();
    }
}

function checkout() {
    alert("Cảm ơn bạn đã đặt hàng tại SHOP TRÁI CÂY SẠCH!");
    localStorage.removeItem('myStoreCart');
    window.location.href = "index.html";
}

window.onload = renderCartPro;