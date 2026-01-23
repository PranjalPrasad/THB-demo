/* ==================== pastries.js – STANDALONE VERSION WITH DUMMY DATA (No Backend) ==================== */
document.addEventListener("DOMContentLoaded", function () {
    /* ------------------------------------------------------------------ */
    /* 1. MOBILE MENU TOGGLE */
    /* ------------------------------------------------------------------ */
    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.getElementById('navLinks');
    const mobileCakesToggle = document.getElementById('mobileCakesToggle');
    const mobileCakesMenu = document.getElementById('mobileCakesMenu');
    const mobilePastriesToggle = document.getElementById('mobilePastriesToggle');
    const mobilePastriesMenu = document.getElementById('mobilePastriesMenu');

    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', function () {
            navLinks.classList.toggle('hidden');
            const icon = menuToggle.querySelector('i');
            if (icon) {
                if (navLinks.classList.contains('hidden')) {
                    icon.classList.remove('fa-times');
                    icon.classList.add('fa-bars');
                } else {
                    icon.classList.remove('fa-bars');
                    icon.classList.add('fa-times');
                }
            }
        });
    }

    if (mobileCakesToggle && mobileCakesMenu) {
        mobileCakesToggle.addEventListener('click', function () {
            mobileCakesMenu.classList.toggle('hidden');
            const icon = mobileCakesToggle.querySelector('i');
            if (icon) icon.classList.toggle('rotate-180');
        });
    }

    if (mobilePastriesToggle && mobilePastriesMenu) {
        mobilePastriesToggle.addEventListener('click', function () {
            mobilePastriesMenu.classList.toggle('hidden');
            const icon = mobilePastriesToggle.querySelector('i');
            if (icon) icon.classList.toggle('rotate-180');
        });
    }

    window.addEventListener('resize', function () {
        if (window.innerWidth >= 1024) {
            navLinks.classList.add('hidden');
            const icon = menuToggle.querySelector('i');
            if (icon) {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        }
    });

    /* ------------------------------------------------------------------ */
    /* 2. DUMMY PASTRIES DATA – Har product ka naam aur image 100% MATCH */
    /* ------------------------------------------------------------------ */
    const dummyPastries = [
        {
            id: "p1",
            name: "Chocolate Eclair",
            price: 85,
            originalPrice: 99,
            rating: 4.8,
            reviewCount: 142,
            description: "Classic French eclair filled with rich chocolate cream",
            image: "https://sallysbakingaddiction.com/wp-content/uploads/2018/09/eclairs-pastry-cream.jpg",
            foodType: "Vegetarian",
            deliveryTime: "Same day delivery"
        },
        {
            id: "p2",
            name: "Fresh Cream Pineapple Pastry",
            price: 75,
            originalPrice: null,
            rating: 4.6,
            reviewCount: 98,
            description: "Light vanilla sponge with fresh pineapple & whipped cream",
            image: "https://cdn.uengage.io/uploads/7175/image-6VBDBU-1681839363.jpg",
            foodType: "Vegetarian",
            deliveryTime: "Same day delivery"
        },
        {
            id: "p3",
            name: "Black Forest Pastry",
            price: 90,
            originalPrice: 110,
            rating: 4.9,
            reviewCount: 215,
            description: "Chocolate sponge with cherries, whipped cream & chocolate shavings",
            image: "https://merwans.co.in/image/cache/catalog/pastry/new/037%20Premium%20Black%20Forest%20Pastry-1000x1000.png",
            foodType: "Vegetarian",
            deliveryTime: "Same day delivery"
        },
        {
            id: "p4",
            name: "Red Velvet Pastry",
            price: 95,
            originalPrice: null,
            rating: 4.7,
            reviewCount: 167,
            description: "Soft red velvet cake with cream cheese frosting",
            image: "https://theobroma.in/cdn/shop/files/RedVelvetPastry.jpg?v=1711099221",
            foodType: "Vegetarian",
            deliveryTime: "Same day delivery"
        },
        {
            id: "p5",
            name: "Butterscotch Pastry",
            price: 80,
            originalPrice: 95,
            rating: 4.5,
            reviewCount: 134,
            description: "Golden butterscotch sponge with caramel cream",
            image: "https://cdn.uengage.io/uploads/7175/image-YTS6DL-1706080814.jpg",
            foodType: "Vegetarian",
            deliveryTime: "Same day delivery"
        },
        {
            id: "p6",
            name: "Mango Pastry",
            price: 90,
            originalPrice: null,
            rating: 4.8,
            reviewCount: 189,
            description: "Fresh Alphonso mango cream pastry",
            image: "https://i.ytimg.com/vi/2kYgFhW7alw/maxresdefault.jpg",
            foodType: "Vegetarian",
            deliveryTime: "Same day delivery"
        },
        {
            id: "p7",
            name: "Choco Truffle Pastry",
            price: 110,
            originalPrice: 130,
            rating: 4.9,
            reviewCount: 256,
            description: "Rich chocolate truffle layered pastry",
            image: "https://theobroma.in/cdn/shop/files/EgglessDutchTrufflePastry.jpg?v=1711099798",
            foodType: "Vegetarian",
            deliveryTime: "Same day delivery"
        },
        {
            id: "p8",
            name: "Strawberry Fresh Cream Pastry",
            price: 85,
            originalPrice: null,
            rating: 4.7,
            reviewCount: 112,
            description: "Fresh strawberries with light vanilla cream",
            image: "https://cdn.uengage.io/uploads/7175/image-429286-1767892775.jpeg",
            foodType: "Vegetarian",
            deliveryTime: "Same day delivery"
        },
        {
            id: "p9",
            name: "Oreo Pastry",
            price: 95,
            originalPrice: 110,
            rating: 4.6,
            reviewCount: 198,
            description: "Oreo cookie crumb layered with cream",
            image: "https://kreamz.in/wp-content/uploads/2024/02/oreo-pastry.webp",
            foodType: "Vegetarian",
            deliveryTime: "Same day delivery"
        },
        {
            id: "p10",
            name: "KitKat Pastry",
            price: 100,
            originalPrice: null,
            rating: 4.8,
            reviewCount: 145,
            description: "Crunchy KitKat pieces with chocolate cream",
            image: "https://bkmedia.bakingo.com/scrumptious-kit-kat-pastries-past0211choc-CCC_0.jpg",
            foodType: "Vegetarian",
            deliveryTime: "Same day delivery"
        },
        {
            id: "p11",
            name: "Caramel Custard Pastry",
            price: 90,
            originalPrice: 105,
            rating: 4.7,
            reviewCount: 176,
            description: "Smooth caramel custard filling in flaky pastry",
            image: "https://cdn.apartmenttherapy.info/image/upload/v1643041956/k/Photo/Recipe%20Ramp%20Up/2022-01-Creme-Caramel/Creme_Caramel-3.jpg",
            foodType: "Vegetarian",
            deliveryTime: "Same day delivery"
        },
        {
            id: "p12",
            name: "Vanilla Cupcake",
            price: 60,
            originalPrice: 75,
            rating: 4.5,
            reviewCount: 89,
            description: "Classic vanilla cupcake with buttercream",
            image: "https://www.lifeloveandsugar.com/wp-content/uploads/2017/01/Moist-Vanilla-Cupcakes4-1.jpg",
            foodType: "Vegetarian",
            deliveryTime: "Same day delivery"
        }
    ];

    /* ------------------------------------------------------------------ */
    /* 3. DYNAMIC BADGE LOGIC */
    /* ------------------------------------------------------------------ */
    function getDynamicBadge(pastry) {
        if (pastry.productQuantity === 0) {
            return { text: 'Out of Stock', color: 'bg-gray-600' };
        }

        if (pastry.originalPrice && pastry.originalPrice > pastry.price) {
            const discount = Math.round(((pastry.originalPrice - pastry.price) / pastry.originalPrice) * 100);
            return { text: `${discount}% OFF`, color: 'bg-red-600' };
        }

        return null;
    }

    /* ------------------------------------------------------------------ */
    /* 4. TOASTIFY NOTIFICATION (CENTERED & BEAUTIFUL) */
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
    /* 5. PASTRIES PAGE MANAGER – LOCAL DUMMY DATA + LOCAL WISHLIST */
    /* ------------------------------------------------------------------ */
    class PastriesPageManager {
        constructor() {
            this.init();
        }

        init() {
            this.loadPastriesContent();
            this.attachGlobalListeners();
            this.markWishlistedItemsOnLoad();
        }

        loadPastriesContent() {
            const loadingState = document.getElementById('loadingState');
            const productsGrid = document.getElementById('productsGrid');
            const errorState = document.getElementById('errorState');

            setTimeout(() => {
                const pastries = dummyPastries;

                if (!productsGrid) return;

                if (!pastries || pastries.length === 0) {
                    this.showNoPastriesMessage();
                    if (loadingState) loadingState.classList.add('hidden');
                    if (errorState) errorState.classList.add('hidden');
                    productsGrid.classList.remove('hidden');
                    return;
                }

                this.renderPastriesGrid(pastries);
                if (loadingState) loadingState.classList.add('hidden');
                productsGrid.classList.remove('hidden');
                if (errorState) errorState.classList.add('hidden');
            }, 800);
        }

        renderPastriesGrid(pastries) {
            const productsGrid = document.getElementById('productsGrid');
            if (!productsGrid) return;

            productsGrid.innerHTML = pastries.map(pastry => {
                const badge = getDynamicBadge(pastry);
                const isOutOfStock = false;

                return `
                    <div class="bg-white rounded-lg shadow-card overflow-hidden hover:shadow-lg transition-shadow duration-300 ${isOutOfStock ? 'opacity-70' : 'cursor-pointer'}" 
                         data-id="${pastry.id}" 
                         ${!isOutOfStock ? `onclick="window.location.href='/product-details.html?id=${pastry.id}'"` : ''}>
                        
                        <div class="relative">
                            <img src="${pastry.image}" alt="${pastry.name}" class="w-full h-48 object-cover"
                                 onerror="this.src='https://via.placeholder.com/300x200?text=${encodeURIComponent(pastry.name)}'">
                            
                            ${badge ? `
                                <div class="absolute top-2 left-2 ${badge.color} text-white px-3 py-1 text-xs font-bold rounded shadow">
                                    ${badge.text}
                                </div>` : ''}

                            <button class="wishlist-btn absolute top-2 right-2 bg-white p-2 rounded-full shadow-md z-10" 
                                    data-id="${pastry.id}"
                                    onclick="event.stopPropagation(); pastriesPageManager.toggleWishlist(this)">
                                <i class="far fa-heart text-black text-lg"></i>
                            </button>
                        </div>

                        <div class="p-4">
                            <div class="flex justify-between items-start mb-2">
                                <h3 class="font-semibold text-gray-800 line-clamp-2">${pastry.name}</h3>
                            </div>

                            <div class="flex items-center mb-3">
                                <div class="flex text-yellow-400 mr-2">${this.generateStarRating(pastry.rating)}</div>
                            </div>

                            <div class="flex justify-between items-center">
                                <div>
                                    ${pastry.originalPrice ? `<span class="text-sm text-gray-500 line-through">₹${pastry.originalPrice}</span>` : ''}
                                    <span class="text-xl font-bold text-primary ml-2">₹${pastry.price}</span>
                                </div>

                                <button class="${isOutOfStock ? 'bg-gray-400 cursor-not-allowed' : 'bg-primary hover:bg-secondary'} text-white px-4 py-2 rounded-lg transition-colors text-sm font-medium"
                                        ${isOutOfStock ? 'disabled' : `onclick="event.stopPropagation(); window.location.href='/product-details.html?id=${pastry.id}'"`}>
                                    ${isOutOfStock ? 'Out of Stock' : 'View Details'}
                                </button>
                            </div>

                            <div class="mt-3 text-xs text-gray-500">
                                <i class="fas fa-shipping-fast mr-1"></i>${pastry.deliveryTime}
                            </div>
                        </div>
                    </div>
                `;
            }).join('');

            this.markWishlistedItemsOnLoad();
        }

        generateStarRating(rating) {
            const full = Math.floor(rating || 0);
            const half = (rating % 1) >= 0.5 ? 1 : 0;
            const empty = 5 - full - half;
            let html = '';
            for (let i = 0; i < full; i++) html += '<i class="fas fa-star text-sm"></i>';
            if (half) html += '<i class="fas fa-star-half-alt text-sm"></i>';
            for (let i = 0; i < empty; i++) html += '<i class="far fa-star text-sm"></i>';
            return html;
        }

        toggleWishlist(btn) {
            const icon = btn.querySelector('i');
            if (!icon) return;

            const id = btn.dataset.id;
            let wishlist = JSON.parse(localStorage.getItem('wishlist') || '[]');

            if (icon.classList.contains('far')) {
                icon.classList.remove('far');
                icon.classList.add('fas', 'text-red-500');
                if (!wishlist.includes(id)) {
                    wishlist.push(id);
                    localStorage.setItem('wishlist', JSON.stringify(wishlist));
                }
                showToast('Added to wishlist', 'success');
            } else {
                icon.classList.remove('fas', 'text-red-500');
                icon.classList.add('far');
                wishlist = wishlist.filter(item => item !== id);
                localStorage.setItem('wishlist', JSON.stringify(wishlist));
                showToast('Removed from wishlist', 'success');
            }

            const countEl = document.getElementById('wishlist-count');
            if (countEl) countEl.textContent = wishlist.length;
        }

        markWishlistedItemsOnLoad() {
            const wishlist = JSON.parse(localStorage.getItem('wishlist') || '[]');
            document.querySelectorAll('.wishlist-btn').forEach(btn => {
                const id = btn.dataset.id;
                const icon = btn.querySelector('i');
                if (wishlist.includes(id) && icon) {
                    icon.classList.remove('far');
                    icon.classList.add('fas', 'text-red-500');
                }
            });

            const countEl = document.getElementById('wishlist-count');
            if (countEl) countEl.textContent = wishlist.length;
        }

        showNoPastriesMessage() {
            const loadingState = document.getElementById('loadingState');
            const productsGrid = document.getElementById('productsGrid');
            if (loadingState) loadingState.classList.add('hidden');
            if (!productsGrid) return;
            productsGrid.classList.remove('hidden');
            productsGrid.innerHTML = `
                <div class="col-span-full text-center py-12">
                    <i class="fas fa-cookie-bite text-4xl text-gray-400 mb-4"></i>
                    <h3 class="text-xl font-semibold text-gray-800 mb-2">No Pastries Available</h3>
                    <p class="text-gray-600">We're busy baking fresh pastries for you. Please check back soon!</p>
                </div>`;
        }

        attachGlobalListeners() {
            const retryButton = document.getElementById('retryButton');
            if (retryButton) {
                retryButton.addEventListener('click', () => {
                    const err = document.getElementById('errorState');
                    const load = document.getElementById('loadingState');
                    if (err) err.classList.add('hidden');
                    if (load) load.classList.remove('hidden');
                    this.loadPastriesContent();
                });
            }
        }
    }

    window.pastriesPageManager = new PastriesPageManager();

    /* ------------------------------------------------------------------ */
    /* 6. LOGIN / PROFILE DROPDOWN + LOGOUT MODAL */
    /* ------------------------------------------------------------------ */
    function isLoggedIn() {
        const session = localStorage.getItem('userSession');
        if (!session) return false;
        try {
            const { expiry } = JSON.parse(session);
            if (Date.now() < expiry) return true;
        } catch (e) { }
        localStorage.removeItem('userSession');
        return false;
    }

    function populateDropdown() {
        const dropdowns = document.querySelectorAll('.dropdown-content');
        const content = isLoggedIn() ? `
            <a href="/profile.html" class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">My Profile</a>
            <a href="#" onclick="showLogoutModal(); return false;" class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Logout</a>
        ` : `
            <a href="/login.html" class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Login/Signup</a>
        `;
        dropdowns.forEach(d => d.innerHTML = content);
    }

    function showLogoutModal() {
        document.getElementById('logoutModal').classList.remove('hidden');
    }

    function hideLogoutModal() {
        document.getElementById('logoutModal').classList.add('hidden');
    }

    function performLogout() {
        localStorage.removeItem('userSession');
        populateDropdown();
        hideLogoutModal();
        showToast('Logged out successfully', 'success');
    }

    populateDropdown();

    const modal = document.getElementById('logoutModal');
    const cancelBtn = document.getElementById('modalCancel');
    const confirmBtn = document.getElementById('modalConfirm');

    if (cancelBtn) cancelBtn.addEventListener('click', hideLogoutModal);
    if (confirmBtn) confirmBtn.addEventListener('click', performLogout);
    if (modal) {
        modal.addEventListener('click', e => {
            if (e.target === modal) hideLogoutModal();
        });
    }
});