 const products = [
            {
                id: 1,
                title: "Hoodie Oversize Heavyweight",
                category: "hombre",
                type: "top",
                price: 799,
                tag: "Bestseller",
                sizes: ["S", "M", "L", "XL"],
                image: "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&q=80&w=600"
            },
            {
                id: 2,
                title: "Chamarra Puffer Cyberpunk",
                category: "hombre",
                type: "top",
                price: 1299,
                tag: "Nuevo",
                sizes: ["M", "L", "XL"],
                image: "https://images.unsplash.com/photo-1548883354-7622d03aca27?auto=format&fit=crop&q=80&w=600"
            },
            {
                id: 3,
                title: "Pantalón Cargo Wide Leg",
                category: "mujer",
                type: "bottom",
                price: 849,
                tag: "Tendencia",
                sizes: ["XS", "S", "M", "L"],
                image: "https://images.unsplash.com/photo-1517445312882-bc9910d016b7?auto=format&fit=crop&q=80&w=600"
            },
            {
                id: 4,
                title: "Crop Top Deportivo Seamless",
                category: "mujer",
                type: "top",
                price: 349,
                tag: "Esencial",
                sizes: ["S", "M"],
                image: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&q=80&w=600"
            },
            {
                id: 5,
                title: "Sudadera Tie-Dye Acid Wash",
                category: "juvenil",
                type: "top",
                price: 699,
                tag: "Edición Limitada",
                sizes: ["S", "M", "L"],
                image: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&q=80&w=600"
            },
            {
                id: 6,
                title: "Playera Graphic Street Art",
                category: "juvenil",
                type: "top",
                price: 399,
                tag: "Popular",
                sizes: ["S", "M", "L", "XL"],
                image: "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&q=80&w=600"
            },
            {
                id: 7,
                title: "Gorra Snapback Urban Fit",
                category: "accesorios",
                type: "accessory",
                price: 299,
                tag: "Accesorio",
                sizes: ["Única"],
                image: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&q=80&w=600"
            },
            {
                id: 8,
                title: "Mochila Utilitaria Tactical",
                category: "accesorios",
                type: "accessory",
                price: 999,
                tag: "Nuevo",
                sizes: ["Única"],
                image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&q=80&w=600"
            },
            {
                id: 9,
                title: "Jogger Pant Negro Matte",
                category: "hombre",
                type: "bottom",
                price: 649,
                tag: "Básico",
                sizes: ["S", "M", "L", "XL"],
                image: "https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?auto=format&fit=crop&q=80&w=600"
            },
            {
                id: 10,
                title: "Sombrero de paja",
                category: "accesorios",
                type: "accessory",
                price: 632,
                tag: "Top",
                sizes: ["Única"],
                image: "https://lintal.mx/wp-content/uploads/2024/07/618IBZhpSL._AC_UY1000_.jpg"
            },
             {
                id: 11,
                title: "Gorra Gakuran",
                category: "accesorios",
                type: "accessory",
                price: 360,
                tag: "Nuevo",
                sizes: ["S", "M", "L"],
                image: "https://i5-mx.walmartimages.com/asr/046fc279-b179-4244-9e14-133a09eb245c.22d03352c41141729f5d19c549c00d54.jpeg?odnHeight=640&odnWidth=640&odnBg=FFFFFF"
            },
             {
                id: 12,
                title: "Formal Pant Fit Slim",
                category: "hombre",
                type: "bottom",
                price: 499,
                tag: "Semiformal",
                sizes: ["S", "M", "L", "XL"],
                image: "https://www.cyamoda.com/on/demandware.static/-/Sites-siteCatalog_cya_mx/default/dw4b654023/images/storage2024/3116829_B.jpg"
            },
        ];

        /* ESTADO GLOBAL DE LA APLICACIÓN */
        let cart = [];
        let activeCategory = 'todos';
        let selectedSizes = {};

        /* EVENTO DE INICIALIZACIÓN */
        document.addEventListener('DOMContentLoaded', () => {
            renderProducts(products);
            initOutfitBuilder();
            checkMobileView();
            window.addEventListener('resize', checkMobileView);
        });

        /* MOSTRAR O OCULTAR BUSCADOR MÓVIL SEGÚN ANCHO DE PANTALLA */
        function checkMobileView() {
            const mobileSearch = document.getElementById('mobileSearchWrap');
            if (window.innerWidth <= 768) {
                mobileSearch.style.display = 'block';
            } else {
                mobileSearch.style.display = 'none';
            }
        }

        /* RENDERIZADO DEL CATÁLOGO DE PRODUCTOS */
        function renderProducts(items) {
            const grid = document.getElementById('productsGrid');
            grid.innerHTML = '';

            if (items.length === 0) {
                grid.innerHTML = `
                    <div style="grid-column: 1/-1; text-align: center; padding: 40px; color: var(--text-muted);">
                        <i class="fa-solid fa-shirt" style="font-size: 2rem; margin-bottom: 10px;"></i>
                        <p>No se encontraron prendas con estos criterios de búsqueda.</p>
                    </div>`;
                return;
            }

            items.forEach(product => {
                const selectedSize = selectedSizes[product.id] || product.sizes[0];
                
                const card = document.createElement('article');
                card.className = 'product-card';
                card.innerHTML = `
                    <div class="product-image-wrap">
                        <img class="product-img" src="${product.image}" alt="${product.title}" loading="lazy">
                        <span class="product-tag">${product.tag}</span>
                    </div>
                    <div class="product-info">
                        <span class="product-cat">${product.category}</span>
                        <h3 class="product-title">${product.title}</h3>
                        <div class="product-price">$${product.price} MXN</div>
                        
                        <!-- Selector de Tallas -->
                        <div class="size-selector">
                            ${product.sizes.map(size => `
                                <button class="size-btn ${size === selectedSize ? 'selected' : ''}" 
                                        onclick="selectSize(${product.id}, '${size}')">${size}</button>
                            `).join('')}
                        </div>

                        <button class="btn-add-cart" onclick="addToCart(${product.id})">
                            <i class="fa-solid fa-cart-plus"></i> Añadir Al Carrito
                        </button>
                    </div>
                `;
                grid.appendChild(card);
            });
        }

        /* SELECCIÓN DE TALLA */
        function selectSize(productId, size) {
            selectedSizes[productId] = size;
            filterProducts(); // Vuelve a renderizar para actualizar el botón de la talla activa
        }

        /* FILTRADO POR CATEGORÍA */
        function filterCategory(category) {
            activeCategory = category;
            
            // Actualizar clase 'active' en botones
            const buttons = document.querySelectorAll('.filter-btn');
            buttons.forEach(btn => {
                if(btn.innerText.toLowerCase() === category || (category === 'todos' && btn.innerText.toLowerCase() === 'todos')) {
                    btn.classList.add('active');
                } else {
                    btn.classList.remove('active');
                }
            });

            // Actualizar links de navegación
            const navs = document.querySelectorAll('.nav-link');
            navs.forEach(nav => {
                if(nav.innerText.toLowerCase() === category) {
                    nav.classList.add('active');
                } else {
                    nav.classList.remove('active');
                }
            });

            filterProducts();
        }

        /* LÓGICA DE BÚSQUEDA Y FILTRADO COMBINADO */
        function handleSearch() {
            filterProducts();
        }

        function handleSearchMobile() {
            filterProducts(true);
        }

        function filterProducts(isMobile = false) {
            const query = (isMobile 
                ? document.getElementById('searchInputMobile').value 
                : document.getElementById('searchInput').value).toLowerCase().trim();

            const filtered = products.filter(p => {
                const matchesCategory = activeCategory === 'todos' || p.category === activeCategory;
                const matchesSearch = p.title.toLowerCase().includes(query) || p.category.toLowerCase().includes(query);
                return matchesCategory && matchesSearch;
            });

            renderProducts(filtered);
        }

        /* GESTIÓN DEL CARRITO DE COMPRAS */
        function addToCart(productId, customSize = null) {
            const product = products.find(p => p.id === productId);
            const size = customSize || selectedSizes[productId] || product.sizes[0];

            const existingIndex = cart.findIndex(item => item.id === productId && item.size === size);

            if (existingIndex > -1) {
                cart[existingIndex].quantity += 1;
            } else {
                cart.push({
                    ...product,
                    size: size,
                    quantity: 1
                });
            }

            updateCartUI();
            showToast(`Añadido: ${product.title} (Talla ${size})`);
        }

        function removeFromCart(index) {
            cart.splice(index, 1);
            updateCartUI();
        }

        function updateCartUI() {
            const cartBody = document.getElementById('cartBody');
            const cartCount = document.getElementById('cartCount');
            const cartSubtotal = document.getElementById('cartSubtotal');
            const cartTotal = document.getElementById('cartTotal');

            // Total de productos
            const totalQty = cart.reduce((sum, item) => sum + item.quantity, 0);
            cartCount.innerText = totalQty;

            // Limpiar render
            cartBody.innerHTML = '';

            if (cart.length === 0) {
                cartBody.innerHTML = `
                    <div style="text-align:center; padding: 40px; color: var(--text-muted);">
                        <i class="fa-solid fa-bag-shopping" style="font-size: 2.5rem; margin-bottom: 10px;"></i>
                        <p>Tu carrito está vacío</p>
                    </div>`;
                cartSubtotal.innerText = '$0 MXN';
                cartTotal.innerText = '$0 MXN';
                return;
            }

            let subtotal = 0;

            cart.forEach((item, index) => {
                subtotal += item.price * item.quantity;
                const itemEl = document.createElement('div');
                itemEl.className = 'cart-item';
                itemEl.innerHTML = `
                    <img src="${item.image}" class="cart-item-img" alt="${item.title}">
                    <div class="cart-item-details">
                        <div class="cart-item-title">${item.title}</div>
                        <div class="cart-item-meta">Talla: ${item.size} | Cantidad: ${item.quantity}</div>
                        <div class="cart-item-price">$${item.price * item.quantity} MXN</div>
                    </div>
                    <button class="cart-item-remove" onclick="removeFromCart(${index})">
                        <i class="fa-solid fa-trash-can"></i>
                    </button>
                `;
                cartBody.appendChild(itemEl);
            });

            cartSubtotal.innerText = `$${subtotal} MXN`;
            cartTotal.innerText = `$${subtotal} MXN`;
        }

        function toggleCart() {
            document.getElementById('cartDrawer').classList.toggle('open');
            document.getElementById('cartOverlay').classList.toggle('open');
        }

        function toggleMobileMenu() {
            const menu = document.getElementById('navLinks');
            const icon = document.getElementById('menuIcon');
            menu.classList.toggle('open');
            
            if(menu.classList.contains('open')) {
                icon.className = 'fa-solid fa-xmark';
            } else {
                icon.className = 'fa-solid fa-bars';
            }
        }

        /* LÓGICA DE LA SECCIÓN "ARMA TU OUTFIT" */
        function initOutfitBuilder() {
            const topSelect = document.getElementById('outfitTop');
            const bottomSelect = document.getElementById('outfitBottom');
            const accSelect = document.getElementById('outfitAccessory');

            const tops = products.filter(p => p.type === 'top');
            const bottoms = products.filter(p => p.type === 'bottom');
            const accessories = products.filter(p => p.type === 'accessory');

            tops.forEach(p => topSelect.add(new Option(`${p.title} - $${p.price}`, p.id)));
            bottoms.forEach(p => bottomSelect.add(new Option(`${p.title} - $${p.price}`, p.id)));
            accessories.forEach(p => accSelect.add(new Option(`${p.title} - $${p.price}`, p.id)));

            updateOutfitPreview();
        }

        function updateOutfitPreview() {
            const topId = parseInt(document.getElementById('outfitTop').value);
            const bottomId = parseInt(document.getElementById('outfitBottom').value);
            const accId = parseInt(document.getElementById('outfitAccessory').value);

            const top = products.find(p => p.id === topId);
            const bottom = products.find(p => p.id === bottomId);
            const acc = products.find(p => p.id === accId);

            document.getElementById('imgOutfitTop').src = top.image;
            document.getElementById('imgOutfitBottom').src = bottom.image;
            document.getElementById('imgOutfitAccessory').src = acc.image;

            const total = top.price + bottom.price + acc.price;
            document.getElementById('outfitTotalPrice').innerText = `$${total} MXN`;
        }

        function addOutfitToCart() {
            const topId = parseInt(document.getElementById('outfitTop').value);
            const bottomId = parseInt(document.getElementById('outfitBottom').value);
            const accId = parseInt(document.getElementById('outfitAccessory').value);

            addToCart(topId);
            addToCart(bottomId);
            addToCart(accId);

            toggleCart();
            showToast("¡Outfit completo agregado al carrito!");
        }

        /* NOTIFICACIONES TOAST */
        function showToast(message) {
            const toast = document.getElementById('toast');
            document.getElementById('toastMsg').innerText = message;
            toast.classList.add('show');
            
            setTimeout(() => {
                toast.classList.remove('show');
            }, 3000);
        }

        /* CHECKOUT PROCESO SIMULADO */
        function checkout() {
            if (cart.length === 0) return;
            showToast("¡Gracias por tu compra en ZipperFingers!");
            cart = [];
            updateCartUI();
            toggleCart();
        }