const BOT_TOKEN = "6591925833:AAEcbX2K9uRIioUV5YA301Uguavb3saCHj4";
const CHAT_ID = "503144346";

const products = [
    { name: "Chaser Black: Bali Triple Shot", cat: "30ml", price: 240, spec: "30 ml | 50 mg", img: "https://s1.imgbb.ws/file/storage-sv1/Kjjfg.png", desc: "Преміальний мікс екзотичних фруктів з освіжаючим ефектом." },
    { name: "Chaser Black: Blackcurrant Peach Apple", cat: "30ml", price: 240, spec: "30 ml | 50 mg", img: "https://s2.imgbb.ws/file/storage-sv2/KjFXV.png", desc: "Насичена смородина, солодкий персик та соковите яблуко." },
    { name: "Chaser Black: Triple Sour Apple", cat: "30ml", price: 240, spec: "30 ml | 50 mg", img: "https://s1.imgbb.ws/file/storage-sv1/KjFYo.png", desc: "Екстремально кисле зелене яблуко для любителів свіжості." },
    { name: "Chaser Black: Flirt Orange and Guava", cat: "30ml", price: 240, spec: "30 ml | 50 mg", img: "https://s1.imgbb.ws/file/storage-sv1/Kjm1v.png", desc: "Тропічний коктейль з апельсина та гуави." },
    { name: "Chaser Black: Strawberry Blueberry", cat: "30ml", price: 240, spec: "30 ml | 50 mg", img: "https://s1.imgbb.ws/file/storage-sv1/Kjigq.png", desc: "Поєднання лісової суниці та стиглої чорниці." },
    { name: "Chaser Black: Forest Mix", cat: "30ml", price: 240, spec: "30 ml | 50 mg", img: "https://s2.imgbb.ws/file/storage-sv2/KjqHk.png", desc: "Глибокий аромат диких лісових ягід." },
    { name: "Chaser Black: Energy Grape", cat: "30ml", price: 240, spec: "30 ml | 50 mg", img: "https://s2.imgbb.ws/file/storage-sv2/KjZnL.png", desc: "Енергетичний напій зі смаком винограду." },
    { name: "Chaser Black: Triple Raspberry", cat: "30ml", price: 240, spec: "30 ml | 50 mg", img: "https://s1.imgbb.ws/file/storage-sv1/KjlSC.png", desc: "Три види малини для максимальної насолоди." },
    { name: "Chaser Black: Triple Berry", cat: "30ml", price: 240, spec: "30 ml | 50 mg", img: "https://s2.imgbb.ws/file/storage-sv2/KjsIz.png", desc: "Потрійний ягідний вибух." },
    { name: "Chaser Black: Energy Raspberry", cat: "30ml", price: 240, spec: "30 ml | 50 mg", img: "https://s1.imgbb.ws/file/storage-sv1/Kjlxh.png", desc: "Енергетик зі смаком стиглої малини." },
    { name: "Chaser Black: Wild Strawberry Kiwi", cat: "30ml", price: 240, spec: "30 ml | 50 mg", img: "https://s2.imgbb.ws/file/storage-sv2/KjlWR.png", desc: "Дика суниця з кислуватим ківі." },
    { name: "Chaser Black: Pink Lemonade", cat: "30ml", price: 240, spec: "30 ml | 50 mg", img: "https://s1.imgbb.ws/file/storage-sv1/KjsUA.png", desc: "Класичний освіжаючий рожевий лимонад." },
    { name: "Chaser Black: Lemon Mint", cat: "30ml", price: 240, spec: "30 ml | 50 mg", img: "https://s1.imgbb.ws/file/storage-sv1/KjRdp.png", desc: "Лимон з прохолодною м'ятою." },
    { name: "Chaser Black: Blackberry Sour Raspberry", cat: "30ml", price: 240, spec: "30 ml | 50 mg", img: "https://s2.imgbb.ws/file/storage-sv2/KjRDj.png", desc: "Ожина та кисла малина." },
    { name: "Chaser Black: Watermelon Lemon", cat: "30ml", price: 240, spec: "30 ml | 50 mg", img: "https://s1.imgbb.ws/file/storage-sv1/KjRaT.png", desc: "Кавун з лимонною ноткою." },
    { name: "Chaser Black: Bubblegum", cat: "30ml", price: 240, spec: "30 ml | 50 mg", img: "https://s2.imgbb.ws/file/storage-sv2/KjRcU.png", desc: "Смак рожевої жуйки." },
    { name: "Chaser Black: Bali", cat: "30ml", price: 240, spec: "30 ml | 50 mg", img: "https://s1.imgbb.ws/file/storage-sv1/KjWBa.png", desc: "Манго, маракуйя та апельсин." },
    { name: "Chaser Black: Grape Blackberry", cat: "30ml", price: 240, spec: "30 ml | 50 mg", img: "https://s2.imgbb.ws/file/storage-sv2/KjWTe.png", desc: "Темний виноград та лісова ожина." },
    { name: "Chaser Black: Cola Pomelo", cat: "30ml", price: 240, spec: "30 ml | 50 mg", img: "https://s1.imgbb.ws/file/storage-sv1/KjWs0.png", desc: "Кола з незвичайним цитрусовим помело." },
    { name: "Chaser Black: Sherbet", cat: "30ml", price: 240, spec: "30 ml | 50 mg", img: "https://s2.imgbb.ws/file/storage-sv2/KjWv5.png", desc: "Прохолодний ягідний щербет." },
    { name: "Chaser Black: Blackcurrant Rose", cat: "30ml", price: 240, spec: "30 ml | 50 mg", img: "https://s1.imgbb.ws/file/storage-sv1/KjeHO.png", desc: "Чорна смородина з пелюстками троянди." },
    { name: "Chaser Black: Blueberry Gum", cat: "30ml", price: 240, spec: "30 ml | 50 mg", img: "https://s2.imgbb.ws/file/storage-sv2/KjeoH.png", desc: "Чорнична жуйка." },
    { name: "Chaser Black: Blueberry Lemon", cat: "30ml", price: 240, spec: "30 ml | 50 mg", img: "https://s1.imgbb.ws/file/storage-sv1/KjeRF.png", desc: "Чорниця з лимоном." }
];

const wholesaleConfig = {
    "30ml": [ { min: 31, price: 230 }, { min: 11, price: 235 }, { min: 6, price: 240 }, { min: 0, price: 240 } ],
    "10ml": [{ min: 30, price: 85 }, { min: 10, price: 95 }, { min: 0, price: 110 }]
};

let cart = JSON.parse(localStorage.getItem("cart")) || [];
let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
let currentCategory = 'all';
let currentOrderData = null;

function showToast(text) {
    const container = document.getElementById('toast-container');
    if (!container) return;
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerText = text;
    container.appendChild(toast);
    setTimeout(() => toast.remove(), 2000);
}

function verifyAge(isAdult) {
    if (isAdult) {
        document.getElementById("age-verification").style.display = "none";
        document.body.classList.remove('modal-open');
    } else {
        window.location.href = "https://www.google.com";
    }
}

window.onload = () => {
    document.getElementById("age-verification").style.display = "flex";
    document.body.classList.add('modal-open');
    applyFilters(); updateCartUI(); updateWishUI();
};

function getPriceForCategory(category, totalQty) {
    const tiers = wholesaleConfig[category];
    return tiers.find(t => totalQty >= t.min).price;
}

function applyFilters() {
    const container = document.getElementById("products-container");
    if (!container) return;
    let q = document.getElementById("search-input").value.toLowerCase();
    let s = document.getElementById("sort-select").value;
    let filtered = currentCategory === 'all' ? products : products.filter(p => p.cat === currentCategory);
    if (q) filtered = filtered.filter(p => p.name.toLowerCase().includes(q));
    if (s === 'cheap') filtered.sort((a, b) => a.price - b.price);
    else if (s === 'expensive') filtered.sort((a, b) => b.price - a.price);
    container.innerHTML = filtered.map(p => {
        const inWish = wishlist.some(w => w.name === p.name);
        return `
        <div class="product-card" onclick="openDesc('${p.name}')">
            <button class="wish-btn" onclick="event.stopPropagation(); toggleWish('${p.name}')">${inWish ? '🖤' : '🤍'}</button>
            <img src="${p.img}">
            <h3 class="product-title">${p.name}</h3>
            <p style="font-size: 10px; color: #555; margin-bottom: 8px;">${p.spec}</p>
            <div class="price-container"><span class="price">${p.price} ₴</span></div>
            <button class="btn-outline" onclick="event.stopPropagation(); addToCart('${p.name}')">ADD TO CART</button>
        </div>`;
    }).join('');
}

function addToCart(name) {
    const product = products.find(p => p.name === name);
    if (product) {
        cart.push({ name: product.name, cat: product.cat });
        saveCart(); showToast("ДОДАНО В КОШИК 🖤");
    }
}

function saveCart() { localStorage.setItem("cart", JSON.stringify(cart)); updateCartUI(); }

function updateCartUI() {
    const badge = document.getElementById("cart-count");
    const container = document.getElementById("cart-items");
    const totalSpan = document.getElementById("cart-total");
    if (badge) badge.innerText = cart.length;
    if (!container) return;
    if (cart.length === 0) { container.innerHTML = "<p style='padding:30px; text-align:center; color:#555; font-size:12px;'>КОШИК ПОРОЖНІЙ</p>"; totalSpan.innerText = "0 ₴"; return; }
    
    const grouped = cart.reduce((acc, i) => { acc[i.name] = (acc[i.name] || 0) + 1; return acc; }, {});
    const qtyByCat = cart.reduce((acc, i) => { acc[i.cat] = (acc[i.cat] || 0) + 1; return acc; }, {"30ml": 0, "10ml": 0});
    let total = 0;
    container.innerHTML = Object.keys(grouped).map(name => {
        const prod = products.find(p => p.name === name);
        const count = grouped[name];
        const pr = getPriceForCategory(prod.cat, qtyByCat[prod.cat]);
        total += (pr * count);
        return `
        <div class="cart-item">
            <span>${name} <b style="color:#fff;">x${count}</b></span>
            <div style="display:flex; align-items:center; gap:8px;">
                <span style="font-weight:800;">${pr} ₴</span>
                <div style="display:flex; gap:6px; margin-left:10px;">
                    <button onclick="decreaseQty('${name}')" class="qty-btn">-</button>
                    <button onclick="addToCart('${name}')" class="qty-btn">+</button>
                </div>
                <span class="remove-item" onclick="removeFromName('${name}')">×</span>
            </div>
        </div>`;
    }).join('');
    
    if (qtyByCat["30ml"] > 0 && qtyByCat["30ml"] < 6) container.innerHTML += `<p style="color:#ff4757; font-size:11px; margin-top:15px; font-weight:800;">⚠️ МІНІМУМ 6 ШТ (30ML)</p>`;
    totalSpan.innerText = total + " ₴";
}

function decreaseQty(name) { const idx = cart.findIndex(i => i.name === name); if (idx > -1) { cart.splice(idx, 1); saveCart(); } }
function removeFromName(name) { cart = cart.filter(i => i.name !== name); saveCart(); }

function openDesc(name) {
    const p = products.find(prod => prod.name === name);
    if (p) {
        document.getElementById("desc-title").innerText = p.name;
        let prInfo = p.cat === "30ml" ? `<div style="margin-top:20px; border-top:1px solid #1a1a1a; padding-top:15px;"><strong style="color:#fff; font-size:13px;">ГУРТОВІ ЦІНИ:</strong><ul style="margin:10px 0 0 20px; color:#aaa; font-size:13px; line-height:1.8;"><li>6-10 шт — <b style="color:#fff;">240 ₴</b></li><li>11-30 шт — <b style="color:#fff;">235 ₴</b></li><li>31+ шт — <b style="color:#fff;">230 ₴</b></li></ul></div>` : "";
        document.getElementById("desc-body").innerHTML = `<p style="font-size:13px; color:#bbb;">${p.desc}</p>` + prInfo + `<div style="margin-top:20px; background:#111; padding:12px; border-radius:4px; border-left:3px solid #fff; font-size:11px; color:#fff; font-weight:800;">💡 СМАКИ СУМУЮТЬСЯ МІКСОМ!</div>`;
        document.getElementById("desc-modal").style.display = "flex";
        document.body.classList.add('modal-open');
    }
}

function closeDesc() { 
    document.getElementById("desc-modal").style.display = "none"; 
    document.body.classList.remove('modal-open');
}

function toggleWish(name) {
    const idx = wishlist.findIndex(w => w.name === name);
    if (idx > -1) wishlist.splice(idx, 1);
    else { wishlist.push(products.find(p => p.name === name)); showToast("У ВІШЛІСТІ 🤍"); }
    localStorage.setItem("wishlist", JSON.stringify(wishlist)); updateWishUI(); applyFilters();
}

function updateWishUI() {
    const b = document.getElementById("wish-count");
    const c = document.getElementById("wish-items");
    if (b) b.innerText = wishlist.length;
    if (!c) return;
    if (wishlist.length === 0) { c.innerHTML = "<p style='text-align:center; padding:30px; color:#555; font-size:12px;'>ВІШЛІСТ ПОРОЖНІЙ</p>"; return; }
    c.innerHTML = wishlist.map(p => `
        <div class="cart-item">
            <span>${p.name}</span>
            <div style="display:flex; gap:10px; align-items:center;">
                <button class="btn-primary" style="padding:8px 12px; width:auto; font-size:10px;" onclick="addToCart('${p.name}')">В КОШИК</button>
                <span class="remove-item" onclick="toggleWish('${p.name}')">×</span>
            </div>
        </div>`).join('');
}

function openCart() { 
    updateCartUI(); 
    document.getElementById("cart-modal").style.display = "flex"; 
    document.getElementById("checkout-form").style.display = "none"; 
    document.getElementById("checkout-btn").style.display = "block"; 
    document.body.classList.add('modal-open');
}
function closeCart() { 
    document.getElementById("cart-modal").style.display = "none"; 
    document.body.classList.remove('modal-open');
}
function openWishlist() { 
    updateWishUI(); 
    document.getElementById("wish-modal").style.display = "flex"; 
    document.body.classList.add('modal-open');
}
function closeWishlist() { 
    document.getElementById("wish-modal").style.display = "none"; 
    document.body.classList.remove('modal-open');
}
function closeThanks() { 
    document.getElementById("thanks-modal").style.display = "none"; 
    document.body.classList.remove('modal-open');
}
function closeConfirm() { 
    document.getElementById("confirm-modal").style.display = "none"; 
}

function filterItems(c, b) { document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active')); b.classList.add('active'); currentCategory = c; applyFilters(); }

function showForm() {
    const q30 = cart.filter(i => i.cat === "30ml").length;
    if (cart.length === 0) return alert("КОШИК ПОРОЖНІЙ!");
    if (q30 > 0 && q30 < 6) return alert("МІНІМУМ 6 ШТУК ДЛЯ ЗАМОВЛЕННЯ!");
    document.getElementById("checkout-form").style.display = "block";
    document.getElementById("checkout-btn").style.display = "none";
}

function submitOrder() {
    const n = document.getElementById("u-name").value;
    const p = document.getElementById("u-phone").value;
    const t = document.getElementById("u-telegram").value;
    const pay = document.getElementById("u-payment").value;

    if (!n || p.length < 13 || !t || !pay) return alert("ЗАПОВНІТЬ УСІ ПОЛЯ!");
    
    const grouped = cart.reduce((acc, i) => { acc[i.name] = (acc[i.name] || 0) + 1; return acc; }, {});
    const qtyByCat = cart.reduce((acc, i) => { acc[i.cat] = (acc[i.cat] || 0) + 1; return acc; }, {"30ml": 0, "10ml": 0});
    let total = 0;
    const itemsF = Object.keys(grouped).map(name => {
        const prod = products.find(pr => pr.name === name);
        const count = grouped[name];
        const pr = getPriceForCategory(prod.cat, qtyByCat[prod.cat]);
        total += (pr * count);
        return `• ${name} x${count} (${pr} ₴)`;
    }).join('\n');
    
    currentOrderData = { 
        text: `🖤 *BLACKOPT ORDER*\n👤 Клієнт: ${n}\n📱 Тел: ${p}\n✈️ TG: ${t}\n💳 Опл: ${pay}\n\n📦 *ТОВАРИ:*\n${itemsF}\n\n💰 *СУМА:* ${total} ₴`, 
        total: total 
    };
    
    document.getElementById("confirm-details").innerText = `СУМА: ${total} ₴`;
    document.getElementById("confirm-modal").style.display = "flex";
}

async function sendOrderFinal() {
    if (!currentOrderData) return;
    try {
        const res = await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                chat_id: CHAT_ID,
                text: currentOrderData.text,
                parse_mode: 'Markdown'
            })
        });

        if (res.ok) { 
            cart = []; saveCart(); 
            document.getElementById("confirm-modal").style.display = "none";
            document.getElementById("cart-modal").style.display = "none";
            document.getElementById("thanks-modal").style.display = "flex";
            currentOrderData = null;
        } else {
            const data = await res.json();
            console.error("Telegram API Error:", data);
            alert("Помилка Telegram: " + (data.description || "Невідома помилка"));
        }
    } catch (err) {
        alert("Помилка з'єднання.");
    }
}