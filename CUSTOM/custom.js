/* ==================== custom.js – OFFLINE DUMMY VERSION ==================== */
document.addEventListener("DOMContentLoaded", function () {
    /* ------------------------------------------------------------------ */
    /* 1. NAVIGATION: MOBILE MENU, SEARCH, PROFILE DROPDOWN, LOGOUT MODAL */
    /* ------------------------------------------------------------------ */
    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.getElementById('navLinks');
    const searchToggle = document.getElementById('searchToggle');
    const searchOverlay = document.getElementById('searchOverlay');
    const closeSearch = document.getElementById('closeSearch');
    const searchInput = document.getElementById('searchInput');
    const searchSuggestions = document.getElementById('searchSuggestions');
    const logoutModal = document.getElementById('logoutModal');
    const modalCancel = document.getElementById('modalCancel');
    const modalConfirm = document.getElementById('modalConfirm');

    // Close mobile menu on resize to desktop
    window.addEventListener('resize', () => {
        if (window.innerWidth >= 1024 && !navLinks.classList.contains('hidden')) {
            navLinks.classList.classList.add('hidden');
            const icon = menuToggle.querySelector('i');
            if (icon) icon.classList.replace('fa-times', 'fa-bars');
        }
    });

    // Search overlay
    if (searchToggle && searchOverlay && searchInput && searchSuggestions) {
        const showSearchOverlay = () => {
            searchOverlay.classList.remove('hidden');
            document.body.style.overflow = 'hidden';
            setTimeout(() => {
                const modal = searchOverlay.querySelector('.scale-95');
                if (modal) modal.classList.add('scale-100');
            }, 10);
            searchInput.focus();
            performSearch('');
        };
        const hideSearchOverlay = () => {
            const modal = searchOverlay.querySelector('.scale-100');
            if (modal) modal.classList.remove('scale-100');
            setTimeout(() => {
                searchOverlay.classList.add('hidden');
                document.body.style.overflow = '';
                searchSuggestions.innerHTML = '';
            }, 300);
        };
        searchToggle.addEventListener('click', (e) => {
            e.preventDefault();
            showSearchOverlay();
        });
        if (closeSearch) closeSearch.addEventListener('click', hideSearchOverlay);
        searchOverlay.addEventListener('click', (e) => {
            if (e.target === searchOverlay) hideSearchOverlay();
        });
        searchInput.addEventListener('input', (e) => performSearch(e.target.value));
        searchInput.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') hideSearchOverlay();
        });
    }

    // Profile dropdown & logout
    function isLoggedIn() {
        // For demo purposes - always return false since we removed backend
        return false;
    }

    function populateDropdown() {
        const dropdowns = document.querySelectorAll('.dropdown-content');
        // Always show login since we removed backend
        const content = `
            <a href="/login.html" class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Login/Signup</a>
        `;
        dropdowns.forEach(d => d.innerHTML = content);
    }

    window.showLogoutModal = () => logoutModal?.classList.remove('hidden');
    window.hideLogoutModal = () => logoutModal?.classList.add('hidden');

    if (modalCancel) modalCancel.addEventListener('click', hideLogoutModal);
    if (modalConfirm) modalConfirm.addEventListener('click', () => {
        // Just show toast since no backend
        hideLogoutModal();
        showToast('Logged out successfully', 'success');
    });

    populateDropdown();

    /* ------------------------------------------------------------------ */
    /* 2. TOASTIFY NOTIFICATION (CENTERED & BEAUTIFUL) */
    /* ------------------------------------------------------------------ */
    function showToast(message, type = 'success') {
        let background = '#10b981'; // green
        if (type === 'error') background = '#ef4444';
        if (type === 'warning') background = '#f59e0b';

        Toastify({
            text: message,
            duration: 3000,
            close: true,
            gravity: "center",
            position: "center",
            stopOnFocus: true,
            style: {
                background: background,
                borderRadius: "16px",
                padding: "18px 30px",
                fontSize: "17px",
                fontWeight: "bold",
                boxShadow: "0 10px 30px rgba(0,0,0,0.3)",
            }
        }).showToast();
    }

    /* ------------------------------------------------------------------ */
    /* 3. DUMMY PRODUCT DATA (REPLACED API) */
    /* ------------------------------------------------------------------ */
    const WHATSAPP_NUMBER = '9537999898';
    let productData = [];
    let currentCategory = 'all';

   const DUMMY_PRODUCTS = [
    {
        id: 1,
        title: "Custom Photo Print Cake",
        category: "custom",
        imageUrl: "https://www.marcbrown.in/admin/images/subcategory/7f1a99ecfa80c9c25a06df231296069a.jpg",
        oldPrices: [1500, 2800, 5400, 8000, 10600],
        newPrices: [1299, 2499, 4799, 7199, 9599],
        weights: ['0.5 kg', '1 kg', '2 kg', '3 kg', '4 kg'],
        discount: 14,
        isActive: true
    },
    {
        id: 2,
        title: "Personalized Name Cake",
        category: "custom",
        imageUrl: "https://caketoppersindia.com/cdn/shop/files/WhatsAppImage2024-06-26at6.15.47PM.jpg?v=1719406734&width=1445",
        oldPrices: [1300, 2500, 4900, 7300, 9700],
        newPrices: [1099, 2199, 4299, 6399, 8499],
        weights: ['0.5 kg', '1 kg', '2 kg', '3 kg', '4 kg'],
        discount: 15,
        isActive: true
    },
    {
        id: 3,
        title: "3D Character Cake",
        category: "custom",
        imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSGMItXLmgdylCzLsWkvgVArv-iCMzRcBOFIQ&s",
        oldPrices: [1800, 3500, 6900, 10300, 13700],
        newPrices: [1599, 3099, 6099, 9099, 12099],
        weights: ['0.5 kg', '1 kg', '2 kg', '3 kg', '4 kg'],
        discount: 11,
        isActive: true
    },
    {
        id: 4,
        title: "Number Shape Cake",
        category: "custom",
        imageUrl: "https://www.cakesworld.in/images/web/no_shape_2.jpg",
        oldPrices: [1600, 3100, 6100, 9100, 12100],
        newPrices: [1399, 2799, 5499, 8199, 10899],
        weights: ['0.5 kg', '1 kg', '2 kg', '3 kg', '4 kg'],
        discount: 13,
        isActive: true
    },
    {
        id: 5,
        title: "Heart Shape Cake",
        category: "custom",
        imageUrl: "https://static-assets-prod.fnp.com/images/pr/m/v300/valentine-s-heart-red-velvet-cake-eggless-half-kg.jpg",
        oldPrices: [1400, 2700, 5300, 7900, 10500],
        newPrices: [1199, 2399, 4699, 6999, 9299],
        weights: ['0.5 kg', '1 kg', '2 kg', '3 kg', '4 kg'],
        discount: 14,
        isActive: true
    },
    {
        id: 6,
        title: "Tiered Wedding Cake",
        category: "custom",
        imageUrl: "https://loveandcheesecake.com/cdn/shop/files/2tierweddingcake.jpg?v=1721113100&width=480",
        oldPrices: [2200, 4300, 8500, 12700, 16900],
        newPrices: [1999, 3899, 7699, 11499, 15299],
        weights: ['0.5 kg', '1 kg', '2 kg', '3 kg', '4 kg'],
        discount: 9,
        isActive: true
    },
    {
        id: 7,
        title: "Theme Birthday Cake",
        category: "custom",
        imageUrl: "https://bentocakesnoida.in/cdn/shop/files/2024_12_31_17_02_IMG_5329.jpg?v=1736683211&width={width}",
        oldPrices: [1700, 3300, 6500, 9700, 12900],
        newPrices: [1499, 2999, 5899, 8799, 11699],
        weights: ['0.5 kg', '1 kg', '2 kg', '3 kg', '4 kg'],
        discount: 12,
        isActive: true
    },
    {
        id: 8,
        title: "Flower Design Cake",
        category: "custom",
        imageUrl: "https://www.dpsainiflorist.com/wp-content/uploads/2020/12/6D21939E-0822-47FE-B423-D031D9B3EC1D.jpeg",
        oldPrices: [1550, 3000, 5900, 8800, 11700],
        newPrices: [1349, 2699, 5299, 7899, 10499],
        weights: ['0.5 kg', '1 kg', '2 kg', '3 kg', '4 kg'],
        discount: 13,
        isActive: true
    },
    {
        id: 9,
        title: "Anniversary Message Cake",
        category: "custom",
        imageUrl: "https://i.pinimg.com/736x/71/d5/5c/71d55cab09ad5add3d496fe9b390bcc4.jpg",
        oldPrices: [1450, 2800, 5500, 8200, 10900],
        newPrices: [1249, 2499, 4899, 7299, 9699],
        weights: ['0.5 kg', '1 kg', '2 kg', '3 kg', '4 kg'],
        discount: 14,
        isActive: true
    },
    {
        id: 10,
        title: "Buttercream Design Cake",
        category: "custom",
        imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRqkPIP9idtYHSRf73wvWYKWoBNk2FIxHqamA&s",
        oldPrices: [1900, 3700, 7300, 10900, 14500],
        newPrices: [1699, 3399, 6699, 9999, 13299],
        weights: ['0.5 kg', '1 kg', '2 kg', '3 kg', '4 kg'],
        discount: 11,
        isActive: true
    },
    {
        id: 11,
        title: "Fondant Art Cake",
        category: "custom",
        imageUrl: "https://cdn-efohi.nitrocdn.com/nzhjCTbLRQsVpZZpEWBzEjrDSwxMfKMK/assets/images/optimized/rev-45f6282/yummycake.in/wp-content/uploads/2025/04/art-lover-delight-cake.jpg",
        oldPrices: [2100, 4100, 8100, 12100, 16100],
        newPrices: [1899, 3799, 7499, 11199, 14899],
        weights: ['0.5 kg', '1 kg', '2 kg', '3 kg', '4 kg'],
        discount: 10,
        isActive: true
    },
    {
        id: 12,
        title: "Baby Shower Cake",
        category: "custom",
        imageUrl: "https://yummycake.in/wp-content/uploads/2024/09/Baby-Cake.jpg",
        oldPrices: [1750, 3400, 6700, 10000, 13300],
        newPrices: [1549, 3099, 6099, 9099, 12099],
        weights: ['0.5 kg', '1 kg', '2 kg', '3 kg', '4 kg'],
        discount: 11,
        isActive: true
    }
];

    // Transform dummy product to match expected format
    function transformDummyProduct(dummyProduct) {
        return {
            id: dummyProduct.id,
            name: dummyProduct.title,
            price: dummyProduct.newPrices && dummyProduct.newPrices.length > 0 ? dummyProduct.newPrices[0] : 0,
            originalPrice: dummyProduct.oldPrices && dummyProduct.oldPrices.length > 0 ? dummyProduct.oldPrices[0] : null,
            category: dummyProduct.category ? dummyProduct.category.toLowerCase().replace(/\s+/g, '-') : 'custom',
            image: dummyProduct.imageUrl || 'IMAGES/placeholder.jpg',
            weights: dummyProduct.weights || ['0.5 kg', '1 kg', '2 kg', '3 kg', '4 kg'],
            oldPrices: dummyProduct.oldPrices || [],
            newPrices: dummyProduct.newPrices || [],
            discount: dummyProduct.discount || 0,
            isActive: dummyProduct.isActive !== false
        };
    }

    function calculateDiscountPercentage(originalPrice, sellingPrice) {
        if (!originalPrice || originalPrice <= sellingPrice) return 0;
        return Math.round(((originalPrice - sellingPrice) / originalPrice) * 100);
    }

    /* ------------------------------------------------------------------ */
    /* 4. RENDER PRODUCTS */
    /* ------------------------------------------------------------------ */
    function renderProducts(products) {
        const grid = document.getElementById('product-grid');
        if (!grid) {
            console.error('Product grid element not found');
            return;
        }

        if (products.length === 0) {
            grid.innerHTML = `
                <div class="col-span-full text-center py-12">
                    <p class="text-gray-500 text-lg">No products found</p>
                    <p class="text-gray-400 mt-2">Try selecting a different category</p>
                </div>
            `;
            return;
        }

        const cardsHTML = products.map(product => createProductCard(product)).join('');
        grid.innerHTML = cardsHTML;
        markWishlistedItems(); // Heart red after render
    }

    function createProductCard(product) {
        const discountPercent = calculateDiscountPercentage(product.originalPrice, product.price);
        const weightOptions = ['0.5 kg', '1 kg', '2 kg', '3 kg', '4 kg'];

        return `
            <div class="bg-white rounded-lg shadow-md overflow-hidden relative hover:shadow-lg transition-shadow duration-300 product-card" data-product-id="${product.id}">
                ${discountPercent > 0 ? `
                    <div class="absolute top-3 left-3 bg-red-500 text-white px-3 py-1 rounded-full text-xs font-bold z-10">
                        ${discountPercent}% OFF
                    </div>
                ` : ''}
                <button class="absolute top-3 right-3 bg-white rounded-full p-2 shadow-md wishlist-btn z-10"
                        data-id="${product.id}"
                        data-type="CUSTOMIZE_CAKE"
                        onclick="event.stopPropagation(); toggleWishlist(this, ${product.id})">
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                              d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z">
                        </path>
                    </svg>
                </button>
                <div class="cursor-pointer" onclick="handleProductClick(${product.id})">
                    <img src="${product.image}" alt="${product.name}" class="w-full h-64 object-cover">
                </div>
                <div class="p-6">
                    <h3 class="font-semibold text-gray-800 mb-3 text-lg line-clamp-2 cursor-pointer" onclick="handleProductClick(${product.id})">${product.name}</h3>
                    <div class="flex items-center justify-between mb-4">
                        <div class="flex items-center">
                            <span class="text-xl font-bold text-gray-900 product-price">₹ ${product.price}</span>
                            ${product.originalPrice ? `
                                <span class="text-sm text-gray-500 line-through ml-2 product-original-price">₹ ${product.originalPrice}</span>
                            ` : ''}
                        </div>
                        <div class="relative">
                            <select class="weight-selector border border-gray-300 rounded-md px-2 py-1 text-sm focus:outline-none focus:ring-1 focus:ring-primary"
                                    onchange="updateProductPrice(this, ${product.id})">
                                ${weightOptions.map((weight, index) => `
                                    <option value="${weight}" ${index === 0 ? 'selected' : ''}>${weight}</option>
                                `).join('')}
                            </select>
                        </div>
                    </div>
                    <div class="flex gap-2">
                        <button onclick="orderOnWhatsApp('${JSON.stringify(product).replace(/"/g, '&quot;')}', event)"
                                class="flex-1 bg-green-500 hover:bg-green-600 text-white font-semibold py-2 px-4 rounded-lg flex items-center justify-center gap-2 whatsapp-btn text-sm">
                            WhatsApp
                        </button>
                        <button onclick="openModal()"
                                class="flex-1 bg-primary hover:bg-secondary text-white font-semibold py-2 px-4 rounded-lg flex items-center justify-center gap-1 customize-btn text-sm">
                            Customise
                        </button>
                    </div>
                </div>
            </div>
        `;
    }

    function updateProductPrice(selectElement, productId) {
        const selectedWeight = selectElement.value;
        const productCard = selectElement.closest('.product-card');
        const priceElement = productCard.querySelector('.product-price');
        const originalPriceElement = productCard.querySelector('.product-original-price');
        const discountBadge = productCard.querySelector('.bg-red-500');
        const product = productData.find(p => p.id === productId);
        if (!product) return;

        const weightMultipliers = { '0.5 kg': 0.5, '1 kg': 1, '2 kg': 2, '3 kg': 3, '4 kg': 4 };
        const multiplier = weightMultipliers[selectedWeight] || 1;
        const newPrice = Math.round(product.price * multiplier);
        const newOriginalPrice = product.originalPrice ? Math.round(product.originalPrice * multiplier) : null;

        priceElement.textContent = `₹ ${newPrice}`;
        if (originalPriceElement && newOriginalPrice) {
            originalPriceElement.textContent = `₹ ${newOriginalPrice}`;
        } else if (originalPriceElement) {
            originalPriceElement.style.display = 'none';
        }
        if (discountBadge && newOriginalPrice) {
            const newDiscountPercent = calculateDiscountPercentage(newOriginalPrice, newPrice);
            discountBadge.textContent = newDiscountPercent > 0 ? `${newDiscountPercent}% OFF` : '';
            discountBadge.style.display = newDiscountPercent > 0 ? 'block' : 'none';
        }

        product.currentPrice = newPrice;
        product.currentWeight = selectedWeight;
        product.currentOriginalPrice = newOriginalPrice;
    }

    function updateProducts() {
        let products = [...productData];
        if (currentCategory !== 'all') {
            products = products.filter(p => p.category === currentCategory);
        }
        renderProducts(products);
    }

    /* ------------------------------------------------------------------ */
    /* 5. SIMPLE WISHLIST (LOCALSTORAGE BASED - OFFLINE) */
    /* ------------------------------------------------------------------ */
    function getWishlist() {
        try {
            const wishlist = localStorage.getItem('wishlist');
            return wishlist ? JSON.parse(wishlist) : [];
        } catch {
            return [];
        }
    }

    function saveWishlist(wishlist) {
        localStorage.setItem('wishlist', JSON.stringify(wishlist));
        updateWishlistCount();
    }

    function updateWishlistCount() {
        const countElements = document.querySelectorAll('.wishlist-count');
        const wishlist = getWishlist();
        const count = wishlist.length;
        countElements.forEach(el => {
            el.textContent = count;
            el.style.display = count > 0 ? 'flex' : 'none';
        });
    }

    function toggleWishlist(btn, productId) {
        event.stopPropagation();
        
        // For demo, just toggle locally
        const wishlist = getWishlist();
        const isInWishlist = wishlist.some(item => item.id === productId);
        
        if (isInWishlist) {
            // Remove from wishlist
            const newWishlist = wishlist.filter(item => item.id !== productId);
            saveWishlist(newWishlist);
            btn.classList.remove('active');
            btn.querySelector('svg').innerHTML = '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path>';
            showToast('Removed from wishlist', 'success');
        } else {
            // Add to wishlist
            const product = productData.find(p => p.id === productId);
            if (product) {
                wishlist.push({
                    id: productId,
                    name: product.name,
                    price: product.price,
                    image: product.image,
                    type: 'CUSTOMIZE_CAKE'
                });
                saveWishlist(wishlist);
                btn.classList.add('active');
                btn.querySelector('svg').innerHTML = '<path fill="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path>';
                showToast('Added to wishlist', 'success');
            }
        }
    }

    function markWishlistedItems() {
        const wishlist = getWishlist();
        
        // Clear all hearts first
        document.querySelectorAll('.wishlist-btn').forEach(btn => {
            btn.classList.remove('active');
            const icon = btn.querySelector('svg');
            if (icon) {
                icon.innerHTML = '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path>';
            }
        });

        // Mark wishlisted items
        wishlist.forEach(item => {
            const btn = document.querySelector(`.wishlist-btn[data-id="${item.id}"]`);
            if (btn) {
                btn.classList.add('active');
                const icon = btn.querySelector('svg');
                if (icon) {
                    icon.innerHTML = '<path fill="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path>';
                }
            }
        });

        updateWishlistCount();
    }

    function handleProductClick(productId) {
        const product = productData.find(p => p.id === productId);
        if (product) orderOnWhatsApp(product, new Event('click'));
    }

    function openModal() {
        const modal = document.getElementById('customize-modal');
        if (modal) modal.classList.remove('hidden');
    }

    function closeModal() {
        const modal = document.getElementById('customize-modal');
        if (modal) modal.classList.add('hidden');
        const form = document.getElementById('customize-form');
        if (form) form.reset();
    }

    async function orderOnWhatsApp(productInput, event) {
        event.preventDefault();
        event.stopPropagation();
        const product = typeof productInput === 'string' ? JSON.parse(productInput) : productInput;
        const fullImageURL = product.image;
        const currentPrice = product.currentPrice || product.price;
        const currentWeight = product.currentWeight || '1 kg';
        const currentOriginalPrice = product.currentOriginalPrice || product.originalPrice;

        const baseMessage = `Hello! I would like to order:\n\n` +
                          ` ${product.name}\n` +
                          ` Weight: ${currentWeight}\n` +
                          ` Price: ₹${currentPrice}\n` +
                          `${currentOriginalPrice ? ` Original Price: ₹${currentOriginalPrice}\n` : ''}` +
                          `\nPlease help me customize this cake. Thank you!`;

        if (navigator.share) {
            try {
                const response = await fetch(fullImageURL);
                if (!response.ok) throw new Error('Failed to fetch image');
                const blob = await response.blob();
                const imageFile = new File([blob], `${product.name.replace(/\s+/g, '_')}.jpg`, { type: blob.type });
                const shareData = { title: 'Order Custom Cake', text: baseMessage, files: [imageFile] };
                if (navigator.canShare && navigator.canShare(shareData)) {
                    await navigator.share(shareData);
                    return;
                } else {
                    await navigator.share({ title: 'Order Custom Cake', text: baseMessage + `\n\nView product image: ${fullImageURL}` });
                    return;
                }
            } catch (error) { console.warn('Web Share failed:', error); }
        }

        const fallbackMessage = baseMessage + `\n\nView/Download Product Image: ${fullImageURL}`;
        const encodedMessage = encodeURIComponent(fallbackMessage);
        window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`, '_blank');
    }

    function performSearch(query) {
        const suggestions = document.getElementById('searchSuggestions');
        if (!suggestions) return;
        if (query.length === 0) {
            suggestions.innerHTML = '<p class="text-xs text-gray-500 p-2">Start typing to see suggestions...</p>';
            return;
        }
        const filtered = productData.filter(product =>
            product.name.toLowerCase().includes(query.toLowerCase()) ||
            (product.category && product.category.toLowerCase().includes(query.toLowerCase()))
        ).slice(0, 5);
        suggestions.innerHTML = '';
        if (filtered.length === 0) {
            suggestions.innerHTML = '<p class="text-xs text-gray-500 p-2">No products found.</p>';
            return;
        }
        filtered.forEach(product => {
            const a = document.createElement('a');
            a.href = `/product-details.html?id=${product.id}`;
            a.className = 'flex items-center p-3 border-b border-gray-100 hover:bg-gray-50 transition-colors text-sm';
            a.innerHTML = `
                <i class="fas fa-search text-primary mr-3"></i>
                <div class="flex-1 min-w-0">
                    <div class="font-medium text-gray-900 truncate">${product.name}</div>
                    <div class="text-xs text-gray-500 truncate">${product.category || 'Cakes'}</div>
                </div>
            `;
            a.addEventListener('click', () => {
                hideSearchOverlay();
            });
            suggestions.appendChild(a);
        });
    }

    const filterBtn = document.getElementById('cakeFilterBtn');
    const filterOptions = document.getElementById('filterOptions');
    const options = document.querySelectorAll('.option');
    const selectedOption = document.getElementById('selectedOption');

    if (filterBtn && filterOptions) {
        filterBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            filterOptions.classList.toggle('hidden');
        });
        options.forEach(option => {
            option.addEventListener('click', (e) => {
                e.stopPropagation();
                const value = option.dataset.value;
                const text = option.textContent.trim();
                if (selectedOption) selectedOption.textContent = text;
                currentCategory = value;
                updateProducts();
                filterOptions.classList.add('hidden');
            });
        });
        document.addEventListener('click', () => filterOptions.classList.add('hidden'));
    }

    const form = document.getElementById('customize-form');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const flavour = document.getElementById('flavour').value;
            const size = document.getElementById('size').value;
            const addons = document.getElementById('addons').value;
            let details = '';
            if (flavour) details += `Flavour: ${flavour}\n`;
            if (size) details += `Size: ${size}\n`;
            if (addons) details += `Add-ons: ${addons}\n`;
            const message = `Hello! I would like to order a custom cake.\n\nCustom Cake Details:\n${details}\nPlease help me customize this cake. Thank you!`;
            window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, "_blank");
            closeModal();
        });
    }

    const closeModalBtn = document.getElementById('close-modal');
    if (closeModalBtn) closeModalBtn.addEventListener('click', closeModal);

    /* ------------------------------------------------------------------ */
    /* 6. INITIALIZE EVERYTHING */
    /* ------------------------------------------------------------------ */
    function initializeProducts() {
        try {
            console.log('Loading dummy products...');
            productData = DUMMY_PRODUCTS
                .filter(product => product.isActive !== false)
                .map(transformDummyProduct);
            console.log('Products loaded:', productData.length);
            updateProducts();
            markWishlistedItems();
        } catch (error) {
            console.error('Failed to initialize products:', error);
            productData = [];
            updateProducts();
            showToast('Failed to load products', 'error');
        }
    }

    // Start everything
    initializeProducts();

    // Global exports
    window.initializeProducts = initializeProducts;
    window.performSearch = performSearch;
    window.orderOnWhatsApp = orderOnWhatsApp;
    window.toggleWishlist = toggleWishlist;
    window.handleProductClick = handleProductClick;
    window.openModal = openModal;
    window.closeModal = closeModal;
    window.updateProducts = updateProducts;
    window.renderProducts = renderProducts;
    window.updateProductPrice = updateProductPrice;
    window.calculateDiscountPercentage = calculateDiscountPercentage;
});