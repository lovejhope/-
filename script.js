let cart = JSON.parse(localStorage.getItem("cart")) || [];

/* =====================
   ДОБАВИТЬ В КОРЗИНУ
===================== */
function addToCart(name, price, img) {
    cart.push({
        name,
        price,
        img
    });

    localStorage.setItem("cart", JSON.stringify(cart));

    updateCartCount();
    alert("Товар добавлен 🛒");
}

/* =====================
   ЗАГРУЗКА КОРЗИНЫ
===================== */
function loadCart() {
    let container = document.getElementById("cart-items");
    let totalBox = document.getElementById("total");

    if (!container) return;

    container.innerHTML = "";

    let total = 0;

    if (cart.length === 0) {
        container.innerHTML = "<p>Корзина пустая 🛒</p>";
        totalBox.innerText = "Итого: 0 ₸";
        return;
    }

    cart.forEach((item, index) => {

        total += item.price;

        container.innerHTML += `
            <div class="cart-item">

                <img src="${item.img}" class="cart-img">

                <div class="cart-info">
                    <h3>${item.name}</h3>
                    <p>${item.price} ₸</p>
                </div>

                <button onclick="removeItem(${index})">Удалить</button>

            </div>
        `;
    });

    totalBox.innerText = "Итого: " + total + " ₸";
}

/* =====================
   УДАЛЕНИЕ
===================== */
function removeItem(index) {
    cart.splice(index, 1);
    localStorage.setItem("cart", JSON.stringify(cart));
    loadCart();
    updateCartCount();
}

/* =====================
   СЧЁТЧИК
===================== */
function updateCartCount() {
    let counter = document.getElementById("cart-count");
    if (counter) counter.textContent = cart.length;
}

updateCartCount();

function openOrderForm() {
    document.getElementById("order-modal").style.display = "flex";
}

function closeOrderForm() {
    document.getElementById("order-modal").style.display = "none";
}

function submitOrder() {
    let name = document.getElementById("order-name").value;
    let phone = document.getElementById("order-phone").value;
    let address = document.getElementById("order-address").value;

    if (!name || !phone || !address) {
        alert("Заполните все поля!");
        return;
    }

    alert("Заказ оформлен! Спасибо за покупку 🛒");

    cart = [];
    localStorage.setItem("cart", JSON.stringify(cart));

    updateCartCount();
    loadCart();

    closeOrderForm();
}