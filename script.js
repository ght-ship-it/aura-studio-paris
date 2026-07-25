// ==========================================================================
// AURA Studio - Main Interactive JavaScript
// ==========================================================================

document.addEventListener('DOMContentLoaded', () => {

  // 1. Cart State & Drawer Logic
  let cart = [
    {
      id: 'aura-horizon-default',
      name: 'Enceinte AURA Horizon',
      variant: 'Finition Blanc Silex',
      price: 349,
      image: 'assets/hero_product.png',
      qty: 1
    }
  ];

  const cartDrawer = document.getElementById('cart-drawer');
  const cartOverlay = document.getElementById('cart-overlay');
  const openCartBtn = document.getElementById('open-cart-btn');
  const closeCartBtn = document.getElementById('close-cart-btn');
  const cartCounter = document.getElementById('cart-counter');
  const cartItemsContainer = document.getElementById('cart-items-container');
  const cartSubtotalEl = document.getElementById('cart-subtotal');
  const shippingMsgEl = document.getElementById('shipping-msg');
  const shippingProgressEl = document.getElementById('shipping-progress');
  const toastEl = document.getElementById('toast');
  const toastMsgEl = document.getElementById('toast-message');

  function showToast(message) {
    toastMsgEl.textContent = message;
    toastEl.classList.add('active');
    setTimeout(() => {
      toastEl.classList.remove('active');
    }, 3500);
  }

  function openCart() {
    cartDrawer.classList.add('active');
    cartOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeCart() {
    cartDrawer.classList.remove('active');
    cartOverlay.classList.remove('active');
    document.body.style.overflow = '';
  }

  openCartBtn?.addEventListener('click', openCart);
  closeCartBtn?.addEventListener('click', closeCart);
  cartOverlay?.addEventListener('click', closeCart);

  function updateCartUI() {
    const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);

    if (cartCounter) cartCounter.textContent = totalItems;
    if (cartSubtotalEl) cartSubtotalEl.textContent = `${subtotal}€`;

    // Free shipping threshold (80€)
    const threshold = 80;
    if (subtotal >= threshold) {
      shippingMsgEl.innerHTML = `🎉 Vous bénéficiez de la <strong>livraison express gratuite</strong> !`;
      shippingProgressEl.style.width = '100%';
    } else {
      const remaining = threshold - subtotal;
      const pct = Math.min(100, Math.round((subtotal / threshold) * 100));
      shippingMsgEl.innerHTML = `Plus que <strong>${remaining}€</strong> pour la livraison gratuite !`;
      shippingProgressEl.style.width = `${pct}%`;
    }

    // Render Items
    if (cart.length === 0) {
      cartItemsContainer.innerHTML = `<p style="text-align: center; color: var(--text-muted); padding: 3rem 0;">Votre panier est vide.</p>`;
    } else {
      cartItemsContainer.innerHTML = cart.map((item, idx) => `
        <div class="cart-item">
          <img src="${item.image}" alt="${item.name}" class="cart-item-img">
          <div class="cart-item-details">
            <h5>${item.name}</h5>
            <div class="cart-item-variant">${item.variant}</div>
            <div class="cart-item-price">${item.price}€ x ${item.qty}</div>
          </div>
          <button style="color: var(--text-light); font-size: 1.2rem; align-self: flex-start;" onclick="removeItem(${idx})">&times;</button>
        </div>
      `).join('');
    }
  }

  window.removeItem = (index) => {
    cart.splice(index, 1);
    updateCartUI();
  };

  function addToCart(name, price, image, variant = 'Édition Standard', qty = 1) {
    const existingIndex = cart.findIndex(item => item.name === name && item.variant === variant);
    if (existingIndex > -1) {
      cart[existingIndex].qty += qty;
    } else {
      cart.push({
        id: Date.now().toString(),
        name,
        variant,
        price: Number(price),
        image,
        qty
      });
    }
    updateCartUI();
    openCart();
    showToast(`✨ ${name} ajouté au panier !`);
  }

  // 2. Customizer Section Logic
  const swatchBtns = document.querySelectorAll('.swatch-btn');
  const colorNameEl = document.getElementById('color-name');
  const customizerImg = document.getElementById('customizer-img');
  const qtyValInput = document.getElementById('qty-val');
  const qtyMinusBtn = document.getElementById('qty-minus');
  const qtyPlusBtn = document.getElementById('qty-plus');
  const addFeaturedBtn = document.getElementById('add-featured-btn');

  let selectedColor = 'Céramique Blanc Silex';
  let selectedImg = 'assets/hero_product.png';

  swatchBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      swatchBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      selectedColor = btn.dataset.color;
      selectedImg = btn.dataset.img;
      if (colorNameEl) colorNameEl.textContent = selectedColor;
      if (customizerImg) {
        customizerImg.style.opacity = '0.3';
        setTimeout(() => {
          customizerImg.src = selectedImg;
          customizerImg.style.opacity = '1';
        }, 150);
      }
    });
  });

  qtyMinusBtn?.addEventListener('click', () => {
    let val = parseInt(qtyValInput.value) || 1;
    if (val > 1) {
      qtyValInput.value = val - 1;
    }
  });

  qtyPlusBtn?.addEventListener('click', () => {
    let val = parseInt(qtyValInput.value) || 1;
    qtyValInput.value = val + 1;
  });

  addFeaturedBtn?.addEventListener('click', () => {
    const qty = parseInt(qtyValInput.value) || 1;
    addToCart('Enceinte AURA Horizon', 349, selectedImg, `Finition ${selectedColor}`, qty);
  });

  // 3. Quick Add for Bestsellers
  const quickAddBtns = document.querySelectorAll('.quick-add-btn');
  quickAddBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const name = btn.dataset.name;
      const price = btn.dataset.price;
      const img = btn.dataset.img;
      addToCart(name, price, img);
    });
  });

  // 4. Header Scroll Shadow Effect
  const header = document.getElementById('main-header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // 5. Newsletter Form Handling
  const newsletterForm = document.getElementById('newsletter-form');
  newsletterForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    showToast('🎉 Code AURA15 (-15%) copié & activé ! Merci de votre confiance.');
    newsletterForm.reset();
  });

  // 6. Checkout Button
  const checkoutBtn = document.getElementById('checkout-btn');
  checkoutBtn?.addEventListener('click', () => {
    if (cart.length === 0) {
      showToast('Votre panier est vide.');
      return;
    }
    showToast('🚀 Redirection vers la caisse sécurisée...');
  });

  // Initial UI Render
  updateCartUI();
});
