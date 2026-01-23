/* ==================== sideby.js – FINAL UPGRADED VERSION (2025) – BACKEND WISHLIST + TOASTIFY ==================== */
document.addEventListener("DOMContentLoaded", async function () {

    /* ===================================================================
       1. NAVIGATION & UI (UNCHANGED - SAB KUCH WAHI)
       =================================================================== */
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
    const seeOurMenuBtn = document.getElementById('seeOurMenuBtn');
    const closeMobileSidebar = document.getElementById('closeMobileSidebar');
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('overlay');

    // Mobile Menu Toggle
    window.addEventListener('resize', () => {
        if (window.innerWidth >= 1024 && !navLinks.classList.contains('hidden')) {
            navLinks.classList.add('hidden');
            const icon = menuToggle.querySelector('i');
            if (icon) icon.classList.replace('fa-times', 'fa-bars');
        }
    });

    // Search Overlay
    if (searchToggle && searchOverlay && searchInput && searchSuggestions) {
        const showSearchOverlay = () => {
            searchOverlay.classList.remove('hidden');
            document.body.style.overflow = 'hidden';
            setTimeout(() => searchOverlay.querySelector('.scale-95')?.classList.add('scale-100'), 10);
            searchInput.focus();
            performSearch('');
        };
        const hideSearchOverlay = () => {
            searchOverlay.querySelector('.scale-100')?.classList.remove('scale-100');
            setTimeout(() => {
                searchOverlay.classList.add('hidden');
                document.body.style.overflow = '';
                searchSuggestions.innerHTML = '';
            }, 300);
        };
        searchToggle.addEventListener('click', e => { e.preventDefault(); showSearchOverlay(); });
        closeSearch?.addEventListener('click', hideSearchOverlay);
        searchOverlay.addEventListener('click', e => e.target === searchOverlay && hideSearchOverlay());
        searchInput.addEventListener('input', e => performSearch(e.target.value));
        searchInput.addEventListener('keydown', e => e.key === 'Escape' && hideSearchOverlay());
    }

    // Profile & Logout
    function isLoggedIn() {
        const s = localStorage.getItem('userSession');
        if (!s) return false;
        try { return Date.now() < JSON.parse(s).expiry; } catch { localStorage.removeItem('userSession'); return false; }
    }
    function populateDropdown() {
        document.querySelectorAll('.dropdown-content').forEach(d => {
            d.innerHTML = isLoggedIn()
                ? `<a href="/profile.html" class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">My Profile</a>
                   <a href="#" onclick="showLogoutModal(); return false;" class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Logout</a>`
                : `<a href="/login.html" class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Login/Signup</a>`;
        });
    }
    window.showLogoutModal = () => logoutModal?.classList.remove('hidden');
    window.hideLogoutModal = () => logoutModal?.classList.add('hidden');
    modalCancel?.addEventListener('click', hideLogoutModal);
    modalConfirm?.addEventListener('click', () => {
        localStorage.removeItem('userSession');
        populateDropdown();
        hideLogoutModal();
        // showToast('Logged out successfully', 'success');
       
    });
    populateDropdown();

    // Mobile Sidebar
    if (seeOurMenuBtn && sidebar && overlay && closeMobileSidebar) {
        const open = () => {
            sidebar.classList.remove('-translate-x-full');
            overlay.classList.remove('hidden').add('overlay-open');
            document.body.style.overflow = 'hidden';
        };
        const close = () => {
            sidebar.classList.add('-translate-x-full');
            overlay.classList.add('hidden').remove('overlay-open');
            document.body.style.overflow = '';
        };
        seeOurMenuBtn.addEventListener('click', open);
        closeMobileSidebar.addEventListener('click', close);
        overlay.addEventListener('click', close);
    }

    /* ===================================================================
       2. TOASTIFY NOTIFICATION (CENTERED & BEAUTIFUL)
       =================================================================== */
    function showToast(msg, type = 'success') {
        let background = '#10b981'; // green
        if (type === 'error') background = '#ef4444';
        if (type === 'warning') background = '#f59e0b';

        Toastify({
            text: msg,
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

    /* ===================================================================
       3. PRODUCTS + FILTERING (BACKEND WISHLIST READY)
       =================================================================== */
    const API_BASE = 'http://localhost:8082';
    const API_SNACKS = `${API_BASE}/api/v1/snacks/get-all-snacks`;
    const ADD_TO_CART_URL = `${API_BASE}/api/cart/add-cart-items`;
    
    let allProducts = [];

    const categoryMapping = {
        'all': null,
        'snacks': ['patties', 'Patties'],
        'cheesecake-jars': ['cheesecake jar', 'Cheesecake Jar'],
        'brownie': ['brownie', 'Brownie'],
        'cookies': ['cookies', 'Cookies'],
        'croissant': ['croissant', 'Croissant'],
        'donuts': ['donut', 'Donut', 'donuts', 'Donuts'],
        'bombolonis': ['bombolonis','Bombolonis','Bomboloni'],
        'cupcakes': ['cupcake', 'Cupcake', 'cupcakes', 'Cupcakes']
    };

    const categories = {
        'all': { name: 'All Products', icon: 'fas fa-th-large' },
        'snacks': { name: 'Snacks', icon: 'fas fa-utensils' },
        'cheesecake-jars': { name: 'Cheesecake Jars', icon: 'fas fa-jar' },
        'brownie': { name: 'Brownie', icon: 'fas fa-square' },
        'cookies': { name: 'Cookies', icon: 'fas fa-cookie-bite' },
        'croissant': { name: 'Croissant', icon: 'fas fa-bread-slice' },
        'donuts': { name: 'Donuts', icon: 'fas fa-circle' },
        'bombolonis': { name: 'Bombolonis', icon: 'fas fa-gem' },
        'cupcakes': { name: 'Cupcakes', icon: 'fas fa-birthday-cake' }
    };

    function getImageUrl(path) {
        if (!path) return 'https://via.placeholder.com/400x300?text=No+Image';
        if (path.startsWith('http')) return path;
        if (path.startsWith('/')) return `${API_BASE}${path}`;
        return `http://localhost:8082${path}`;
    }

    function extractSnackId(url) {
        return url?.match(/\/(\d+)\/image/) ? parseInt(url.match(/\/(\d+)\/image/)[1], 10) : null;
    }

    async function addToCart(p, qty = 1) {
        if (!window.apiService) return showToast('Cart service not ready', 'error');
        const userId = window.apiService.getUserId();
        if (!userId) return showToast('Please login', 'error'), setTimeout(() => location.href = '/login.html', 1500);

        const snackId = extractSnackId(p.productImageUrl);
        if (!snackId) return showToast('Invalid product', 'error');

        try {
            const res = await fetch(ADD_TO_CART_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ 
                    userId: Number(userId), 
                    snackId, 
                    quantity: qty, 
                    size: "Pack of 6", 
                    addonIds: [], 
                    itemType: "SNACK" 
                })
            });
            if (!res.ok) throw new Error(await res.text());
            showToast(`${p.productName} ×${qty} added!`, 'success');
            window.apiService.updateGlobalCounts?.();
        } catch { showToast('Failed to add', 'error'); }
    }

    // ==================== BACKEND WISHLIST ====================

    async function toggleWishlist(btn, product) {
        event.stopPropagation();

        if (!window.apiService?.getUserId()) {
            showToast("Please login to add to wishlist", "warning");
            setTimeout(() => window.location.href = '/login.html', 1500);
            return;
        }

        const snackId = extractSnackId(product.productImageUrl);
        if (!snackId) return showToast('Invalid product', 'error');

        const isActive = btn.querySelector('i').classList.contains('fas');

        try {
            if (isActive) {
                const wishlistItemId = btn.dataset.wid;
                if (wishlistItemId) {
                    await window.apiService.removeFromWishlist(wishlistItemId, 'SNACK');
                    btn.querySelector('i').classList.remove('fas', 'text-red-500');
                    btn.querySelector('i').classList.add('far');
                    btn.dataset.wid = '';
                    showToast('Removed from wishlist', 'success');
                }
            } else {
                // ← YEHI FINAL FIX
                const res = await fetch(`${window.apiService.baseUrl}/wishlist/add-to-wishlist`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        userId: window.apiService.getUserId(),
                        snackId: Number(snackId),   // ← snackId bhej raha hai
                        itemType: 'SNACK'
                    })
                });

                if (!res.ok) {
                    const err = await res.text();
                    throw new Error(err);
                }

                const data = await res.json();
                btn.querySelector('i').classList.remove('far');
                btn.querySelector('i').classList.add('fas', 'text-red-500');
                showToast('Added to wishlist', 'success');

                if (data.wishlistItemId) {
                    btn.dataset.wid = data.wishlistItemId;
                }
            }
            await window.apiService.updateWishlistCount();
        } catch (err) {
            console.error('Wishlist error:', err);
            showToast('Failed to update wishlist', 'error');
        }
    }

    async function markWishlistedItems() {
        if (!window.apiService?.getUserId()) return;

        try {
            const wishlist = await window.apiService.getWishlist();

            // Clear all hearts first
            document.querySelectorAll('.wishlist-btn, .add-to-wishlist').forEach(btn => {
                btn.classList.remove('active');
                const icon = btn.querySelector('i') || btn.querySelector('svg');
                if (icon) {
                    icon.classList.remove('fas', 'text-red-500');
                    icon.classList.add('far');
                    if (icon.tagName === 'svg') {
                        icon.innerHTML = '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path>';
                    }
                }
                delete btn.dataset.wid;
            });

            // Mark correct ones
            wishlist.forEach(item => {
                let selector = '';
                if (item.itemType === 'CUSTOMIZE_CAKE' && item.customizeCakeId) {
                    selector = `.wishlist-btn[data-id="${item.customizeCakeId}"][data-type="CUSTOMIZE_CAKE"]`;
                } else if (item.itemType === 'SNACK' && item.snackId) {
                    selector = `.add-to-wishlist[data-id="${item.snackId}"][data-type="SNACK"]`;
                } else if (item.itemType === 'PRODUCT' && item.productId) {
                    selector = `.wishlist-btn[data-id="${item.productId}"][data-type="PRODUCT"]`;
                }

                const btn = document.querySelector(selector);
                if (btn) {
                    btn.classList.add('active');
                    const icon = btn.querySelector('i') || btn.querySelector('svg');
                    if (icon) {
                        icon.classList.remove('far');
                        icon.classList.add('fas', 'text-red-500');
                        if (icon.tagName === 'svg') {
                            icon.innerHTML = '<path fill="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path>';
                        }
                    }
                    btn.dataset.wid = item.snackId;
                }
            });

            await window.apiService.updateWishlistCount();
        } catch (err) {
            console.warn('Wishlist refresh failed', err);
        }
    }

    function renderProduct(p) {
        const discount = p.productOldPrice > p.productNewPrice ? Math.round(((p.productOldPrice - p.productNewPrice) / p.productOldPrice) * 100) : 0;
        
        // Yeh line sabse important hai — snackId extract karo
        const snackId = extractSnackId(p.productImageUrl) || null;
        const itemId = snackId; // Agar snack hai toh snackId, warna skuNumber

        const div = document.createElement('div');
        div.className = 'bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow relative group';
        div.innerHTML = `
            ${discount ? `<div class="absolute top-2 left-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded z-10">${discount}% OFF</div>` : ''}
            
            <!-- YEHI CHANGE KAR DENA -->
            <button class="add-to-wishlist absolute top-3 right-3 p-2 bg-white rounded-full shadow-md hover:bg-red-50 z-10"
                    data-id="${itemId}"
                    data-type="SNACK"
                    data-product='${JSON.stringify(p)}'>
                <i class="far fa-heart text-lg"></i>
            </button>

            <img src="${getImageUrl(p.productImageUrl)}" alt="${p.productName}" class="w-full h-48 object-cover" onerror="this.src='https://via.placeholder.com/400x300?text=No+Image'">
            
            <div class="p-4">
                <h3 class="text-lg font-semibold text-gray-800 mb-2 line-clamp-2">${p.productName}</h3>
                <div class="flex items-center gap-2 mb-3">
                    <span class="text-xl font-bold text-primary">₹${p.productNewPrice}</span>
                    ${p.productOldPrice > p.productNewPrice ? `<span class="text-sm text-gray-500 line-through">₹${p.productOldPrice}</span>` : ''}
                </div>
                <div class="flex items-center gap-2">
                    <div class="flex items-center border border-gray-300 rounded-md">
                        <button class="qty-btn px-3 py-1 text-gray-600 hover:bg-gray-100" data-action="decrease">−</button>
                        <input type="text" class="qty-input w-12 text-center border-0" value="1" readonly>
                        <button class="qty-btn px-3 py-1 text-gray-600 hover:bg-gray-100" data-action="increase">+</button>
                    </div>
                    <button class="add-to-cart-btn flex-1 bg-primary hover:bg-secondary text-white px-4 py-2 rounded-md text-sm font-medium flex items-center justify-center gap-1" data-product='${JSON.stringify(p)}'>
                        <i class="fas fa-shopping-cart"></i>
                    </button>
                </div>
            </div>
        `;
        return div;
    }
    
    function renderSkeleton(n = 12) {
        const grid = document.getElementById('product-grid');
        if (!grid) return;
        grid.innerHTML = Array(n).fill('').map(() => `
            <div class="bg-white rounded-lg shadow-md overflow-hidden animate-pulse">
                <div class="h-48 bg-gray-200"></div>
                <div class="p-4 space-y-3">
                    <div class="h-5 bg-gray-200 rounded w-3/4"></div>
                    <div class="h-4 bg-gray-200 rounded w-1/2"></div>
                    <div class="flex justify-between"><div class="h-6 bg-gray-200 rounded w-16"></div><div class="h-10 bg-gray-200 rounded w-24"></div></div>
                </div>
            </div>
        `).join('');
    }

    /* ===================================================================
       4. DUMMY DATA - REALISTIC FOOD PRODUCTS
       =================================================================== */
    function getDummyProducts() {
        return [
            {
                productId: 101,
                skuNumber: "SNK-001",
                productName: "Paneer Tikka Patty",
                productSubcategory: "Patties",
                productDescription: "Spicy paneer tikka filling in crispy patty",
                productOldPrice: 180,
                productNewPrice: 150,
                productImageUrl: "https://mrbrownbakery.com/wp-content/uploads/2025/04/9XzFVNUhKBOCpz8DOUepXHxxNzRjeX0MQrlbVe86.jpeg",
                available: true,
                discountPercentage: 16
            },
            {
                productId: 102,
                skuNumber: "SNK-002",
                productName: "Cheese Corn Patty",
                productSubcategory: "Patties",
                productDescription: "Golden patty stuffed with cheese and sweet corn",
                productOldPrice: 160,
                productNewPrice: 140,
                productImageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTyYvR5yxPyY2jZW7rITbXzDOTlEb36GrOxGg&s",
                available: true,
                discountPercentage: 12
            },
            {
                productId: 103,
                skuNumber: "CHZ-001",
                productName: "Oreo Cheesecake Jar",
                productSubcategory: "Cheesecake Jar",
                productDescription: "Creamy oreo cheesecake in portable jar",
                productOldPrice: 350,
                productNewPrice: 299,
                productImageUrl: "https://levanilla.in/media/catalog/product/cache/1/image/9df78eab33525d08d6e5fb8d27136e95/p/r/product-img2.jpg",
                available: true,
                discountPercentage: 14
            },
            {
                productId: 104,
                skuNumber: "CHZ-002",
                productName: "Strawberry Cheesecake Jar",
                productSubcategory: "Cheesecake Jar",
                productDescription: "Fresh strawberry topped cheesecake",
                productOldPrice: 320,
                productNewPrice: 280,
                productImageUrl: "https://bluebowlrecipes.com/wp-content/uploads/2023/07/cheesecake-jars-7605.jpg",
                available: true,
                discountPercentage: 12
            },
            {
                productId: 105,
                skuNumber: "BRW-001",
                productName: "Double Chocolate Brownie",
                productSubcategory: "Brownie",
                productDescription: "Fudgy chocolate brownie with choco chips",
                productOldPrice: 120,
                productNewPrice: 99,
                productImageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSFlnN-kDD9vF4dUVCe2qQInuFYZ_0JER6ujg&s",
                available: true,
                discountPercentage: 17
            },
            {
                productId: 106,
                skuNumber: "BRW-002",
                productName: "Walnut Brownie",
                productSubcategory: "Brownie",
                productDescription: "Rich chocolate brownie with crunchy walnuts",
                productOldPrice: 140,
                productNewPrice: 120,
                productImageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRplmYe4VvQgWlp16OHK3nQCHbUbDgOhp7J8g&s",
                available: true,
                discountPercentage: 14
            },
            {
                productId: 107,
                skuNumber: "COK-001",
                productName: "Chocolate Chip Cookies (6 pcs)",
                productSubcategory: "Cookies",
                productDescription: "Freshly baked soft chocolate chip cookies",
                productOldPrice: 200,
                productNewPrice: 175,
                productImageUrl: "https://fitnessbakery.in/cdn/shop/files/choc-chip-cookies.webp?v=1685689097",
                available: true,
                discountPercentage: 12
            },
            {
                productId: 108,
                skuNumber: "COK-002",
                productName: "Oatmeal Raisin Cookies (6 pcs)",
                productSubcategory: "Cookies",
                productDescription: "Healthy oatmeal cookies with raisins",
                productOldPrice: 180,
                productNewPrice: 160,
                productImageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTiJ9xLiy1iSxD-lzuDwF-A1Vs9PZEtzSV60w&s",
                available: true,
                discountPercentage: 11
            },
            {
                productId: 109,
                skuNumber: "CRS-001",
                productName: "Butter Croissant",
                productSubcategory: "Croissant",
                productDescription: "Flaky French butter croissant",
                productOldPrice: 90,
                productNewPrice: 75,
                productImageUrl: "https://sugargeekshow.com/wp-content/uploads/2022/11/croissants_featured.jpg",
                available: true,
                discountPercentage: 16
            },
            {
                productId: 110,
                skuNumber: "CRS-002",
                productName: "Chocolate Croissant",
                productSubcategory: "Croissant",
                productDescription: "Croissant filled with Belgian chocolate",
                productOldPrice: 120,
                productNewPrice: 99,
                productImageUrl: "https://t3.ftcdn.net/jpg/05/40/52/04/360_F_540520431_v6M4LCMHxwacTeXxN6klxUMVUU9PQyBt.jpg",
                available: true,
                discountPercentage: 17
            },
            {
                productId: 111,
                skuNumber: "DNT-001",
                productName: "Glazed Donut",
                productSubcategory: "Donut",
                productDescription: "Classic sugar glazed donut",
                productOldPrice: 80,
                productNewPrice: 65,
                productImageUrl: "https://static.vecteezy.com/system/resources/thumbnails/034/413/224/small/donut-isolated-on-transparent-background-png.png",
                available: true,
                discountPercentage: 18
            },
            {
                productId: 112,
                skuNumber: "DNT-002",
                productName: "Chocolate Donut",
                productSubcategory: "Donut",
                productDescription: "Chocolate frosted donut with sprinkles",
                productOldPrice: 90,
                productNewPrice: 75,
                productImageUrl: "https://t4.ftcdn.net/jpg/06/00/92/79/360_F_600927978_5XHqvFzyz6MmDDPsfbTBUqBKGycdsk3y.jpg",
                available: true,
                discountPercentage: 16
            },
            {
                productId: 113,
                skuNumber: "BMB-001",
                productName: "Chocolate Bomboloni",
                productSubcategory: "Bombolonis",
                productDescription: "Italian bomboloni filled with chocolate",
                productOldPrice: 150,
                productNewPrice: 130,
                productImageUrl: "https://i.ytimg.com/vi/rP9aSCSeBrc/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLAA-xEVLugpApeimWbDb9hNysRLBA",
                available: true,
                discountPercentage: 13
            },
            {
                productId: 114,
                skuNumber: "BMB-002",
                productName: "Strawberry Bomboloni",
                productSubcategory: "Bombolonis",
                productDescription: "Soft bomboloni with strawberry filling",
                productOldPrice: 150,
                productNewPrice: 130,
                productImageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRqUdnt0T3ZZPMnOKlAGsRGLfmf9dkVUbo6Ww&s",
                available: true,
                discountPercentage: 13
            },
            {
                productId: 115,
                skuNumber: "CUP-001",
                productName: "Red Velvet Cupcake",
                productSubcategory: "Cupcake",
                productDescription: "Moist red velvet cupcake with cream cheese frosting",
                productOldPrice: 110,
                productNewPrice: 90,
                productImageUrl: "https://www.rainbownourishments.com/wp-content/uploads/2023/02/vegan-red-velvet-cupcakes-1.jpg",
                available: true,
                discountPercentage: 18
            },
            {
                productId: 116,
                skuNumber: "CUP-002",
                productName: "Chocolate Cupcake",
                productSubcategory: "Cupcake",
                productDescription: "Rich chocolate cupcake with chocolate ganache",
                productOldPrice: 100,
                productNewPrice: 85,
                productImageUrl: "https://sallysbakingaddiction.com/wp-content/uploads/2017/06/moist-chocolate-cupcakes-5.jpg",
                available: true,
                discountPercentage: 15
            },
            {
                productId: 117,
                skuNumber: "SNK-003",
                productName: "Mexican Patty",
                productSubcategory: "Patties",
                productDescription: "Spicy mexican style patty with beans",
                productOldPrice: 170,
                productNewPrice: 145,
                productImageUrl: "https://5.imimg.com/data5/TK/OT/GLADMIN-48125880/mexican-patty-sandwich-500x500.png",
                available: true,
                discountPercentage: 14
            },
            {
                productId: 118,
                skuNumber: "CHZ-003",
                productName: "Blueberry Cheesecake Jar",
                productSubcategory: "Cheesecake Jar",
                productDescription: "Creamy cheesecake with blueberry compote",
                productOldPrice: 340,
                productNewPrice: 290,
                productImageUrl: "https://cdn.uengage.io/uploads/7175/image-449316-1693683251.jpeg",
                available: true,
                discountPercentage: 14
            }
        ];
    }

    function applyFilter(categoryKey) {
        const grid = document.getElementById('product-grid');
        if (!grid) return;

        grid.innerHTML = '';
        const allowedSubcategories = categoryMapping[categoryKey];

        const filtered = allowedSubcategories === null
            ? allProducts
            : allProducts.filter(p => {
                const sub = p.productSubcategory?.trim();
                return sub && allowedSubcategories.some(val => sub.toLowerCase().includes(val.toLowerCase()));
            });

        if (filtered.length === 0) {
            grid.innerHTML = '<p class="col-span-full text-center text-gray-500 py-16 text-lg">No products in this category yet.</p>';
            return;
        }

        filtered.forEach(p => grid.appendChild(renderProduct(p)));
        markWishlistedItems(); // Heart red after filter
    }

    async function init() {
        renderSkeleton(12);
        try {
            // Try to fetch from API first
            const res = await fetch(API_SNACKS);
            if (res.ok) {
                const data = await res.json();
                allProducts = data.content || [];
            } else {
                // If API fails, use dummy data
                throw new Error('API not available');
            }
        } catch (err) {
            console.log('Using dummy data:', err.message);
            allProducts = getDummyProducts();
        }

        const ul = document.getElementById('category-list');
        if (ul) {
            ul.innerHTML = '';
            Object.keys(categories).forEach(key => {
                const cat = categories[key];
                const isActive = key === 'all';
                const li = document.createElement('li');
                li.innerHTML = `
                    <a href="#" class="group flex items-center py-3 px-3 w-full text-left text-sm font-medium rounded-md transition-all duration-200
                        ${isActive ? 'text-primary bg-amber-50 border border-primary' : 'text-gray-700 hover:text-primary hover:bg-gray-50'}"
                        data-category="${key}">
                        <i class="${cat.icon} mr-3 ${isActive ? 'text-primary/70' : 'text-gray-400 group-hover:text-primary/70'}"></i>
                        ${cat.name}
                    </a>
                `;
                ul.appendChild(li);
            });

            ul.addEventListener('click', e => {
                const link = e.target.closest('a');
                if (!link) return;
                e.preventDefault();
                const catKey = link.dataset.category;

                ul.querySelectorAll('a').forEach(a => {
                    a.classList.remove('text-primary', 'bg-amber-50', 'border', 'border-primary');
                    a.classList.add('text-gray-700', 'hover:text-primary', 'hover:bg-gray-50');
                });
                link.classList.add('text-primary', 'bg-amber-50', 'border', 'border-primary');
                link.classList.remove('text-gray-700');

                applyFilter(catKey);
            });
        }

        applyFilter('all');

        // Show success message if using dummy data
        if (allProducts === getDummyProducts()) {
            showToast('Using demo products. Real data will load when API is connected.', 'success');
        }
    }

    // EVENT DELEGATION
    document.getElementById('product-grid')?.addEventListener('click', e => {
        const wish = e.target.closest('.add-to-wishlist');
        const cart = e.target.closest('.add-to-cart-btn');
        const qty = e.target.closest('.qty-btn');

        if (wish) { 
            e.stopPropagation(); 
            try { 
                const p = JSON.parse(wish.dataset.product); 
                toggleWishlist(wish, p); 
            } catch { showToast('Invalid product', 'error'); } 
        }
        if (cart) { 
            e.stopPropagation(); 
            try { 
                const p = JSON.parse(cart.dataset.product); 
                const q = parseInt(cart.closest('div').querySelector('.qty-input')?.value) || 1; 
                addToCart(p, q); 
            } catch { showToast('Invalid', 'error'); } 
        }
        if (qty) { 
            e.stopPropagation(); 
            const input = qty.closest('div').querySelector('.qty-input'); 
            let v = parseInt(input.value) || 1; 
            v = qty.dataset.action === 'increase' ? v + 1 : v > 1 ? v - 1 : 1; 
            input.value = v; 
        }
    });

    function performSearch(q) {
        const div = document.getElementById('searchSuggestions');
        if (!div || !allProducts.length) return;
        if (!q.trim()) return div.innerHTML = '<p class="text-xs text-gray-500 p-3">Type to search...</p>';
        const results = allProducts.filter(p => p.productName.toLowerCase().includes(q.toLowerCase())).slice(0, 6);
        div.innerHTML = results.length ? results.map(p => `<a href="/product-details.html?id=${p.skuNumber}" class="flex items-center p-3 border-b border-gray-100 hover:bg-gray-50 text-sm"><i class="fas fa-search text-primary mr-3"></i><div><div class="font-medium text-gray-900">${p.productName}</div><div class="text-xs text-gray-500">Crave Corner</div></div></a>`).join('') : '<p class="text-xs text-gray-500 p-3">No products found</p>';
    }

    // Start everything
    init();
    window.performSearch = performSearch;
});