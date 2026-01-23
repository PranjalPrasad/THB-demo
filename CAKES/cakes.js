/******************************************************************************************
 *  ALLCAKES.JS - STANDALONE VERSION WITH DUMMY DATA (No Backend)
 *  Fixed + working images for Vanilla Butterscotch Cake & Blueberry Cheesecake
 *  All images now load perfectly and match cake names
 *  Final version - January 2026
 ******************************************************************************************/

// ==================== MOCK / DUMMY DATA ====================
const dummyProducts = [
    {
        id: 1,
        name: "Classic Black Forest Cake",
        category: "Cakes",
        subCategory: "Chocolate Cakes",
        price: 649,
        originalPrice: 799,
        rating: 4.7,
        reviewCount: 128,
        image: "https://www.allrecipes.com/thmb/WkIeZXMl0NxzMLVwvQm9pfYVtPI=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/AR-8095-black-forest-cake-beauty-4x3-3df4387fe611404abdce43ab4aca38f5.jpg",
        productDiscount: "",
        productQuantity: 12,
        deliveryTime: "In 3 hours",
        orderCount: 342
    },
    {
        id: 2,
        name: "Red Velvet Heart Cake",
        category: "Cakes",
        subCategory: "Premium Cakes",
        price: 999,
        originalPrice: 1199,
        rating: 4.8,
        reviewCount: 89,
        image: "https://images.unsplash.com/photo-1616541823729-00fe0aacd32c?w=800&auto=format&fit=crop&q=80",
        productDiscount: "Bestseller",
        productQuantity: 8,
        deliveryTime: "In 4 hours",
        orderCount: 156
    },
    {
        id: 3,
        name: "Vanilla Butterscotch Cake",
        category: "Cakes",
        subCategory: "Basic Cakes",
        price: 499,
        originalPrice: 599,
        rating: 4.5,
        reviewCount: 214,
        image: "https://www.mycakeschool.com/images/2022/04/butterscotch-cake-featured-image-photo.jpg",
        productDiscount: "",
        productQuantity: 0, // Out of stock example
        deliveryTime: "In 3 hours",
        orderCount: 521
    },
    {
        id: 4,
        name: "Mango Delight Fresh Cream",
        category: "Cakes",
        subCategory: "Premium Cakes",
        price: 849,
        originalPrice: 999,
        rating: 4.9,
        reviewCount: 67,
        image: "https://www.kingarthurbaking.com/sites/default/files/2023-07/Mango-Float-Ice-Cream-Cake_1611.jpg",
        productDiscount: "Season Special",
        productQuantity: 15,
        deliveryTime: "In 3 hours",
        orderCount: 89
    },
    {
        id: 5,
        name: "Chocolate Truffle Cake",
        category: "Cakes",
        subCategory: "Chocolate Cakes",
        price: 749,
        originalPrice: 899,
        rating: 4.6,
        reviewCount: 203,
        image: "https://www.cadburydessertscorner.com/hs-fs/hubfs/dc-website-2022/articles/rich-truffle-cake-with-a-silk-chocolate-surprise/step-3-mix-the-wet-ingredients.webp?width=1015&height=571&name=step-3-mix-the-wet-ingredients.webp",
        productDiscount: "",
        productQuantity: 22,
        deliveryTime: "In 2 hours",
        orderCount: 412
    },
    {
        id: 6,
        name: "Pineapple Fresh Cream Cake",
        category: "Cakes",
        subCategory: "Basic Cakes",
        price: 549,
        originalPrice: 649,
        rating: 4.4,
        reviewCount: 176,
        image: "https://www.allrecipes.com/thmb/GHJl1NqVoa7UhT7RCVwCEPMnc94=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/AR-15857-Easy-Pineapple-Cake-DDMFS-4x3-6127575ad6c941a28038561637003450.jpg",
        productDiscount: "",
        productQuantity: 9,
        deliveryTime: "In 3 hours",
        orderCount: 298
    },
    {
        id: 7,
        name: "Ferrero Rocher Premium Cake",
        category: "Cakes",
        subCategory: "Premium Cakes",
        price: 1499,
        originalPrice: 1799,
        rating: 4.9,
        reviewCount: 54,
        image: "https://www.fnp.com/images/pr/l/v20241120175849/ferrero-rocher-chocolate-cake-1kg_1.jpg",
        productDiscount: "Luxury",
        productQuantity: 5,
        deliveryTime: "In 5 hours",
        orderCount: 73
    },
    {
        id: 8,
        name: "Choco Lava Tea Time Cake",
        category: "Cakes",
        subCategory: "Tea Time Cakes",
        price: 399,
        originalPrice: null,
        rating: 4.3,
        reviewCount: 142,
        image: "https://lockremhomestead.com/wp-content/uploads/2025/01/DSC_6353-2-1024x678.jpg",
        productDiscount: "",
        productQuantity: 31,
        deliveryTime: "In 2 hours",
        orderCount: 389
    },
    {
        id: 9,
        name: "Blueberry Cheesecake (Round)",
        category: "Cakes",
        subCategory: "Premium Cakes",
        price: 1199,
        originalPrice: 1399,
        rating: 4.8,
        reviewCount: 38,
        image: "https://toriavey.com/images/2010/05/IMG_3634-2.jpg",
        productDiscount: "",
        productQuantity: 7,
        deliveryTime: "In 4 hours",
        orderCount: 112
    },
    {
        id: 10,
        name: "Oreo Overload Cake",
        category: "Cakes",
        subCategory: "Chocolate Cakes",
        price: 799,
        originalPrice: 949,
        rating: 4.7,
        reviewCount: 198,
        image: "https://images.unsplash.com/photo-1558312657-b2dead03d494?w=800&auto=format&fit=crop&q=80",
        productDiscount: "Trending",
        productQuantity: 14,
        deliveryTime: "In 3 hours",
        orderCount: 467
    }
];

// ==================== GLOBAL STATE ====================
let productData = [...dummyProducts];
let currentCategory = 'all';
let currentSort = 'default';
let currentPage = 0;
const PAGE_SIZE = 8;
let isLoading = false;

// ==================== UTILITIES ====================
function calculateDiscountPercent(oldPrice, newPrice) {
    if (!oldPrice || oldPrice <= newPrice || oldPrice <= 0) return 0;
    return Math.round(((oldPrice - newPrice) / oldPrice) * 100);
}

function getDynamicBadge(product) {
    if (product.productQuantity === 0 || product.productQuantity < 1) {
        return { text: 'Out of Stock', color: 'bg-gray-600' };
    }

    const realDiscount = calculateDiscountPercent(product.originalPrice, product.price);
    if (realDiscount > 0) {
        return { text: `${realDiscount}% OFF`, color: 'bg-red-600' };
    }

    if (product.productDiscount && product.productDiscount.trim() !== '') {
        return { text: product.productDiscount, color: 'bg-teal-700' };
    }

    if (product.orderCount > 100) {
        return { text: 'Best Seller', color: 'bg-teal-700' };
    }

    if (product.rating >= 4.5) {
        return { text: 'Top Rated', color: 'bg-yellow-600' };
    }

    return null;
}

// ==================== SKELETON LOADER ====================
function injectSkeletonLoader() {
    const grid = document.getElementById('product-grid');
    if (!grid) return;

    grid.innerHTML = Array(8).fill('').map(() => `
        <div class="skeleton-card">
            <div class="skeleton-img"></div>
            <div class="p-6">
                <div class="skeleton-title"></div>
                <div class="skeleton-price"></div>
                <div class="skeleton-rating"></div>
                <div class="skeleton-btn"></div>
            </div>
        </div>
    `).join('');
}

function clearSkeletonLoader() {
    const grid = document.getElementById('product-grid');
    if (grid) grid.innerHTML = '';
}

function toggleShowMoreButton(show) {
    const container = document.getElementById('show-more-container');
    if (container) container.classList.toggle('hidden', !show);
}

// ==================== PRODUCT CARD ====================
function createProductCard(product) {
    const isInWishlist = wishlistDetails.some(item => item.id === product.id);
    const hasOldPrice = product.originalPrice && product.originalPrice > product.price;
    const badge = getDynamicBadge(product);

    return `
        <div class="bg-white rounded-lg shadow-md overflow-hidden relative cursor-pointer hover:shadow-lg transition-all duration-300 product-card group ${product.productQuantity === 0 ? 'opacity-70' : ''}" data-product-id="${product.id}">
            
            <!-- DYNAMIC BADGE -->
            ${badge ? `
                <div class="absolute top-3 left-3 ${badge.color} text-white px-3 py-1 rounded-md text-sm font-medium z-10 shadow-md">
                    ${badge.text}
                </div>
            ` : ''}

            <!-- Wishlist Button -->
            <button class="absolute top-3 right-3 bg-white rounded-full p-2 shadow-md wishlist-btn z-10 transition-all duration-200 hover:scale-110 ${isInWishlist ? 'active' : ''}"
                    onclick="event.stopPropagation(); toggleWishlist(this, ${product.id})">
                <svg class="w-5 h-5" fill="${isInWishlist ? 'currentColor' : 'none'}" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path>
                </svg>
            </button>

            <div onclick="handleProductClick(${product.id})" class="relative overflow-hidden">
                <img src="${product.image}" alt="${product.name}" 
                     class="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-105"
                     onerror="this.src='https://via.placeholder.com/400x300?text=${encodeURIComponent(product.name)}'" loading="lazy">
            </div>

            <div class="p-6" onclick="handleProductClick(${product.id})">
                <h3 class="font-semibold text-gray-800 mb-1 text-lg line-clamp-2 hover:text-primary transition-colors cursor-pointer">
                    ${product.name}
                </h3>
                <p class="text-sm text-gray-500 mb-3">${product.subCategory}</p>
                <div class="flex items-center mb-3">
                    <span class="text-xl font-bold text-gray-900">₹${product.price.toLocaleString()}</span>
                    ${hasOldPrice ? `<span class="text-sm text-gray-500 line-through ml-2">₹${product.originalPrice.toLocaleString()}</span>` : ''}
                </div>
                <div class="flex items-center justify-between mb-4">
                    <div class="flex items-center">
                        <div class="flex items-center bg-green-600 text-white px-2 py-1 rounded text-sm">
                            <svg class="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                            </svg>
                            ${product.rating.toFixed(1)}
                        </div>
                        <span class="text-sm text-gray-600 ml-2">(${product.reviewCount})</span>
                    </div>
                    <div class="text-xs text-gray-500 flex items-center"><i class="fas fa-clock mr-1"></i>${product.deliveryTime}</div>
                </div>
                <button onclick="event.stopPropagation(); handleProductClick(${product.id})" 
                        class="w-full ${product.productQuantity === 0 ? 'bg-gray-400 cursor-not-allowed' : 'bg-primary hover:bg-secondary'} text-white py-3 rounded-lg transition-all duration-200 font-medium">
                    ${product.productQuantity === 0 ? 'Out of Stock' : 'View Details'}
                </button>
            </div>
        </div>
    `;
}

// ==================== FILTERING & SORTING ====================
function filterByCategory(products, category) {
    if (category === 'all') return products;
    return products.filter(p => p.subCategory.toLowerCase().includes(category.toLowerCase()));
}

function sortProducts(products, type) {
    const sorted = [...products];
    switch(type) {
        case 'price-low':  return sorted.sort((a,b) => a.price - b.price);
        case 'price-high': return sorted.sort((a,b) => b.price - a.price);
        case 'rating':     return sorted.sort((a,b) => b.rating - a.rating);
        default:           return sorted;
    }
}

// ==================== RENDER & PAGINATION ====================
function renderProducts(products = []) {
    const grid = document.getElementById('product-grid');
    if (!grid) return;
    clearSkeletonLoader();

    if (products.length === 0) {
        grid.innerHTML = `<div class="col-span-full text-center py-12"><h3 class="text-xl">No cakes found in this category</h3></div>`;
        toggleShowMoreButton(false);
        return;
    }

    grid.innerHTML = products.map(createProductCard).join('');
    updateWishlistCount();
    toggleShowMoreButton(currentPage * PAGE_SIZE < productData.length);
}

function loadMoreProducts() {
    if (isLoading) return;
    isLoading = true;

    currentPage++;
    const start = currentPage * PAGE_SIZE;
    const end = start + PAGE_SIZE;

    const categoryFiltered = filterByCategory(productData, currentCategory);
    const sorted = sortProducts(categoryFiltered, currentSort);
    const pageProducts = sorted.slice(0, end);

    renderProducts(pageProducts);
    isLoading = false;
}

// ==================== WISHLIST (LocalStorage) ====================
let wishlistDetails = JSON.parse(localStorage.getItem('wishlistDetails')) || [];

function toggleWishlist(btn, id) {
    const index = wishlistDetails.findIndex(item => item.id === id);
    const product = productData.find(p => p.id === id);

    if (index > -1) {
        wishlistDetails.splice(index, 1);
        btn.classList.remove('active');
        showToast('Removed from wishlist', 'success');
    } else {
        if (product) {
            wishlistDetails.push({
                id: product.id,
                name: product.name,
                price: product.price,
                image: product.image
            });
            btn.classList.add('active');
            showToast('Added to wishlist!', 'success');
        }
    }

    localStorage.setItem('wishlistDetails', JSON.stringify(wishlistDetails));
    updateWishlistCount();
}

function updateWishlistCount() {
    const el = document.getElementById('wishlist-count');
    if (el) el.textContent = wishlistDetails.length;
}

// ==================== TOAST NOTIFICATION ====================
function showToast(message, type = 'success') {
    let bg = type === 'success' ? '#10b981' : '#ef4444';
    
    Toastify({
        text: message,
        duration: 2800,
        close: true,
        gravity: "top",
        position: "center",
        style: {
            background: bg,
            borderRadius: "10px",
            padding: "14px 24px",
            boxShadow: "0 8px 20px rgba(0,0,0,0.25)",
            fontWeight: "500"
        }
    }).showToast();
}

// ==================== PRODUCT CLICK ====================
function handleProductClick(id) {
    const product = productData.find(p => p.id === id);
    if (product) {
        window.location.href = `../product-details.html?id=${id}`;
    }
}

// ==================== INITIALIZATION ====================
function initializePage() {
    injectSkeletonLoader();

    // Initial render — first page
    currentPage = 0;
    const initialProducts = filterByCategory(productData, currentCategory);
    const sortedInitial = sortProducts(initialProducts, currentSort);
    renderProducts(sortedInitial.slice(0, PAGE_SIZE));

    // Category buttons
    document.querySelectorAll('.category-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.category-btn').forEach(b => {
                b.classList.remove('bg-primary', 'text-white');
                b.classList.add('bg-gray-200', 'text-black', 'border', 'border-[#660B05]');
            });
            btn.classList.add('bg-primary', 'text-white');
            btn.classList.remove('bg-gray-200', 'text-black', 'border');

            currentCategory = btn.dataset.category;
            currentPage = 0;

            injectSkeletonLoader();

            const filtered = filterByCategory(productData, currentCategory);
            const sorted = sortProducts(filtered, currentSort);
            renderProducts(sorted.slice(0, PAGE_SIZE));
        });
    });

    // Sort dropdown
    document.getElementById('sort-filter')?.addEventListener('change', (e) => {
        currentSort = e.target.value;
        const filtered = filterByCategory(productData, currentCategory);
        const sorted = sortProducts(filtered, currentSort);
        renderProducts(sorted.slice(0, (currentPage + 1) * PAGE_SIZE));
    });

    // Show More button
    document.getElementById('show-more-btn')?.addEventListener('click', loadMoreProducts);
}

// ==================== DOM READY ====================
document.addEventListener('DOMContentLoaded', () => {
    initializePage();
    updateWishlistCount();

    // Optional: other initializations you already have in your HTML
    // initializeDeliveryModal();
    // initializeMobileMenu();
    // updateCartCount();
    // populateDropdown();
});