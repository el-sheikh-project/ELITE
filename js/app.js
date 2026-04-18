document.addEventListener('DOMContentLoaded', () => {
    // --- State ---
    let cart = [];
    const WHATSAPP_NUMBER = "+201119894122";
    let selectedSize = null;
    let currentProductId = null;
    
    // --- DOM Elements ---
    const productsGrid = document.getElementById('productsGrid');
    const categoriesFilter = document.getElementById('categoriesFilter');
    const catBtns = document.querySelectorAll('.cat-btn');
    
    const pageOverlay = document.getElementById('pageOverlay');
    const cartSidebar = document.getElementById('cartSidebar');
    const openCartBtn = document.getElementById('openCartBtn');
    const closeCartBtn = document.getElementById('closeCartBtn');
    
    const productModal = document.getElementById('productModal');
    const closeModalBtn = document.getElementById('closeModalBtn');
    
    const cartItemsContainer = document.getElementById('cartItemsContainer');
    const cartTotalPrice = document.getElementById('cartTotalPrice');
    const cartBadge = document.getElementById('cartBadge');
    
    const checkoutBtn = document.getElementById('checkoutBtn');
    const customerNameInput = document.getElementById('customerName');
    const customerAddressInput = document.getElementById('customerAddress');

    // --- Format Currency ---
    const formatPrice = (price) => price.toLocaleString('ar-EG') + ' ج.م';

    // --- Render Products ---
    const renderProducts = (category = 'all') => {
        productsGrid.innerHTML = '';
        
        const filteredProducts = category === 'all' 
            ? products 
            : products.filter(p => p.category === category);
            
        filteredProducts.forEach(product => {
            let catName = 'إكسسوارات';
            if(product.category === 'clothes') catName = 'ملابس';
            else if(product.category === 'shoes') catName = 'أحذية';

            const card = document.createElement('div');
            card.className = 'product-card';
            card.dataset.id = product.id;
            card.innerHTML = `
                <div class="product-img-wrapper">
                    <img src="${product.image}" alt="${product.name}" class="product-img">
                </div>
                <div class="product-info">
                    <span class="product-category">${catName}</span>
                    <h3 class="product-title">${product.name}</h3>
                    <div class="product-price-row">
                        <span class="price">${formatPrice(product.price)}</span>
                        <button class="view-btn-icon" title="عرض التفاصيل">
                            <i class="fa-solid fa-arrow-left"></i>
                        </button>
                    </div>
                </div>
            `;
            productsGrid.appendChild(card);
        });

        // Add event listeners for opening modal
        document.querySelectorAll('.product-card').forEach(card => {
            card.addEventListener('click', () => {
                const id = parseInt(card.dataset.id);
                openProductModal(id);
            });
        });
    };

    // --- Filtering Logic ---
    categoriesFilter.addEventListener('click', (e) => {
        if(e.target.classList.contains('cat-btn')) {
            catBtns.forEach(btn => btn.classList.remove('active'));
            e.target.classList.add('active');
            renderProducts(e.target.dataset.filter);
        }
    });

    // --- Modal Logic ---
    const openProductModal = (id) => {
        const product = products.find(p => p.id === id);
        if(!product) return;

        currentProductId = product.id;
        selectedSize = null;

        document.getElementById('modalImg').src = product.image;
        document.getElementById('modalTitle').textContent = product.name;
        document.getElementById('modalPrice').textContent = formatPrice(product.price);
        document.getElementById('modalDesc').textContent = product.description;
        
        let catName = 'إكسسوارات';
        if(product.category === 'clothes') catName = 'ملابس';
        else if(product.category === 'shoes') catName = 'أحذية';
        document.getElementById('modalCategory').textContent = catName;

        const sizeSelector = document.getElementById('sizeSelector');
        sizeSelector.innerHTML = '';
        if(product.sizes && product.sizes.length > 0) {
            product.sizes.forEach(size => {
                const btn = document.createElement('button');
                btn.className = 'size-btn';
                btn.textContent = size;
                btn.addEventListener('click', () => {
                    document.querySelectorAll('.size-btn').forEach(b => b.classList.remove('selected'));
                    btn.classList.add('selected');
                    selectedSize = size;
                });
                sizeSelector.appendChild(btn);
            });
            // Auto select first size
            sizeSelector.firstChild.classList.add('selected');
            selectedSize = product.sizes[0];
        }

        pageOverlay.classList.add('active');
        productModal.classList.add('open');
    };

    const closeModals = () => {
        pageOverlay.classList.remove('active');
        productModal.classList.remove('open');
        cartSidebar.classList.remove('open');
    };

    closeModalBtn.addEventListener('click', closeModals);
    pageOverlay.addEventListener('click', closeModals);

    document.getElementById('modalAddToCartBtn').addEventListener('click', () => {
        if(!selectedSize) {
            alert('يرجى اختيار المقاس أولاً');
            return;
        }
        addToCart(currentProductId, selectedSize);
        closeModals();
        setTimeout(openCart, 300); // Opens cart after modal closes
    });

    // --- Cart Actions ---
    const openCart = () => {
        pageOverlay.classList.add('active');
        cartSidebar.classList.add('open');
    };

    openCartBtn.addEventListener('click', openCart);
    closeCartBtn.addEventListener('click', closeModals);

    const updateCartDOM = () => {
        cartItemsContainer.innerHTML = '';
        let total = 0;
        let count = 0;

        if (cart.length === 0) {
            cartItemsContainer.innerHTML = '<div class="empty-cart-msg">السلة فارغة حالياً</div>';
        } else {
            cart.forEach(item => {
                total += item.price * item.qty;
                count += item.qty;
                
                const itemEl = document.createElement('div');
                itemEl.className = 'cart-item';
                // Using a unique ID based on product ID + size
                const uniqueCartItemId = `${item.id}-${item.size}`;
                
                itemEl.innerHTML = `
                    <img src="${item.image}" alt="${item.name}" class="cart-item-img">
                    <div class="cart-item-details">
                        <h4 class="cart-item-title">${item.name}</h4>
                        <div class="cart-item-size">المقاس: ${item.size}</div>
                        <div class="cart-item-price">${formatPrice(item.price)}</div>
                        <div class="cart-item-actions">
                            <div class="qty-controls">
                                <button class="qty-btn minus" data-uid="${uniqueCartItemId}">-</button>
                                <span>${item.qty}</span>
                                <button class="qty-btn plus" data-uid="${uniqueCartItemId}">+</button>
                            </div>
                            <button class="remove-item" data-uid="${uniqueCartItemId}">حذف</button>
                        </div>
                    </div>
                `;
                cartItemsContainer.appendChild(itemEl);
            });
        }

        cartTotalPrice.textContent = formatPrice(total);
        cartBadge.textContent = count;
        
        // Attach events to cart items
        document.querySelectorAll('.qty-btn.plus').forEach(btn => {
            btn.addEventListener('click', (e) => changeQty(e.target.dataset.uid, 1));
        });
        document.querySelectorAll('.qty-btn.minus').forEach(btn => {
            btn.addEventListener('click', (e) => changeQty(e.target.dataset.uid, -1));
        });
        document.querySelectorAll('.remove-item').forEach(btn => {
            btn.addEventListener('click', (e) => removeFromCart(e.target.dataset.uid));
        });
    };

    const addToCart = (id, size) => {
        const product = products.find(p => p.id === id);
        const existingItem = cart.find(item => item.id === id && item.size === size);
        
        if (existingItem) {
            existingItem.qty += 1;
        } else {
            cart.push({ ...product, size: size, qty: 1 });
        }
        updateCartDOM();
    };

    const changeQty = (uid, amount) => {
        const item = cart.find(i => `${i.id}-${i.size}` === uid);
        if (item) {
            item.qty += amount;
            if (item.qty <= 0) {
                removeFromCart(uid);
            } else {
                updateCartDOM();
            }
        }
    };

    const removeFromCart = (uid) => {
        cart = cart.filter(item => `${item.id}-${item.size}` !== uid);
        updateCartDOM();
    };

    // --- WhatsApp Checkout ---
    checkoutBtn.addEventListener('click', () => {
        if (cart.length === 0) {
            alert('عذراً، السلة فارغة. يرجى إضافة منتجات أولاً.');
            return;
        }

        const name = customerNameInput.value.trim();
        const address = customerAddressInput.value.trim();

        if (!name || !address) {
            alert('يرجى إدخال الاسم والعنوان لإتمام الطلب.');
            return;
        }

        let orderMessage = `*طلب جديد من متجر إيليت للموضة* 👕👗\n\n`;
        orderMessage += `*الاسم:* ${name}\n`;
        orderMessage += `*العنوان:* ${address}\n\n`;
        
        orderMessage += `*المنتجات:*\n`;
        let total = 0;
        cart.forEach((item, index) => {
            const itemTotal = item.price * item.qty;
            total += itemTotal;
            orderMessage += `${index + 1}. ${item.name} | المقاس: ${item.size} | الكمية: ${item.qty} | السعر: ${itemTotal} ج.م\n`;
        });
        
        orderMessage += `\n*الإجمالي المطلوب:* ${total} ج.م\n`;
        orderMessage += `\nشكراً لاختياركم إيليت للموضة!`;

        const encodedMessage = encodeURIComponent(orderMessage);
        const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;
        
        window.open(whatsappUrl, '_blank');
        
        // Reset after checkout
        cart = [];
        updateCartDOM();
        closeModals();
        customerNameInput.value = '';
        customerAddressInput.value = '';
    });

    // --- Initial Render ---
    renderProducts();
});
