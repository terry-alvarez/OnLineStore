 const app = {
            products: [
                { id: 1, name: "Laptop Pro X1", category: "electronica", price: 1299.99, originalPrice: 1499.99, image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400", description: "Laptop ultradelgada con procesador Intel i7, 16GB RAM y SSD 512GB.", badge: "Oferta" },
                { id: 2, name: "Audífonos Inalámbricos", category: "electronica", price: 89.99, originalPrice: 129.99, image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400", description: "Cancelación de ruido activa, 30h de batería y sonido Hi-Res.", badge: "Oferta" },
                { id: 3, name: "Smartwatch Active", category: "electronica", price: 199.99, originalPrice: 249.99, image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400", description: "Monitoreo de salud, GPS integrado y resistencia al agua 5ATM.", badge: null },
                { id: 4, name: "Camisa Premium", category: "ropa", price: 49.99, originalPrice: 69.99, image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=400", description: "100% algodón egipcio, corte slim fit y planchado fácil.", badge: null },
                { id: 5, name: "Zapatillas Runner", category: "ropa", price: 119.99, originalPrice: 159.99, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400", description: "Tecnología de amortiguación avanzada para máximo confort.", badge: "Oferta" },
                { id: 6, name: "Chaqueta de Cuero", category: "ropa", price: 179.99, originalPrice: 229.99, image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400", description: "Cuero genuino, forro interior térmico y estilo atemporal.", badge: null },
                { id: 7, name: "Sofá Modular", category: "hogar", price: 899.99, originalPrice: 1199.99, image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400", description: "3 plazas con chaise longue, tela antimanchas y estructura reforzada.", badge: "Oferta" },
                { id: 8, name: "Lámpara LED Inteligente", category: "hogar", price: 39.99, originalPrice: 59.99, image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400", description: "Control por app, 16 millones de colores y compatible con Alexa.", badge: null },
                { id: 9, name: "Cafetera Express", category: "hogar", price: 149.99, originalPrice: 199.99, image: "https://images.unsplash.com/photo-1517914309750-4fd5193985c3?w=400", description: "Presión 15 bar, espumador de leche y diseño compacto.", badge: null },
                { id: 10, name: "Mancuernas Ajustables", category: "deportes", price: 79.99, originalPrice: 99.99, image: "https://images.unsplash.com/photo-1638536532686-d610adfc8e5c?w=400", description: "Set de 2.5kg a 24kg, sistema de ajuste rápido y agarre ergonómico.", badge: null },
                { id: 11, name: "Bicicleta MTB", category: "deportes", price: 599.99, originalPrice: 799.99, image: "https://images.unsplash.com/photo-1485965120184-e220f721d03e?w=400", description: "Cuadro aluminio, suspensión delantera y 21 velocidades.", badge: "Oferta" },
                { id: 12, name: "Esterilla Yoga", category: "deportes", price: 29.99, originalPrice: 44.99, image: "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=400", description: "Antideslizante, 6mm de grosor y material ecológico TPE.", badge: null },
                { id: 13, name: "Set de Skincare", category: "belleza", price: 59.99, originalPrice: 89.99, image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=400", description: "4 pasos: limpiador, tónico, sérum y crema hidratante con ácido hialurónico.", badge: "Oferta" },
                { id: 14, name: "Perfume Elegance", category: "belleza", price: 89.99, originalPrice: 120.00, image: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=400", description: "Fragancia oriental amaderada con notas de vainilla y sándalo.", badge: null },
                { id: 15, name: "Tablet Ultra 10", category: "electronica", price: 349.99, originalPrice: 449.99, image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400", description: "Pantalla 10.4\", 128GB, stylus incluido y batería de 12h.", badge: "Oferta" },
                { id: 16, name: "Reloj Clásico", category: "ropa", price: 129.99, originalPrice: 179.99, image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=400", description: "Movimiento automático, cristal zafiro y correa de piel.", badge: null }
            ],

            cart: [],
            currentFilter: 'all',
            maxPrice: 2000,
            currentSort: 'default',
            paymentMethod: 'card',

            init() {
                this.renderProducts();
                this.updateCartUI();
                
                // Load cart from localStorage if exists
                const saved = localStorage.getItem('alvarezCart');
                if (saved) {
                    this.cart = JSON.parse(saved);
                    this.updateCartUI();
                }
            },

            saveCart() {
                localStorage.setItem('alvarezCart', JSON.stringify(this.cart));
            },

            getFilteredProducts() {
                let filtered = this.products.filter(p => {
                    const catMatch = this.currentFilter === 'all' || p.category === this.currentFilter;
                    const priceMatch = p.price <= this.maxPrice;
                    return catMatch && priceMatch;
                });

                // Sort
                switch(this.currentSort) {
                    case 'price-asc': filtered.sort((a,b) => a.price - b.price); break;
                    case 'price-desc': filtered.sort((a,b) => b.price - a.price); break;
                    case 'name': filtered.sort((a,b) => a.name.localeCompare(b.name)); break;
                }

                return filtered;
            },

            renderProducts() {
                const grid = document.getElementById('productsGrid');
                const filtered = this.getFilteredProducts();
                
                if (filtered.length === 0) {
                    grid.innerHTML = `
                        <div style="grid-column: 1/-1; text-align: center; padding: 3rem; color: var(--gray);">
                            <i class="fas fa-search" style="font-size: 3rem; margin-bottom: 1rem; opacity: 0.3;"></i>
                            <h3>No se encontraron productos</h3>
                            <p>Intenta ajustar los filtros</p>
                        </div>
                    `;
                    return;
                }

                grid.innerHTML = filtered.map(product => `
                    <div class="product-card" data-id="${product.id}">
                        ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ''}
                        <img src="${product.image}" alt="${product.name}" class="product-image" loading="lazy">
                        <div class="product-info">
                            <div class="product-category">${this.capitalize(product.category)}</div>
                            <h3 class="product-title">${product.name}</h3>
                            <p class="product-description">${product.description}</p>
                            <div class="product-footer">
                                <div class="product-price">
                                    $${product.price.toFixed(2)}
                                    ${product.originalPrice ? `<span class="original">$${product.originalPrice.toFixed(2)}</span>` : ''}
                                </div>
                                <button class="add-to-cart" onclick="app.addToCart(${product.id})" title="Agregar al carrito">
                                    <i class="fas fa-plus"></i>
                                </button>
                            </div>
                        </div>
                    </div>
                `).join('');
            },

            capitalize(str) {
                return str.charAt(0).toUpperCase() + str.slice(1);
            },

            filterByCategory(category) {
                this.currentFilter = category;
                
                // Update UI
                document.querySelectorAll('.category-list li').forEach(li => {
                    li.classList.toggle('active', li.dataset.category === category);
                });

                const titles = {
                    all: 'Todos los Productos',
                    electronica: 'Electrónica',
                    ropa: 'Ropa y Moda',
                    hogar: 'Hogar',
                    deportes: 'Deportes',
                    belleza: 'Belleza'
                };
                document.getElementById('productsTitle').textContent = titles[category];
                
                this.renderProducts();
            },

            filterByPrice(value) {
                this.maxPrice = parseInt(value);
                document.getElementById('priceValue').textContent = `$${value}`;
                this.renderProducts();
            },

            filterByTag(tag) {
                if (tag === 'oferta') {
                    // Special filter for offers
                    const grid = document.getElementById('productsGrid');
                    const filtered = this.products.filter(p => p.badge === 'Oferta');
                    
                    document.getElementById('productsTitle').textContent = 'Ofertas Especiales';
                    document.querySelectorAll('.category-list li').forEach(li => li.classList.remove('active'));
                    
                    grid.innerHTML = filtered.map(product => `
                        <div class="product-card" data-id="${product.id}">
                            <span class="product-badge">${product.badge}</span>
                            <img src="${product.image}" alt="${product.name}" class="product-image" loading="lazy">
                            <div class="product-info">
                                <div class="product-category">${this.capitalize(product.category)}</div>
                                <h3 class="product-title">${product.name}</h3>
                                <p class="product-description">${product.description}</p>
                                <div class="product-footer">
                                    <div class="product-price">
                                        $${product.price.toFixed(2)}
                                        <span class="original">$${product.originalPrice.toFixed(2)}</span>
                                    </div>
                                    <button class="add-to-cart" onclick="app.addToCart(${product.id})">
                                        <i class="fas fa-plus"></i>
                                    </button>
                                </div>
                            </div>
                        </div>
                    `).join('');
                    
                    this.scrollToProducts();
                }
            },

            sortProducts(value) {
                this.currentSort = value;
                this.renderProducts();
            },

            clearFilters() {
                this.currentFilter = 'all';
                this.maxPrice = 2000;
                this.currentSort = 'default';
                document.getElementById('priceRange').value = 2000;
                document.getElementById('priceValue').textContent = '$2000';
                document.getElementById('sortSelect').value = 'default';
                this.filterByCategory('all');
            },

            addToCart(productId) {
                const product = this.products.find(p => p.id === productId);
                const existing = this.cart.find(item => item.id === productId);
                
                if (existing) {
                    existing.quantity++;
                } else {
                    this.cart.push({ ...product, quantity: 1 });
                }
                
                this.saveCart();
                this.updateCartUI();
                this.showToast(`${product.name} agregado al carrito`, 'success');
                
                // Animation feedback
                const btn = document.querySelector(`[data-id="${productId}"] .add-to-cart`);
                if (btn) {
                    btn.classList.add('added');
                    btn.innerHTML = '<i class="fas fa-check"></i>';
                    setTimeout(() => {
                        btn.classList.remove('added');
                        btn.innerHTML = '<i class="fas fa-plus"></i>';
                    }, 1000);
                }
            },

            removeFromCart(productId) {
                this.cart = this.cart.filter(item => item.id !== productId);
                this.saveCart();
                this.updateCartUI();
            },

            updateQuantity(productId, delta) {
                const item = this.cart.find(item => item.id === productId);
                if (item) {
                    item.quantity += delta;
                    if (item.quantity <= 0) {
                        this.removeFromCart(productId);
                    } else {
                        this.saveCart();
                        this.updateCartUI();
                    }
                }
            },

            updateCartUI() {
                const count = this.cart.reduce((sum, item) => sum + item.quantity, 0);
                const total = this.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
                
                document.getElementById('cartCount').textContent = count;
                
                const cartBody = document.getElementById('cartBody');
                if (this.cart.length === 0) {
                    cartBody.innerHTML = `
                        <div class="cart-empty">
                            <i class="fas fa-shopping-basket"></i>
                            <h3>Tu carrito está vacío</h3>
                            <p>¡Agrega algunos productos!</p>
                        </div>
                    `;
                    document.getElementById('cartFooter').style.display = 'none';
                } else {
                    cartBody.innerHTML = this.cart.map(item => `
                        <div class="cart-item">
                            <img src="${item.image}" alt="${item.name}">
                            <div class="cart-item-info">
                                <h4>${item.name}</h4>
                                <p>$${item.price.toFixed(2)} c/u</p>
                                <div class="quantity-controls">
                                    <button class="qty-btn" onclick="app.updateQuantity(${item.id}, -1)">-</button>
                                    <span class="qty-value">${item.quantity}</span>
                                    <button class="qty-btn" onclick="app.updateQuantity(${item.id}, 1)">+</button>
                                </div>
                            </div>
                            <div style="text-align: right;">
                                <div style="font-weight: 700; margin-bottom: 0.5rem;">$${(item.price * item.quantity).toFixed(2)}</div>
                                <i class="fas fa-trash remove-item" onclick="app.removeFromCart(${item.id})"></i>
                            </div>
                        </div>
                    `).join('');
                    document.getElementById('cartFooter').style.display = 'block';
                }
                
                document.getElementById('cartTotal').textContent = `$${total.toFixed(2)}`;
                document.getElementById('payAmount').textContent = `$${total.toFixed(2)}`;
            },

            toggleCart() {
                const modal = document.getElementById('cartModal');
                modal.classList.toggle('active');
                if (modal.classList.contains('active')) {
                    this.closePayment();
                    this.closeSuccess();
                }
            },

            proceedToCheckout() {
                if (this.cart.length === 0) return;
                this.toggleCart();
                document.getElementById('paymentModal').classList.add('active');
            },

            closePayment() {
                document.getElementById('paymentModal').classList.remove('active');
            },

            selectPayment(el, method) {
                this.paymentMethod = method;
                document.querySelectorAll('.payment-method').forEach(m => m.classList.remove('active'));
                el.classList.add('active');
                
                const cardFields = document.getElementById('cardFields');
                const cardDetails = document.getElementById('cardDetails');
                
                if (method === 'card') {
                    cardFields.classList.remove('hidden');
                    cardDetails.classList.remove('hidden');
                    document.getElementById('cardNumber').required = true;
                } else {
                    cardFields.classList.add('hidden');
                    cardDetails.classList.add('hidden');
                    document.getElementById('cardNumber').required = false;
                }
            },

            formatCard(input) {
                let value = input.value.replace(/\D/g, '');
                value = value.replace(/(\d{4})(?=\d)/g, '$1 ');
                input.value = value;
            },

            formatExpiry(input) {
                let value = input.value.replace(/\D/g, '');
                if (value.length >= 2) {
                    value = value.slice(0,2) + '/' + value.slice(2,4);
                }
                input.value = value;
            },

            processPayment(e) {
                e.preventDefault();
                const btn = e.target.querySelector('button[type="submit"]');
                const originalText = btn.innerHTML;
                
                btn.disabled = true;
                btn.innerHTML = '<span class="loading"></span> Procesando...';
                
                // Simulate payment processing
                setTimeout(() => {
                    const total = this.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
                    const orderId = 'ORD-' + Date.now().toString(36).toUpperCase();
                    
                    document.getElementById('orderDetails').innerHTML = `
                        <p><strong>Número de Orden:</strong> ${orderId}</p>
                        <p><strong>Total Pagado:</strong> $${total.toFixed(2)}</p>
                        <p><strong>Método:</strong> ${this.paymentMethod === 'card' ? 'Tarjeta de Crédito' : this.paymentMethod === 'paypal' ? 'PayPal' : 'Transferencia'}</p>
                        <p><strong>Productos:</strong> ${this.cart.reduce((sum, i) => sum + i.quantity, 0)} artículos</p>
                    `;
                    
                    this.closePayment();
                    document.getElementById('successModal').classList.add('active');
                    
                    // Clear cart
                    this.cart = [];
                    this.saveCart();
                    this.updateCartUI();
                    
                    btn.disabled = false;
                    btn.innerHTML = originalText;
                    e.target.reset();
                }, 2000);
            },

            closeSuccess() {
                document.getElementById('successModal').classList.remove('active');
            },

            showToast(message, type = 'success') {
                const container = document.getElementById('toastContainer');
                const toast = document.createElement('div');
                toast.className = `toast ${type}`;
                toast.innerHTML = `
                    <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
                    <span>${message}</span>
                `;
                container.appendChild(toast);
                
                setTimeout(() => {
                    toast.style.opacity = '0';
                    toast.style.transform = 'translateX(100%)';
                    setTimeout(() => toast.remove(), 300);
                }, 3000);
            },

            goHome() {
                this.clearFilters();
                window.scrollTo({ top: 0, behavior: 'smooth' });
            },

            scrollToProducts() {
                document.getElementById('productos').scrollIntoView({ behavior: 'smooth' });
            }
        };

        // Initialize
        document.addEventListener('DOMContentLoaded', () => app.init());