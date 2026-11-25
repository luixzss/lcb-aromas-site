const products = [
    { id: 1, name: "Kit Aromatizador com Flor", price: 90, img: "produto-01.jpg", cat: "kits", desc: "Aromatizador decorativo com flores, varetas e apresentação especial." },
    { id: 2, name: "Kit Cuidado Pessoal", price: 60, img: "produto-02.jpg", cat: "casa", desc: "Com bandeja, aromatizador de ambiente, geleia corporal e bucha." },
    { id: 3, name: "Kit com 3 peças", price: 100, img: "produto-03.jpg", cat: "kits", desc: "Uma combinação delicada para perfumar e cuidar. 1 aromatizador, 1 árvore 3D e 1 bandeja." },
    
    { id: 5, name: "Kit Vela & Aromatizador", price: 110, img: "produto-05.jpg", cat: "kits", desc: "Vela aromática e aromatizador em uma composição elegante." },
    { id: 6, name: "Kit Aromático", price: 85, img: "produto-06.jpg", cat: "kits", desc: "Kit perfumado para deixar o ambiente ainda mais acolhedor." },
    { id: 7, name: "Kit rechout+ Wax mellts", price: 50, img: "produto-07.jpg", cat: "kits", desc: "Rechout com Wax Melts." },
    { id: 8, name: "Kit Aromatizador com Spray", price: 90, img: "produto-08.jpg", cat: "kits", desc: "Aromatizador e spray de ambiente com apresentação decorativa." },
    { id: 9, name: "Kit com 3 Produtos", price: 85, img: "produto-09.jpg", cat: "casa", desc: "Água perfumada, sais de banho e detalhe decorativo." },
    { id: 10, name: "Kit Rechout", price: 70, img: "produto-10.jpg", cat: "casa", desc: "Rechout com Wax Melts e spray aromático." },
    
    
    { id: 13, name: "Aromatizador 130 ml", price: 80, img: "produto-13.jpg", cat: "aromatizadores", desc: "Aromatizador completo de 130 ml com apresentação especial." },
    { id: 14, name: "Kit Premium Completo", price: 120, img: "produto-14.jpg", cat: "kits", desc: "Conjunto completo em vidro decorativo com bandeja e varetas." }
];

// Coloque aqui o WhatsApp da LCB no formato 55 + DDD + número.
// Exemplo: const WHATSAPP_NUMBER = "5561999999999";
const WHATSAPP_NUMBER = "";

const grid = document.querySelector("#productGrid");
const filters = document.querySelector("#filters");
const cartEl = document.querySelector("#cart");
const overlay = document.querySelector("#overlay");
const cartItems = document.querySelector("#cartItems");
const cartCount = document.querySelector("#cartCount");
const cartTotal = document.querySelector("#cartTotal");

const STORAGE_KEY = "lcb-aromas-cart";
let cart = loadCart();

const money = (value) =>
    value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

function loadCart() {
    try {
        return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    } catch {
        return [];
    }
}

function saveCart() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
}

function render(filter = "todos") {
    const list =
        filter === "todos" ? products : products.filter((p) => p.cat === filter);

    grid.innerHTML = list
        .map(
            (p) => `
        <article class="product-card">
          <div class="product-image">
            <img src="assets/images/${p.img}" alt="${p.name}" loading="lazy">
          </div>
          <div class="product-info">
            <span class="product-category">${p.cat}</span>
            <h3>${p.name}</h3>
            <p>${p.desc}</p>
            <div class="product-bottom">
              <strong class="price">${money(p.price)}</strong>
              <button class="add-btn" data-id="${p.id}">Adicionar</button>
            </div>
          </div>
        </article>
      `
        )
        .join("");
}

const christmasGrid = document.querySelector("#christmasGrid");
const christmasProductIds = [1, 5, 3, 14];

function renderChristmasProducts() {
    if (!christmasGrid) return;
    const selected = christmasProductIds
        .map((id) => products.find((product) => product.id === id))
        .filter(Boolean);

    christmasGrid.innerHTML = selected.map((product) => `
        <article class="christmas-card">
          <div class="christmas-card-image">
            <img src="assets/images/${product.img}" alt="${product.name}" loading="lazy">
          </div>
          <div class="christmas-card-info">
            <span class="christmas-card-tag">Sugestão para presentear</span>
            <h3>${product.name}</h3>
            <div class="christmas-card-bottom">
              <strong>${money(product.price)}</strong>
              <button class="christmas-add" type="button" data-christmas-id="${product.id}">Adicionar à sacola</button>
            </div>
          </div>
        </article>
    `).join("");
}

if (christmasGrid) {
    christmasGrid.addEventListener("click", (event) => {
        const button = event.target.closest("[data-christmas-id]");
        if (button) add(Number(button.dataset.christmasId));
    });
}

function add(id) {
    const product = products.find((p) => p.id === id);
    const found = cart.find((p) => p.id === id);

    if (found) {
        found.qty++;
    } else {
        cart.push({ ...product, qty: 1 });
    }

    updateCart();
    openCart();
}

function changeQuantity(id, amount) {
    const item = cart.find((p) => p.id === id);
    if (!item) return;

    item.qty += amount;

    if (item.qty <= 0) {
        cart = cart.filter((p) => p.id !== id);
    }

    updateCart();
}

function removeItem(id) {
    cart = cart.filter((p) => p.id !== id);
    updateCart();
}

function updateCart() {
    saveCart();

    cartCount.textContent = cart.reduce((total, item) => total + item.qty, 0);
    cartTotal.textContent = money(
        cart.reduce((total, item) => total + item.price * item.qty, 0)
    );

    cartItems.innerHTML = cart.length
        ? cart
            .map(
                (p) => `
            <div class="cart-item">
              <img src="assets/images/${p.img}" alt="${p.name}">
              <div>
                <strong>${p.name}</strong>
                <small>${money(p.price)} cada</small>
                <div class="quantity-controls" style="display:flex;align-items:center;gap:10px;margin-top:8px;">
                  <button type="button" data-minus="${p.id}" aria-label="Diminuir quantidade">−</button>
                  <span>${p.qty}</span>
                  <button type="button" data-plus="${p.id}" aria-label="Aumentar quantidade">+</button>
                </div>
              </div>
              <button class="remove" data-remove="${p.id}" aria-label="Remover ${p.name}">×</button>
            </div>
          `
            )
            .join("")
        : '<p class="empty">Sua sacola está vazia.<br>Escolha seus aromas favoritos ♡</p>';
}

function openCart() {
    cartEl.classList.add("open");
    overlay.classList.add("show");
    cartEl.setAttribute("aria-hidden", "false");
}

function closeCart() {
    cartEl.classList.remove("open");
    overlay.classList.remove("show");
    cartEl.setAttribute("aria-hidden", "true");
}

grid.addEventListener("click", (event) => {
    if (event.target.dataset.id) {
        add(Number(event.target.dataset.id));
    }
});

filters.addEventListener("click", (event) => {
    if (!event.target.dataset.filter) return;

    filters.querySelectorAll("button").forEach((button) => {
        button.classList.remove("active");
    });

    event.target.classList.add("active");
    render(event.target.dataset.filter);
});

cartItems.addEventListener("click", (event) => {
    if (event.target.dataset.plus) {
        changeQuantity(Number(event.target.dataset.plus), 1);
    }

    if (event.target.dataset.minus) {
        changeQuantity(Number(event.target.dataset.minus), -1);
    }

    if (event.target.dataset.remove) {
        removeItem(Number(event.target.dataset.remove));
    }
});

document.querySelector(".cart-btn").onclick = openCart;
document.querySelector("#openCartBottom").onclick = openCart;
document.querySelector("#closeCart").onclick = closeCart;
overlay.onclick = closeCart;

document.querySelector(".menu-btn").onclick = () => {
    document.querySelector(".header").classList.toggle("menu-open");
};

document.querySelector("#whatsappBtn").onclick = () => {
    if (!cart.length) return;

    const lines = cart.map(
        (p) => `• ${p.qty}x ${p.name} — ${money(p.price * p.qty)}`
    );

    const total = money(
        cart.reduce((sum, item) => sum + item.price * item.qty, 0)
    );

    const message = encodeURIComponent(
        `Olá! Gostaria de fazer este pedido na LCB Aromas:\n\n${lines.join(
            "\n"
        )}\n\nTotal: ${total}\n\nGostaria de confirmar a disponibilidade, as fragrâncias, a forma de pagamento e a entrega.`
    );

    const destination = WHATSAPP_NUMBER
        ? `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`
        : `https://wa.me/5561992864508?text=${message}`;

    window.open(destination, "_blank");
};

render();
renderChristmasProducts();
updateCart();
