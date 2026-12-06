
// 1. Mobile Navigation Menu Toggle
const hamburgerBtn = document.getElementById('hamburger-btn');
const navLinks = document.getElementById('nav-links');

// Check if the hamburger button exists on the page before adding a click listener
if (hamburgerBtn && navLinks) {
  hamburgerBtn.addEventListener('click', () => {
    // Toggles the 'show' class to open or close the mobile dropdown menu
    navLinks.classList.toggle('show');
  });
}

// 2. Persistent shopping cart (saved across all 5 html pages)
// Load saved cart items from browser localStorage, or start with an empty array
let cart = JSON.parse(localStorage.getItem('nevokCart')) || [];

const cartDrawer = document.getElementById('cart-drawer');
const cartItemsContainer = document.getElementById('cart-items');
const cartCountEl = document.getElementById('cart-count');
const cartTotalEl = document.getElementById('cart-total');

// Function to open or close the slide-out cart drawer
function toggleCart() {
  if (cartDrawer) {
    cartDrawer.classList.toggle('open');
  }
}

// Function to add a food or drink item to the cart
function addToCart(name, price) {
  // Check if the item already exists in the cart array
  const existingItem = cart.find(item => item.name === name);

  if (existingItem) {
    existingItem.qty += 1; // Increase quantity if already added
  } else {
    cart.push({ name: name, price: price, qty: 1 }); // Add new item object
  }

  saveAndRenderCart();
  if (cartDrawer && !cartDrawer.classList.contains('open')) {
    cartDrawer.classList.add('open'); // Automatically open cart to confirm addition
  }
}

// Function to remove an item completely from the cart
function removeFromCart(index) {
  cart.splice(index, 1); // Removes 1 element at the given array index
  saveAndRenderCart();
}

// Saves cart to localStorage and updates the HTML display
function saveAndRenderCart() {
  // Store updated cart as a JSON string so other pages can read it
  localStorage.setItem('nevokCart', JSON.stringify(cart));

  let totalItems = 0;
  let totalPrice = 0;

  if (cartItemsContainer) {
    cartItemsContainer.innerHTML = ''; // Clear current list before re-drawing

    if (cart.length === 0) {
      cartItemsContainer.innerHTML = '<p>Your order tray is currently empty.</p>';
    } else {
      cart.forEach((item, index) => {
        totalItems += item.qty;
        totalPrice += item.price * item.qty;

        // Create HTML row for each item in the cart
        const row = document.createElement('div');
        row.className = 'cart-item-row';
        row.innerHTML = `
          <div>
            <strong>${item.name}</strong><br>
            <small>UGX ${item.price.toFixed(2)} x ${item.qty}</small>
          </div>
          <button onclick="removeFromCart(${index})" style="background:none;border:none;color:#B00020;cursor:pointer;font-weight:bold;">Remove</button>
        `;
        cartItemsContainer.appendChild(row);
      });
    }
  }

  // Update badge counter in navbar and total price at bottom of drawer
  if (cartCountEl) cartCountEl.textContent = totalItems;
  if (cartTotalEl) cartTotalEl.textContent = totalPrice.toFixed(2);
}

// Checkout button handler
function checkoutOrder() {
  if (cart.length === 0) {
    alert('Please add at least one item from our menu before checking out.');
    return;
  }
  alert('Thank you for ordering from Nevok Cafe! Your freshly prepared order will be ready shortly.');
  cart = []; // Empty the cart after checkout
  saveAndRenderCart();
  toggleCart();
}

// Run once when any page loads so the cart count is always accurate
saveAndRenderCart();

// 3. MENU category filtering (for pages/menu.html)
function filterMenu(category, clickedBtn) {
  const cards = document.querySelectorAll('.menu-card');
  const buttons = document.querySelectorAll('.filter-btn');

  // Highlight the active filter button
  buttons.forEach(btn => btn.classList.remove('active'));
  if (clickedBtn) clickedBtn.classList.add('active');

  // Show or hide cards based on their data-category attribute
  cards.forEach(card => {
    const itemCategory = card.getAttribute('data-category');
    if (category === 'all' || itemCategory === category) {
      card.style.display = 'flex';
    } else {
      card.style.display = 'none';
    }
  });
}

/*Table reservation & Contact form handler (for pages/contact.html)*/
const bookingForm = document.getElementById('booking-form');

if (bookingForm) {
  bookingForm.addEventListener('submit', function (event) {
    event.preventDefault(); // Prevents the page from refreshing on submit
    const guestName = document.getElementById('guest-name').value;
    const bookingDate = document.getElementById('booking-date').value;
    const guests = document.getElementById('guest-count').value;

    alert(`Reservation Confirmed for ${guestName} (${guests} guests) on ${bookingDate}. We look forward to welcoming you to Nevok Cafe!`);
    bookingForm.reset(); // Clears all input fields
  });
}