/**
 * Lux Sneakers - Main JS Logic
 * Focus: 20 Products, Advanced Cart Logic, Category Rendering
 */

document.addEventListener('DOMContentLoaded', () => {

    // --- Product Data (20 Items) ---
    const products = [
        // Lanzamientos (Nuevos)
        { id: 1, title: "Lucca Phantom X", price: 3490, image: "assets/sneaker_1.png", badge: "Lanzamiento", category: "lanzamiento" },
        { id: 2, title: "Lucca Neon Pulse", price: 3200, image: "assets/sneaker_5.png", badge: "Lanzamiento", category: "lanzamiento" },
        { id: 3, title: "Lucca Crimson Blood", price: 2990, image: "assets/sneaker_3.png", badge: "Lanzamiento", category: "lanzamiento" },
        { id: 4, title: "Lucca Azure Sky", price: 2850, image: "assets/sneaker_4.png", badge: "Lanzamiento", category: "lanzamiento" },
        
        // Promociones (Ofertas)
        { id: 5, title: "Lucca Onyx Street", price: 1590, originalPrice: 1990, image: "assets/sneaker_1.png", badge: "-20%", category: "promocion" },
        { id: 6, title: "Lucca Pearl Glide", price: 1890, originalPrice: 2100, image: "assets/sneaker_2.png", badge: "-10%", category: "promocion" },
        { id: 7, title: "Lucca Violet Haze", price: 2200, originalPrice: 2600, image: "assets/sneaker_6.png", badge: "Oferta", category: "promocion" },
        { id: 8, title: "Lucca Ruby Drive", price: 1750, originalPrice: 2250, image: "assets/sneaker_3.png", badge: "-500 MXN", category: "promocion" },

        // Coleccion Hombre
        { id: 9, title: "Lucca Stealth Fighter", price: 2450, image: "assets/sneaker_1.png", badge: "", category: "hombre" },
        { id: 10, title: "Lucca Urban Jungle", price: 2600, image: "assets/sneaker_5.png", badge: "", category: "hombre" },
        { id: 11, title: "Lucca Red Octane", price: 2800, image: "assets/sneaker_3.png", badge: "Popular", category: "hombre" },
        { id: 12, title: "Lucca Deep Blue", price: 2300, image: "assets/sneaker_4.png", badge: "", category: "hombre" },
        { id: 13, title: "Lucca Night Runner", price: 2100, image: "assets/sneaker_1.png", badge: "", category: "hombre" },
        { id: 14, title: "Lucca Viper Green", price: 2950, image: "assets/sneaker_5.png", badge: "Limitado", category: "hombre" },

        // Coleccion Mujer
        { id: 15, title: "Lucca Pure Snow", price: 2200, image: "assets/sneaker_2.png", badge: "", category: "mujer" },
        { id: 16, title: "Lucca Purple Reign", price: 2650, image: "assets/sneaker_6.png", badge: "Popular", category: "mujer" },
        { id: 17, title: "Lucca Sapphire Gem", price: 2400, image: "assets/sneaker_4.png", badge: "", category: "mujer" },
        { id: 18, title: "Lucca Rose Gold", price: 2800, image: "assets/sneaker_2.png", badge: "", category: "mujer" },
        { id: 19, title: "Lucca Dark Velvet", price: 2500, image: "assets/sneaker_6.png", badge: "Premium", category: "mujer" },
        { id: 20, title: "Lucca Cherry Pop", price: 2150, image: "assets/sneaker_3.png", badge: "", category: "mujer" }
    ];

    // --- State ---
    let cart = [];

    // --- DOM Elements ---
    const containers = {
        lanzamientos: document.getElementById('lanzamientos-container'),
        promociones: document.getElementById('promociones-container'),
        coleccion: document.getElementById('coleccion-container')
    };
    
    // Collection Views
    const collectionSection = document.getElementById('products-coleccion');
    const collectionTitle = document.getElementById('collection-title');
    const closeCollectionBtn = document.getElementById('close-collection');
    const hombreBtn = document.getElementById('hombre-btn');
    const mujerBtn = document.getElementById('mujer-btn');

    // Cart Elements
    const cartBtn = document.getElementById('open-cart-btn');
    const closeCartBtn = document.getElementById('close-cart-btn');
    const cartSidebar = document.getElementById('cart-sidebar');
    const cartOverlay = document.getElementById('cart-overlay');
    const cartItemsContainer = document.getElementById('cart-items-container');
    const cartCount = document.querySelector('.cart-count');
    const cartTotalEl = document.getElementById('cart-total-price');
    
    // Modal Elements
    const checkoutTrigger = document.getElementById('checkout-trigger');
    const paymentModal = document.getElementById('payment-modal');
    const closePaymentBtn = document.getElementById('close-payment-btn');
    const paymentForm = document.getElementById('payment-form');
    const paymentAmount = document.getElementById('payment-amount');
    const successScreen = document.getElementById('success-screen');
    const continueShoppingBtn = document.getElementById('continue-shopping');

    // --- Helpers ---
    const formatPrice = (price) => `$${price.toLocaleString('es-MX', { minimumFractionDigits: 2 })}`;

    const createProductCard = (product) => {
        let priceHtml = `<p class="product-price">${formatPrice(product.price)}</p>`;
        if (product.originalPrice) {
            priceHtml = `<p class="product-price"><span class="original-price">${formatPrice(product.originalPrice)}</span> ${formatPrice(product.price)}</p>`;
        }

        let badgeClass = product.category === 'promocion' ? 'product-badge sale' : 'product-badge';
        const badgeHtml = product.badge ? `<div class="${badgeClass}">${product.badge}</div>` : '';

        return `
            <div class="product-card" data-aos="fade-up">
                ${badgeHtml}
                <img src="${product.image}" alt="${product.title}" class="product-image">
                <div class="product-info">
                    <h3 class="product-title">${product.title}</h3>
                    ${priceHtml}
                    <button class="add-to-cart-btn" data-id="${product.id}">
                        <i class="ph-shopping-cart-simple"></i> Agregar
                    </button>
                </div>
            </div>
        `;
    };

    const attachCartListeners = (container) => {
        container.querySelectorAll('.add-to-cart-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const target = e.currentTarget;
                const id = parseInt(target.getAttribute('data-id'));
                addToCart(id);
                
                // Visual feedback
                const originalHtml = target.innerHTML;
                target.innerHTML = '<i class="ph-check"></i> Agregado';
                target.style.background = 'var(--accent-color)';
                target.style.color = '#000';
                
                setTimeout(() => {
                    target.innerHTML = originalHtml;
                    target.style.background = '';
                    target.style.color = '';
                }, 1000);
            });
        });
    };

    // --- Render Logic ---
    const renderCategory = (category, containerId) => {
        const filtered = products.filter(p => p.category === category);
        const container = containers[containerId];
        container.innerHTML = filtered.map(createProductCard).join('');
        attachCartListeners(container);
    };

    const renderDynamicCollection = (categoryName) => {
        const filtered = products.filter(p => p.category === categoryName.toLowerCase());
        containers.coleccion.innerHTML = filtered.map(createProductCard).join('');
        attachCartListeners(containers.coleccion);
        
        collectionTitle.innerText = `Colección ${categoryName}`;
        collectionSection.style.display = 'block';
        
        // Smooth scroll to collection
        setTimeout(() => {
            collectionSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 100);
    };

    // --- Cart Logic ---
    const addToCart = (id) => {
        const product = products.find(p => p.id === id);
        const existingItem = cart.find(item => item.id === id);

        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({ ...product, quantity: 1 });
        }
        
        updateCart();
        openCart();
    };

    const removeFromCart = (id) => {
        cart = cart.filter(item => item.id !== id);
        updateCart();
    };

    const updateQuantity = (id, amount) => {
        const item = cart.find(item => item.id === id);
        if (item) {
            item.quantity += amount;
            if (item.quantity <= 0) {
                removeFromCart(id);
            } else {
                updateCart();
            }
        }
    };

    const updateCart = () => {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCount.innerText = totalItems;

        const totalAmount = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        cartTotalEl.innerText = formatPrice(totalAmount);
        paymentAmount.innerText = formatPrice(totalAmount);

        if (cart.length === 0) {
            cartItemsContainer.innerHTML = '<div class="empty-cart-msg">Tu carrito está vacío</div>';
            return;
        }

        cartItemsContainer.innerHTML = cart.map(item => `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.title}" class="cart-item-img">
                <div class="cart-item-details">
                    <h4 class="cart-item-title">${item.title}</h4>
                    <p class="cart-item-price">${formatPrice(item.price)}</p>
                    <div class="cart-item-actions">
                        <button class="qty-btn minus" data-id="${item.id}">-</button>
                        <span>${item.quantity}</span>
                        <button class="qty-btn plus" data-id="${item.id}">+</button>
                        <button class="remove-item" data-id="${item.id}">Quitar</button>
                    </div>
                </div>
            </div>
        `).join('');

        // Attach listeners to new cart DOM
        document.querySelectorAll('.qty-btn.minus').forEach(btn => {
            btn.addEventListener('click', (e) => updateQuantity(parseInt(e.currentTarget.dataset.id), -1));
        });
        document.querySelectorAll('.qty-btn.plus').forEach(btn => {
            btn.addEventListener('click', (e) => updateQuantity(parseInt(e.currentTarget.dataset.id), 1));
        });
        document.querySelectorAll('.remove-item').forEach(btn => {
            btn.addEventListener('click', (e) => removeFromCart(parseInt(e.currentTarget.dataset.id)));
        });
    };

    // --- UI Interactions ---
    const openCart = () => {
        cartSidebar.classList.add('open');
        cartOverlay.classList.add('open');
    };

    const closeCart = () => {
        cartSidebar.classList.remove('open');
        cartOverlay.classList.remove('open');
    };

    cartBtn.addEventListener('click', openCart);
    closeCartBtn.addEventListener('click', closeCart);
    cartOverlay.addEventListener('click', closeCart);

    // Navbar Scroll Effect
    window.addEventListener('scroll', () => {
        const navbar = document.getElementById('navbar');
        if (window.scrollY > 50) {
            navbar.style.padding = '10px 0';
            navbar.style.backgroundColor = 'rgba(5, 5, 5, 1)';
            navbar.style.boxShadow = '0 5px 20px rgba(0,0,0,0.8)';
        } else {
            navbar.style.padding = '15px 0';
            navbar.style.backgroundColor = 'rgba(5, 5, 5, 0.95)';
            navbar.style.boxShadow = 'none';
        }
    });

    // Collection Split Button Interactivity
    hombreBtn.addEventListener('click', () => renderDynamicCollection('Hombre'));
    mujerBtn.addEventListener('click', () => renderDynamicCollection('Mujer'));
    
    closeCollectionBtn.addEventListener('click', () => {
        collectionSection.style.display = 'none';
        document.getElementById('colecciones').scrollIntoView({ behavior: 'smooth' });
    });

    // --- Checkout Logic ---
    checkoutTrigger.addEventListener('click', () => {
        if (cart.length === 0) {
            alert('¡Tu carrito está vacío!');
            return;
        }
        closeCart();
        paymentModal.classList.add('open');
    });

    closePaymentBtn.addEventListener('click', () => {
        paymentModal.classList.remove('open');
    });

    paymentForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = document.querySelector('.pay-btn');
        const originalHtml = btn.innerHTML;
        btn.innerHTML = '<i class="ph-spinner ph-spin"></i> Procesando...';
        btn.style.opacity = '0.7';
        btn.disabled = true;

        setTimeout(() => {
            paymentForm.style.display = 'none';
            successScreen.style.display = 'block';
            cart = [];
            updateCart();
        }, 2000);
    });

    continueShoppingBtn.addEventListener('click', () => {
        paymentModal.classList.remove('open');
        setTimeout(() => {
            paymentForm.style.display = 'block';
            successScreen.style.display = 'none';
            const btn = document.querySelector('.pay-btn');
            btn.innerHTML = `Pagar <span id="payment-amount">${formatPrice(0)}</span>`;
            btn.style.opacity = '1';
            btn.disabled = false;
            paymentForm.reset();
        }, 300);
    });

    // --- Init Application ---
    renderCategory('lanzamiento', 'lanzamientos');
    renderCategory('promocion', 'promociones');

});
