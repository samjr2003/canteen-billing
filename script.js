const menuData = {
    breakfast: [
        { id: 'b1', name: 'Idli (2 pcs)', price: 30, image: 'https://placehold.co/200x150?text=Idli' },
        { id: 'b2', name: 'Medu Vada', price: 20, image: 'https://placehold.co/200x150?text=Medu+Vada' },
        { id: 'b3', name: 'Masala Dosa', price: 50, image: 'https://placehold.co/200x150?text=Masala+Dosa' },
        { id: 'b4', name: 'Poori Saggu', price: 45, image: 'https://placehold.co/200x150?text=Poori' },
        { id: 'b5', name: 'Rava Upma', price: 35, image: 'https://placehold.co/200x150?text=Upma' },
        { id: 'b6', name: 'Pongal', price: 40, image: 'https://placehold.co/200x150?text=Pongal' },
        { id: 'b7', name: 'Onion Uttapam', price: 55, image: 'https://placehold.co/200x150?text=Uttapam' },
    ],
    lunch: [
        { id: 'l1', name: 'Veg Biryani', price: 80, image: 'https://placehold.co/200x150?text=Veg+Biryani' },
        { id: 'l2', name: 'Fried Rice', price: 70, image: 'https://placehold.co/200x150?text=Fried+Rice' },
        { id: 'l3', name: 'Curd Rice', price: 50, image: 'https://placehold.co/200x150?text=Curd+Rice' },
        { id: 'l4', name: 'South Meals', price: 100, image: 'https://placehold.co/200x150?text=South+Meals' },
        { id: 'l5', name: 'Chapati Curry', price: 60, image: 'https://placehold.co/200x150?text=Chapati' },
        { id: 'l6', name: 'Mini Meals', price: 65, image: 'https://placehold.co/200x150?text=Mini+Meals' },
        { id: 'l7', name: 'Paneer Butter Masala', price: 110, image: 'https://placehold.co/200x150?text=Paneer+Masala' },
        { id: 'l8', name: 'Jeera Rice', price: 90, image: 'https://placehold.co/200x150?text=Jeera+Rice' },
        { id: 'l9', name: 'Veg Thali', price: 120, image: 'https://placehold.co/200x150?text=Veg+Thali' },
        { id: 'l10', name: 'Dal Fry & Rice', price: 80, image: 'https://placehold.co/200x150?text=Dal+Rice' },
        { id: 'l11', name: 'Gobi Manchurian', price: 90, image: 'https://placehold.co/200x150?text=Gobi' },
        { id: 'l12', name: 'Mushroom Briyani', price: 100, image: 'https://placehold.co/200x150?text=Mushroom' },
    ],
    snacks: [
        { id: 's1', name: 'Pani Puri', price: 40, image: 'https://placehold.co/200x150?text=Pani+Puri' },
        { id: 's2', name: 'Bhel Puri', price: 40, image: 'https://placehold.co/200x150?text=Bhel+Puri' },
        { id: 's3', name: 'Masala Puri', price: 45, image: 'https://placehold.co/200x150?text=Masala+Puri' },
        { id: 's4', name: 'Samosa (2 pcs)', price: 30, image: 'https://placehold.co/200x150?text=Samosa' },
        { id: 's5', name: 'Sev Puri', price: 40, image: 'https://placehold.co/200x150?text=Sev+Puri' },
        { id: 's6', name: 'Dahi Puri', price: 50, image: 'https://placehold.co/200x150?text=Dahi+Puri' },
        { id: 's7', name: 'Pav Bhaji', price: 70, image: 'https://placehold.co/200x150?text=Pav+Bhaji' },
        { id: 's8', name: 'Vada Pav', price: 25, image: 'https://placehold.co/200x150?text=Vada+Pav' },
        { id: 's9', name: 'Aloo Tikki', price: 40, image: 'https://placehold.co/200x150?text=Aloo+Tikki' },
    ],
    hotDrinks: [
        { id: 'h1', name: 'Masala Chai', price: 15, image: 'https://placehold.co/200x150?text=Chai' },
        { id: 'h2', name: 'Filter Coffee', price: 20, image: 'https://placehold.co/200x150?text=Coffee' },
        { id: 'h3', name: 'Hot Boost', price: 25, image: 'https://placehold.co/200x150?text=Boost' },
        { id: 'h4', name: 'Badam Milk', price: 30, image: 'https://placehold.co/200x150?text=Badam+Milk' },
        { id: 'h5', name: 'Lemon Tea', price: 15, image: 'https://placehold.co/200x150?text=Lemon+Tea' },
        { id: 'h6', name: 'Ginger Tea', price: 15, image: 'https://placehold.co/200x150?text=Ginger+Tea' },
    ],
    coldDrinks: [
        { id: 'c1', name: 'Fruit Juice', price: 50, image: 'https://placehold.co/200x150?text=Juice' },
        { id: 'c2', name: 'Fresh Lime Soda', price: 25, image: 'https://placehold.co/200x150?text=Soda' },
        { id: 'c3', name: 'Sweet Lassi', price: 40, image: 'https://placehold.co/200x150?text=Lassi' },
        { id: 'c4', name: 'Chocolate Shake', price: 60, image: 'https://placehold.co/200x150?text=Choco+Shake' },
        { id: 'c5', name: 'Oreo Shake', price: 70, image: 'https://placehold.co/200x150?text=Oreo+Shake' },
        { id: 'c6', name: 'Cold Coffee', price: 50, image: 'https://placehold.co/200x150?text=Cold+Coffee' },
    ],
    coldDrinks: [
        { id: 'c1', name: 'Fruit Juice', price: 50, image: 'https://placehold.co/200x150?text=Juice' },
        { id: 'c2', name: 'Fresh Lime Soda', price: 25, image: 'https://placehold.co/200x150?text=Soda' },
        { id: 'c3', name: 'Sweet Lassi', price: 40, image: 'https://placehold.co/200x150?text=Lassi' },
        { id: 'c4', name: 'Chocolate Shake', price: 60, image: 'https://placehold.co/200x150?text=Choco+Shake' },
        { id: 'c5', name: 'Oreo Shake', price: 70, image: 'https://placehold.co/200x150?text=Oreo+Shake' },
        { id: 'c6', name: 'Cold Coffee', price: 50, image: 'https://placehold.co/200x150?text=Cold+Coffee' },
    ]
};

// Mock Data
const students = {
    'STU001': { name: 'Rahul Sharma', dept: 'CS', balance: 500 },
    'STU002': { name: 'Priya Patel', dept: 'EC', balance: 150 }, // Low balance for testing
    'STU003': { name: 'Amit Singh', dept: 'ME', balance: 1000 }
};

const departments = {
    'DEPT_CS': { name: 'Computer Science', budget: 5000 },
    'DEPT_EC': { name: 'Electronics', budget: 2000 }
};

// State
// State
let cart = [];
let currentCategory = 'breakfast';
let paymentMode = 'cash'; // 'cash', 'student', 'dept'
let verifiedAccount = null;
const TAX_RATE = 0.05;

// DOM Elements
const menuGrid = document.getElementById('menu-grid');
const cartContainer = document.getElementById('cart-items');
const subtotalEl = document.getElementById('subtotal');
const taxEl = document.getElementById('tax');
const totalEl = document.getElementById('total');
const categoryBtns = document.querySelectorAll('.cat-btn');
const timeDisplay = document.getElementById('time-display');
const printBtn = document.getElementById('print-btn');
const printModal = document.getElementById('print-modal');
const closeModalBtn = document.getElementById('close-modal');
const receiptBody = document.getElementById('receipt-body');
const searchInput = document.getElementById('search-input');

// Payment UI Elements
const modeBtns = document.querySelectorAll('.mode-btn');
const paymentInputArea = document.getElementById('payment-input-area');
const accountIdInput = document.getElementById('account-id');
const verifyBtn = document.getElementById('verify-btn');
const accountInfo = document.getElementById('account-info');

// Initialize
function init() {
    renderMenu(currentCategory);
    updateTime();
    setInterval(updateTime, 60000); // Update every minute
}

// Update Time
function updateTime() {
    const now = new Date();
    timeDisplay.textContent = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

// Render Menu Items
function renderMenu(category, query = '') {
    menuGrid.innerHTML = '';
    const items = category ? menuData[category] : getAllItems();

    let filteredItems = items;
    if (query) {
        filteredItems = getAllItems().filter(item =>
            item.name.toLowerCase().includes(query.toLowerCase())
        );
    }

    filteredItems.forEach(item => {
        const card = document.createElement('div');
        card.className = 'menu-item';
        card.innerHTML = `
            <div class="item-img-container">
                <img src="${item.image}" alt="${item.name}" class="item-img">
            </div>
            <div class="item-details">
                <div class="item-name">${item.name}</div>
                <div class="item-price">
                    ₹${item.price}
                    <div class="add-btn">+</div>
                </div>
            </div>
        `;
        card.onclick = () => addToCart(item);
        menuGrid.appendChild(card);
    });
}

function getAllItems() {
    return Object.values(menuData).flat();
}

// Cart Logic
function addToCart(item) {
    const existingItem = cart.find(i => i.id === item.id);
    if (existingItem) {
        existingItem.qty++;
    } else {
        cart.push({ ...item, qty: 1 });
    }
    renderCart();
}

function updateQty(id, change) {
    const item = cart.find(i => i.id === id);
    if (item) {
        item.qty += change;
        if (item.qty <= 0) {
            cart = cart.filter(i => i.id !== id);
        }
    }
    renderCart();
}

function removeItem(id) {
    cart = cart.filter(i => i.id !== id);
    renderCart();
}

function renderCart() {
    cartContainer.innerHTML = '';

    if (cart.length === 0) {
        cartContainer.innerHTML = `
            <div class="empty-state" style="text-align:center; padding: 2rem; color: var(--text-muted);">
                <span style="font-size: 2rem;">🛒</span>
                <p style="margin-top: 10px;">Cart is empty</p>
            </div>
        `;
        subtotalEl.textContent = '₹0.00';
        taxEl.textContent = '₹0.00';
        totalEl.textContent = '₹0.00';
        return;
    }

    let subtotal = 0;

    cart.forEach(item => {
        const itemTotal = item.price * item.qty;
        subtotal += itemTotal;

        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <div class="cart-item-info">
                <h4>${item.name}</h4>
                <p>₹${item.price} x ${item.qty}</p>
            </div>
            <div class="cart-item-controls">
                <button class="qty-btn" onclick="updateQty('${item.id}', -1)">−</button>
                <span class="qty">${item.qty}</span>
                <button class="qty-btn" onclick="updateQty('${item.id}', 1)">+</button>
            </div>
            <button class="delete-btn" onclick="removeItem('${item.id}')">🗑️</button>
        `;
        cartContainer.appendChild(cartItem);
    });

    const tax = subtotal * TAX_RATE;
    const total = subtotal + tax;

    subtotalEl.textContent = `₹${subtotal.toFixed(2)}`;
    taxEl.textContent = `₹${tax.toFixed(2)}`;
    totalEl.textContent = `₹${total.toFixed(2)}`;
}

// Event Listeners
categoryBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Remove active class
        categoryBtns.forEach(b => b.classList.remove('active'));
        // Add active class
        btn.classList.add('active');

        currentCategory = btn.dataset.category;
        renderMenu(currentCategory);
        searchInput.value = ''; // Clear search when changing category
    });
});

searchInput.addEventListener('input', (e) => {
    renderMenu(null, e.target.value);
});

// Print Modal Logic
// Payment Mode Switching
modeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        modeBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        paymentMode = btn.dataset.mode;

        // Reset state
        verifiedAccount = null;
        accountIdInput.value = '';
        accountInfo.innerHTML = '';
        accountInfo.className = 'account-info';

        if (paymentMode === 'cash') {
            paymentInputArea.style.display = 'none';
        } else {
            paymentInputArea.style.display = 'block';
            accountIdInput.placeholder = paymentMode === 'student' ? 'Enter Student ID' : 'Enter Dept Code';
        }
    });
});

// Verify Account Logic
verifyBtn.addEventListener('click', () => {
    const id = accountIdInput.value.trim().toUpperCase();
    if (!id) return;

    if (paymentMode === 'student') {
        const student = students[id];
        if (student) {
            verifiedAccount = { id, ...student, type: 'student' };
            accountInfo.innerHTML = `✅ ${student.name} (${student.dept}) <br> Balance: ₹${student.balance}`;
            accountInfo.className = 'account-info success';
        } else {
            verifiedAccount = null;
            accountInfo.innerHTML = `❌ Student not found`;
            accountInfo.className = 'account-info error';
        }
    } else if (paymentMode === 'dept') {
        const dept = departments[id];
        if (dept) {
            verifiedAccount = { id, ...dept, type: 'dept' };
            accountInfo.innerHTML = `✅ ${dept.name} <br> Budget: ₹${dept.budget}`;
            accountInfo.className = 'account-info success';
        } else {
            verifiedAccount = null;
            accountInfo.innerHTML = `❌ Department not found`;
            accountInfo.className = 'account-info error';
        }
    }
});

// Checkout & Print Logic
printBtn.addEventListener('click', () => {
    if (cart.length === 0) return alert("Cart is empty!");

    // Calculate Totals
    let subtotal = 0;
    cart.forEach(item => subtotal += item.price * item.qty);
    const tax = subtotal * TAX_RATE;
    const total = subtotal + tax;

    // Payment Validation
    if (paymentMode !== 'cash') {
        if (!verifiedAccount) {
            return alert("Please verify account first!");
        }

        if (paymentMode === 'student') {
            if (verifiedAccount.balance < total) {
                return alert(`Insufficient Balance! Short by ₹${(total - verifiedAccount.balance).toFixed(2)}`);
            }
            // Deduct
            students[verifiedAccount.id].balance -= total;
            alert(`Payment Successful! New Balance: ₹${students[verifiedAccount.id].balance.toFixed(2)}`);
        } else if (paymentMode === 'dept') {
            if (verifiedAccount.budget < total) {
                return alert(`Budget Exceeded! Short by ₹${(total - verifiedAccount.budget).toFixed(2)}`);
            }
            // Deduct
            departments[verifiedAccount.id].budget -= total;
            alert(`Department Budget Authenticated. Remaining: ₹${departments[verifiedAccount.id].budget.toFixed(2)}`);
        }
    }

    // Generate Receipt
    receiptBody.innerHTML = '';
    cart.forEach(item => {
        const itemTotal = item.price * item.qty;
        const row = document.createElement('div');
        row.className = 'receipt-row';
        row.innerHTML = `
            <span>${item.name} x${item.qty}</span>
            <span>₹${itemTotal.toFixed(2)}</span>
        `;
        receiptBody.appendChild(row);
    });

    const summaryHTML = `
        <hr style="margin: 10px 0; border: 0; border-top: 1px dashed #ccc;">
        <div class="receipt-row"><strong>Subtotal</strong> <span>₹${subtotal.toFixed(2)}</span></div>
        <div class="receipt-row"><strong>Tax (5%)</strong> <span>₹${tax.toFixed(2)}</span></div>
        <div class="receipt-row" style="font-size: 1.1rem; margin-top: 10px;"><strong>TOTAL</strong> <span>₹${total.toFixed(2)}</span></div>
        <div class="receipt-row" style="margin-top: 10px; font-size: 0.8rem; color: #666;">
            Payment: ${paymentMode.toUpperCase()} ${verifiedAccount ? `(${verifiedAccount.id})` : ''}
        </div>
    `;
    receiptBody.insertAdjacentHTML('beforeend', summaryHTML);

    printModal.classList.add('active');

    // Clear state after print interaction (simulating new order)
    /* 
    cart = [];
    renderCart();
    */
});

closeModalBtn.addEventListener('click', () => {
    printModal.classList.remove('active');
});

init();
