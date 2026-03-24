// Variables globales
let cart = [];

// Elementos DOM
const productsGrid = document.getElementById('productsGrid');
const cartCountDisplay = document.getElementById('cartCountDisplay');
const cartTotalDisplay = document.getElementById('cartTotalDisplay');
const openCartBtn = document.getElementById('openCartBtn');
const cartModal = document.getElementById('cartModal');
const closeModalBtn = document.getElementById('closeModalBtn');
const cartItemsContainer = document.getElementById('cartItemsContainer');
const modalTotalAmount = document.getElementById('modalTotalAmount');
const emptyCartBtn = document.getElementById('emptyCartBtn');
const checkoutBtn = document.getElementById('checkoutBtn');

// Función para escapar HTML (seguridad)
function escapeHtml(str) {
    if (!str) return '';
    return str.replace(/[&<>]/g, function(m) {
        if (m === '&') return '&amp;';
        if (m === '<') return '&lt;';
        if (m === '>') return '&gt;';
        return m;
    });
}

// Actualizar UI del carrito (resumen)
function updateCartUI() {
    const totalItems = cart.reduce((acc, item) => acc + item.cantidad, 0);
    const totalPrice = cart.reduce((acc, item) => acc + (item.precio * item.cantidad), 0);
    cartCountDisplay.innerText = totalItems;
    cartTotalDisplay.innerText = `$${totalPrice.toFixed(2)}`;
    
    if (cartModal.style.display === 'flex') {
        renderCartModal();
    }
}

// Renderizar modal del carrito
function renderCartModal() {
    if (!cartItemsContainer) return;
    
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<div class="empty-message">🛍️ El carrito está vacío. ¡Agrega productos!</div>';
        modalTotalAmount.innerText = '$0.00';
        return;
    }
    
    let html = '';
    let total = 0;
    cart.forEach((item) => {
        const subtotal = item.precio * item.cantidad;
        total += subtotal;
        html += `
            <div class="cart-item" data-id="${item.id}">
                <div class="cart-item-info">
                    <div class="cart-item-name">${escapeHtml(item.nombre)}</div>
                    <div class="cart-item-price">$${item.precio.toFixed(2)} c/u</div>
                </div>
                <div class="cart-item-controls">
                    <button class="decrement-qty" data-id="${item.id}">−</button>
                    <span class="cart-item-qty">${item.cantidad}</span>
                    <button class="increment-qty" data-id="${item.id}">+</button>
                </div>
                <div class="cart-item-subtotal">$${subtotal.toFixed(2)}</div>
                <button class="remove-item" data-id="${item.id}">🗑️</button>
            </div>
        `;
    });
    cartItemsContainer.innerHTML = html;
    modalTotalAmount.innerText = `$${total.toFixed(2)}`;
    
    // Agregar eventos a los botones del modal
    document.querySelectorAll('.decrement-qty').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const id = parseInt(btn.getAttribute('data-id'));
            updateQuantity(id, -1);
        });
    });
    document.querySelectorAll('.increment-qty').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const id = parseInt(btn.getAttribute('data-id'));
            updateQuantity(id, 1);
        });
    });
    document.querySelectorAll('.remove-item').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const id = parseInt(btn.getAttribute('data-id'));
            removeItemFromCart(id);
        });
    });
}

// Actualizar cantidad de un producto
function updateQuantity(productId, delta) {
    const index = cart.findIndex(item => item.id === productId);
    if (index !== -1) {
        const newQty = cart[index].cantidad + delta;
        if (newQty <= 0) {
            cart.splice(index, 1);
        } else {
            cart[index].cantidad = newQty;
        }
        updateCartUI();
        saveCartToLocal();
        if (cartModal.style.display === 'flex') renderCartModal();
    }
}

// Eliminar producto del carrito
function removeItemFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartUI();
    saveCartToLocal();
    if (cartModal.style.display === 'flex') renderCartModal();
}

// Agregar producto al carrito
function addToCart(product) {
    const existing = cart.find(item => item.id === product.id);
    if (existing) {
        existing.cantidad++;
    } else {
        cart.push({
            id: product.id,
            nombre: product.nombre,
            precio: product.precio,
            cantidad: 1
        });
    }
    updateCartUI();
    saveCartToLocal();
    
    // Feedback visual
    const btn = document.querySelector(`.add-to-cart[data-id='${product.id}']`);
    if(btn) {
        const originalText = btn.innerHTML;
        btn.innerHTML = '✓ Agregado';
        setTimeout(() => {
            btn.innerHTML = originalText;
        }, 800);
    }
}

// Vaciar carrito
function emptyCart() {
    if (cart.length > 0 && confirm('¿Vaciar todo el carrito?')) {
        cart = [];
        updateCartUI();
        saveCartToLocal();
        if (cartModal.style.display === 'flex') renderCartModal();
    } else if(cart.length === 0) {
        alert('El carrito ya está vacío');
    }
}

// Finalizar compra
function checkout() {
    if (cart.length === 0) {
        alert('Tu carrito está vacío. Agrega productos antes de finalizar.');
        return;
    }
    const total = cart.reduce((sum, item) => sum + (item.precio * item.cantidad), 0).toFixed(2);
    alert(`✨ Compra simulada exitosa ✨\nTotal: $${total}\n¡Gracias por tu compra!`);
    cart = [];
    updateCartUI();
    saveCartToLocal();
    if (cartModal.style.display === 'flex') {
        renderCartModal();
    }
}

// Guardar carrito en localStorage
function saveCartToLocal() {
    localStorage.setItem('shoppingCart', JSON.stringify(cart));
}

// Cargar carrito desde localStorage
function loadCartFromLocal() {
    const saved = localStorage.getItem('shoppingCart');
    if (saved) {
        try {
            cart = JSON.parse(saved);
            if (!Array.isArray(cart)) cart = [];
            cart = cart.filter(item => item.id && item.nombre && typeof item.cantidad === 'number');
        } catch(e) { 
            cart = []; 
        }
    } else {
        cart = [];
    }
    updateCartUI();
}

// Renderizar productos en el grid
function renderProducts() {
    if (!productsGrid) return;
    if (!productosTienda || productosTienda.length === 0) {
        productsGrid.innerHTML = '<p>No hay productos disponibles</p>';
        return;
    }
    
    let gridHtml = '';
    productosTienda.forEach(prod => {
        gridHtml += `
            <div class="product-card">
                <img class="product-img" src="${prod.imagen}" alt="${escapeHtml(prod.nombre)}" loading="lazy">
                <div class="product-info">
                    <div class="product-name">${escapeHtml(prod.nombre)}</div>
                    <div class="product-desc">${escapeHtml(prod.descripcion)}</div>
                    <div class="price-add">
                        <div class="price">$${prod.precio.toFixed(2)} <small>USD</small></div>
                        <button class="add-to-cart" data-id="${prod.id}" data-name="${escapeHtml(prod.nombre)}" data-price="${prod.precio}">
                            🛒 + Añadir
                        </button>
                    </div>
                </div>
            </div>
        `;
    });
    productsGrid.innerHTML = gridHtml;
    
    // Agregar eventos a los botones de añadir
    document.querySelectorAll('.add-to-cart').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const id = parseInt(btn.getAttribute('data-id'));
            const name = btn.getAttribute('data-name');
            const price = parseFloat(btn.getAttribute('data-price'));
            const product = { id, nombre: name, precio: price };
            addToCart(product);
        });
    });
}

// Control del modal
function openModal() {
    renderCartModal();
    cartModal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    cartModal.style.display = 'none';
    document.body.style.overflow = '';
}

// Inicialización
function init() {
    renderProducts();
    loadCartFromLocal();
    openCartBtn.addEventListener('click', openModal);
    closeModalBtn.addEventListener('click', closeModal);
    window.addEventListener('click', (e) => {
        if (e.target === cartModal) closeModal();
    });
    emptyCartBtn.addEventListener('click', emptyCart);
    checkoutBtn.addEventListener('click', checkout);
}

// Iniciar la aplicación cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', init);