// ------------------------------------------------------------------------
    // A. PRODUCT CATALOG DATA (PRICES IN INR)
    // ------------------------------------------------------------------------
    const PRODUCTS = [
      {
        id: 'aur-01',
        name: 'Sovereign 18K Carbon Tour Tennis Racket',
        brand: 'AURELIA PRO LAB',
        category: 'Racket Sports',
        price: 18499,
        oldPrice: 22999,
        rating: 4.9,
        reviews: 142,
        badge: 'Flagship Carbon',
        image: 'https://images.unsplash.com/photo-1622279457486-62dcc4a431d6?auto=format&fit=crop&w=900&q=80'
      },
      {
        id: 'aur-02',
        name: 'Imperial Grade-1 English Willow Cricket Bat',
        brand: 'KINGSTON ATELIER',
        category: 'Cricket',
        price: 24999,
        oldPrice: 29500,
        rating: 5.0,
        reviews: 98,
        badge: 'Hand-Pressed',
        image: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&w=900&q=80'
      },
      {
        id: 'aur-03',
        name: 'Vanguard Knurled Chrome Dumbbell System (24kg)',
        brand: 'IRON MONARCH',
        category: 'Strength & Conditioning',
        price: 19999,
        oldPrice: 24999,
        rating: 4.8,
        reviews: 215,
        badge: 'Bestseller',
        image: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=900&q=80'
      },
      {
        id: 'aur-04',
        name: 'AeroStride Carbon-Plated Court & Road Runners',
        brand: 'VELOCE MILANO',
        category: 'Running & Court',
        price: 13499,
        oldPrice: null,
        rating: 4.9,
        reviews: 176,
        badge: '2026 Drop',
        image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80'
      },
      {
        id: 'aur-05',
        name: 'Obsidian Aero-Frame Padel Racket (365g)',
        brand: 'AURELIA PRO LAB',
        category: 'Racket Sports',
        price: 16999,
        oldPrice: 19999,
        rating: 4.8,
        reviews: 84,
        badge: 'Tour Edition',
        image: 'https://images.unsplash.com/photo-1595435934249-5df7ed86e1c0?auto=format&fit=crop&w=900&q=80'
      },
      {
        id: 'aur-06',
        name: 'Heritage Hand-Stitched 4-Piece Leather Test Ball (Box of 6)',
        brand: 'KINGSTON ATELIER',
        category: 'Cricket',
        price: 6499,
        oldPrice: 7999,
        rating: 4.7,
        reviews: 63,
        badge: 'Alum Tanned',
        image: 'https://images.unsplash.com/photo-1589801258579-18e091f4ca26?auto=format&fit=crop&w=900&q=80'
      },
      {
        id: 'aur-07',
        name: 'Calibrated Cast-Iron Competition Kettlebell Set',
        brand: 'IRON MONARCH',
        category: 'Strength & Conditioning',
        price: 11499,
        oldPrice: null,
        rating: 4.9,
        reviews: 131,
        badge: 'Studio Grade',
        image: 'https://images.unsplash.com/photo-1517963879433-6ad2b056d712?auto=format&fit=crop&w=900&q=80'
      },
      {
        id: 'aur-08',
        name: 'Apex Court-Lock Pro Badminton & Squash Shoes',
        brand: 'VELOCE MILANO',
        category: 'Running & Court',
        price: 9899,
        oldPrice: 11999,
        rating: 4.8,
        reviews: 119,
        badge: 'Gold Edition',
        image: 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?auto=format&fit=crop&w=900&q=80'
      }
    ];

    // ------------------------------------------------------------------------
    // B. APPLICATION STATE
    // ------------------------------------------------------------------------
    let activeCategory = 'All';
    let searchTerm = '';
    let cart = [
      { ...PRODUCTS[0], qty: 1 }
    ];
    let wishlist = ['aur-02'];
    let currentUser = null;
    let authMode = 'login';

    const formatINR = (num) => '₹' + num.toLocaleString('en-IN');

    // ------------------------------------------------------------------------
    // C. RENDER PRODUCTS & LIVE COUNTERS
    // ------------------------------------------------------------------------
    function renderProducts() {
      const grid = document.getElementById('productsGrid');
      const counterLabel = document.getElementById('liveProductCounter');

      const filtered = PRODUCTS.filter((item) => {
        const matchesCat = activeCategory === 'All' || item.category === activeCategory;
        const q = searchTerm.trim().toLowerCase();
        const matchesSearch =
          !q ||
          item.name.toLowerCase().includes(q) ||
          item.brand.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q);
        return matchesCat && matchesSearch;
      });

      counterLabel.textContent = `Showing ${filtered.length} Luxury ${filtered.length === 1 ? 'Piece' : 'Pieces'}`;

      if (filtered.length === 0) {
        grid.innerHTML = `
          <div style="grid-column: 1 / -1; text-align: center; padding: 56px 20px; background: #FFF; border-radius: 18px; border: 1px solid var(--border-light);">
            <i class="fa-solid fa-magnifying-glass" style="font-size: 28px; color: var(--gold-accent); margin-bottom: 12px;"></i>
            <h3 style="color: var(--navy-primary); font-size: 18px; margin-bottom: 6px;">No matching equipment found</h3>
            <p style="color: var(--muted-text); font-size: 13.5px; margin-bottom: 18px;">Try clearing your search term or exploring another discipline.</p>
            <button class="btn-gold-primary" onclick="resetFilters()">View All Equipment</button>
          </div>
        `;
        return;
      }

      grid.innerHTML = filtered
        .map((product) => {
          const isWished = wishlist.includes(product.id);
          return `
            <article class="product-card">
              <div class="product-media">
                <img src="${product.image}" alt="${product.name}" loading="lazy" />
                <span class="product-badge">${product.badge}</span>
                <button
                  class="wishlist-toggle ${isWished ? 'active' : ''}"
                  onclick="toggleWishlist('${product.id}')"
                  aria-label="Toggle Wishlist"
                  title="${isWished ? 'Remove from Wishlist' : 'Save to Wishlist'}"
                >
                  <i class="${isWished ? 'fa-solid' : 'fa-regular'} fa-heart"></i>
                </button>
              </div>
              <div class="product-body">
                <span class="product-brand">${product.brand}</span>
                <h3 class="product-title">${product.name}</h3>
                <div class="product-rating">
                  <i class="fa-solid fa-star"></i>
                  <strong>${product.rating.toFixed(1)}</strong>
                  <span>(${product.reviews} verified reviews)</span>
                </div>
                <div class="product-footer">
                  <div class="price-block">
                    <span class="price-current">${formatINR(product.price)}</span>
                    ${product.oldPrice ? `<span class="price-old">${formatINR(product.oldPrice)}</span>` : ''}
                  </div>
                  <button class="btn-add-cart" onclick="addToCart('${product.id}')">
                    <i class="fa-solid fa-plus"></i>
                    <span>Add</span>
                  </button>
                </div>
              </div>
            </article>
          `;
        })
        .join('');
    }

    // ------------------------------------------------------------------------
    // D. CART & WISHLIST FUNCTIONS
    // ------------------------------------------------------------------------
    function updateHeaderBadges() {
      const totalCartQty = cart.reduce((sum, item) => sum + item.qty, 0);
      document.getElementById('cartCount').textContent = totalCartQty;
      document.getElementById('wishlistCount').textContent = wishlist.length;
    }

    function addToCart(productId) {
      const product = PRODUCTS.find((p) => p.id === productId);
      if (!product) return;

      const existing = cart.find((item) => item.id === productId);
      if (existing) {
        existing.qty += 1;
      } else {
        cart.push({ ...product, qty: 1 });
      }
      updateHeaderBadges();
      renderCartDrawer();
      showToast(`${product.name} added to your bag`);
    }

    function updateCartQty(productId, delta) {
      const idx = cart.findIndex((item) => item.id === productId);
      if (idx === -1) return;
      cart[idx].qty += delta;
      if (cart[idx].qty <= 0) {
        cart.splice(idx, 1);
      }
      updateHeaderBadges();
      renderCartDrawer();
    }

    function renderCartDrawer() {
      const container = document.getElementById('cartItemsContainer');
      const subtotalEl = document.getElementById('cartSubtotalDisplay');

      if (cart.length === 0) {
        container.innerHTML = `
          <div style="text-align: center; padding: 60px 16px;">
            <i class="fa-solid fa-bag-shopping" style="font-size: 32px; color: var(--gold-accent); margin-bottom: 12px;"></i>
            <p style="font-weight: 700; color: var(--navy-primary);">Your shopping bag is empty</p>
            <p style="font-size: 13px; color: var(--muted-text); margin-top: 4px;">Explore our curated pro equipment to begin.</p>
          </div>
        `;
        subtotalEl.textContent = '₹0';
        return;
      }

      let subtotal = 0;
      container.innerHTML = cart
        .map((item) => {
          subtotal += item.price * item.qty;
          return `
            <div class="drawer-item">
              <img src="${item.image}" alt="${item.name}" />
              <div style="flex: 1;">
                <span style="font-size: 10px; font-weight: 800; letter-spacing: 0.1em; color: var(--gold-accent);">${item.brand}</span>
                <h4 style="font-size: 13.5px; font-weight: 700; color: var(--navy-primary); line-height: 1.3;">${item.name}</h4>
                <p style="font-size: 14px; font-weight: 800; color: var(--rich-black); margin-top: 4px;">${formatINR(item.price * item.qty)}</p>
                <div class="qty-controls">
                  <button onclick="updateCartQty('${item.id}', -1)" aria-label="Decrease"><i class="fa-solid fa-minus" style="font-size: 11px;"></i></button>
                  <span style="font-size: 12.5px; font-weight: 700;">${item.qty}</span>
                  <button onclick="updateCartQty('${item.id}', 1)" aria-label="Increase"><i class="fa-solid fa-plus" style="font-size: 11px;"></i></button>
                </div>
              </div>
            </div>
          `;
        })
        .join('');

      subtotalEl.textContent = formatINR(subtotal);
    }

    function toggleWishlist(productId) {
      const product = PRODUCTS.find((p) => p.id === productId);
      if (!product) return;

      if (wishlist.includes(productId)) {
        wishlist = wishlist.filter((id) => id !== productId);
        showToast('Removed from your wishlist');
      } else {
        wishlist.push(productId);
        showToast(`Saved ${product.name} to wishlist`);
      }
      updateHeaderBadges();
      renderProducts();
      renderWishlistDrawer();
    }

    function renderWishlistDrawer() {
      const container = document.getElementById('wishlistItemsContainer');
      if (wishlist.length === 0) {
        container.innerHTML = `
          <div style="text-align: center; padding: 60px 16px;">
            <i class="fa-regular fa-heart" style="font-size: 32px; color: var(--gold-accent); margin-bottom: 12px;"></i>
            <p style="font-weight: 700; color: var(--navy-primary);">Your wishlist is empty</p>
            <p style="font-size: 13px; color: var(--muted-text); margin-top: 4px;">Tap the heart icon on any piece to save it here.</p>
          </div>
        `;
        return;
      }

      container.innerHTML = wishlist
        .map((id) => {
          const item = PRODUCTS.find((p) => p.id === id);
          if (!item) return '';
          return `
            <div class="drawer-item">
              <img src="${item.image}" alt="${item.name}" />
              <div style="flex: 1;">
                <span style="font-size: 10px; font-weight: 800; color: var(--gold-accent);">${item.brand}</span>
                <h4 style="font-size: 13.5px; font-weight: 700; color: var(--navy-primary);">${item.name}</h4>
                <p style="font-size: 14px; font-weight: 800; margin: 4px 0 8px;">${formatINR(item.price)}</p>
                <div style="display: flex; gap: 8px;">
                  <button class="btn-add-cart" onclick="addToCart('${item.id}'); closeAllOverlays();">Move to Bag</button>
                  <button style="font-size: 12px; color: var(--muted-text); text-decoration: underline;" onclick="toggleWishlist('${item.id}')">Remove</button>
                </div>
              </div>
            </div>
          `;
        })
        .join('');
    }

    // ------------------------------------------------------------------------
    // E. SEARCH & CATEGORY FILTERING
    // ------------------------------------------------------------------------
    function filterByCategory(category) {
      activeCategory = category;
      document.getElementById('consoleCategorySelect').value = category;

      document.querySelectorAll('.filter-pill').forEach((btn) => {
        btn.classList.toggle('active', btn.dataset.category === category);
      });

      document.querySelectorAll('.sub-nav-link').forEach((link) => {
        if (link.dataset.cat) {
          link.classList.toggle('active', link.dataset.cat === category);
        }
      });

      renderProducts();
    }

    function resetFilters() {
      activeCategory = 'All';
      searchTerm = '';
      document.getElementById('headerSearchInput').value = '';
      document.getElementById('consoleSearchInput').value = '';
      document.getElementById('consoleCategorySelect').value = 'All';
      filterByCategory('All');
    }

    // Live Header Search Suggestions
    const headerSearchInput = document.getElementById('headerSearchInput');
    const searchDropdown = document.getElementById('searchDropdown');
    const suggestionsList = document.getElementById('searchSuggestionsList');

    headerSearchInput.addEventListener('input', (e) => {
      const val = e.target.value.trim().toLowerCase();
      searchTerm = e.target.value;
      document.getElementById('consoleSearchInput').value = searchTerm;
      renderProducts();

      if (!val) {
        searchDropdown.classList.remove('active');
        return;
      }

      const matches = PRODUCTS.filter(
        (p) =>
          p.name.toLowerCase().includes(val) ||
          p.brand.toLowerCase().includes(val) ||
          p.category.toLowerCase().includes(val)
      ).slice(0, 4);

      if (matches.length === 0) {
        suggestionsList.innerHTML = `<div style="padding: 16px; font-size: 13px; color: var(--muted-text);">No equipment found for "${e.target.value}"</div>`;
      } else {
        suggestionsList.innerHTML = matches
          .map(
            (m) => `
            <div class="search-suggestion-item" onclick="selectSearchItem('${m.id}')">
              <img src="${m.image}" alt="${m.name}" />
              <div style="flex: 1;">
                <div style="font-size: 10px; font-weight: 800; color: var(--gold-accent);">${m.brand}</div>
                <div style="font-size: 13px; font-weight: 700; color: var(--navy-primary);">${m.name}</div>
              </div>
              <div style="font-weight: 800; font-size: 13.5px; color: var(--rich-black);">${formatINR(m.price)}</div>
            </div>
          `
          )
          .join('');
      }
      searchDropdown.classList.add('active');
    });

    function selectSearchItem(id) {
      const item = PRODUCTS.find((p) => p.id === id);
      if (!item) return;
      searchDropdown.classList.remove('active');
      document.getElementById('collections').scrollIntoView({ behavior: 'smooth' });
      addToCart(id);
    }

    document.addEventListener('click', (e) => {
      if (!document.getElementById('headerSearchWrap').contains(e.target)) {
        searchDropdown.classList.remove('active');
      }
    });

    // Console Bar Events
    document.getElementById('consoleSearchInput').addEventListener('input', (e) => {
      searchTerm = e.target.value;
      headerSearchInput.value = searchTerm;
      renderProducts();
    });

    document.getElementById('consoleCategorySelect').addEventListener('change', (e) => {
      filterByCategory(e.target.value);
    });

    document.getElementById('consoleSearchBtn').addEventListener('click', () => {
      document.getElementById('collections').scrollIntoView({ behavior: 'smooth' });
    });

    document.getElementById('headerSearchBtn').addEventListener('click', () => {
      searchDropdown.classList.remove('active');
      document.getElementById('collections').scrollIntoView({ behavior: 'smooth' });
    });

    document.getElementById('resetCatalogBtn').addEventListener('click', resetFilters);

    document.querySelectorAll('.filter-pill').forEach((pill) => {
      pill.addEventListener('click', () => filterByCategory(pill.dataset.category));
    });

    document.querySelectorAll('.sub-nav-link[data-cat]').forEach((link) => {
      link.addEventListener('click', () => filterByCategory(link.dataset.cat));
    });

    // ------------------------------------------------------------------------
    // F. OVERLAYS, AUTH MODAL & TOAST
    // ------------------------------------------------------------------------
    const backdrop = document.getElementById('globalBackdrop');

    function toggleDrawer(drawerId, open) {
      closeAllOverlays();
      if (open) {
        backdrop.classList.add('open');
        document.getElementById(drawerId).classList.add('open');
      }
    }

    function openAuthModal(mode) {
      closeAllOverlays();
      authMode = mode;
      const isSignup = mode === 'signup';
      document.getElementById('authModalTitle').textContent = isSignup ? 'Create Privé Account' : 'Member Sign In';
      document.getElementById('nameFieldGroup').style.display = isSignup ? 'block' : 'none';
      document.getElementById('authSwitchPrompt').textContent = isSignup ? 'Already a member?' : 'New to Aurelia Sport?';
      document.getElementById('authSwitchBtn').textContent = isSignup ? 'Log In' : 'Create an Account';

      backdrop.classList.add('open');
      document.getElementById('authModal').classList.add('open');
    }

    function closeAllOverlays() {
      backdrop.classList.remove('open');
      document.querySelectorAll('.drawer, .modal').forEach((el) => el.classList.remove('open'));
    }

    backdrop.addEventListener('click', closeAllOverlays);
    document.getElementById('openCartBtn').addEventListener('click', () => {
      renderCartDrawer();
      toggleDrawer('cartDrawer', true);
    });
    document.getElementById('openWishlistBtn').addEventListener('click', () => {
      renderWishlistDrawer();
      toggleDrawer('wishlistDrawer', true);
    });

    document.getElementById('authSwitchBtn').addEventListener('click', () => {
      openAuthModal(authMode === 'login' ? 'signup' : 'login');
    });

    document.getElementById('authForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const email = document.getElementById('authEmail').value;
      const nameInput = document.getElementById('authName').value.trim();
      const displayName = nameInput || email.split('@')[0];

      currentUser = { name: displayName, email };
      document.getElementById('authButtonsContainer').innerHTML = `
        <span style="font-size: 12.5px; font-weight: 700; color: var(--navy-primary); padding: 6px 12px; background: var(--ivory-bg); border-radius: 999px; border: 1px solid var(--gold-accent);">
          <i class="fa-solid fa-crown" style="color: var(--gold-accent); margin-right: 5px;"></i>${displayName}
        </span>
      `;
      closeAllOverlays();
      showToast(`Welcome to Aurelia Privé, ${displayName}`);
    });

    document.getElementById('checkoutBtn').addEventListener('click', () => {
      if (cart.length === 0) {
        showToast('Add equipment to your bag before checkout');
        return;
      }
      cart = [];
      updateHeaderBadges();
      renderCartDrawer();
      closeAllOverlays();
      showToast('Order confirmed! Thank you for choosing Aurelia Sport.');
    });

    document.getElementById('newsletterForm').addEventListener('submit', (e) => {
      e.preventDefault();
      e.target.reset();
      showToast('Welcome to Aurelia Privé Club!');
    });

    // ------------------------------------------------------------------------
    // G. EXPORT & DOWNLOAD COMPLETE WEBSITE AS A .ZIP PACKAGE
    // ------------------------------------------------------------------------
    async function downloadWebsiteZip() {
      if (typeof JSZip === 'undefined') {
        showToast('ZIP packager is still loading. Please try again in a second.');
        return;
      }

      try {
        showToast('Packaging AURELIA SPORT into ZIP archive...');
        const zip = new JSZip();

        // Extract standalone CSS and JS from current document for clean multi-file structure
        const styleContent = document.querySelector('style')?.innerHTML || '';
        const scriptTags = Array.from(document.querySelectorAll('script'));
        const inlineScript = scriptTags[scriptTags.length - 1]?.innerHTML || '';

        // 1. Standalone index.html (linked to external styles.css and app.js)
        const cloneDoc = document.documentElement.cloneNode(true);
        cloneDoc.querySelector('#toastBox')?.classList.remove('show');
        const clonedStyle = cloneDoc.querySelector('style');
        if (clonedStyle) {
          const linkTag = document.createElement('link');
          linkTag.rel = 'stylesheet';
          linkTag.href = 'styles.css';
          clonedStyle.replaceWith(linkTag);
        }
        const clonedScripts = cloneDoc.querySelectorAll('script');
        const lastClonedScript = clonedScripts[clonedScripts.length - 1];
        if (lastClonedScript) {
          const extScript = document.createElement('script');
          extScript.src = 'app.js';
          lastClonedScript.replaceWith(extScript);
        }

        const cleanHtml = '<!DOCTYPE html>\n' + cloneDoc.outerHTML;
        const readmeText = `# AURELIA SPORT — Luxury Sports Equipment E-Commerce\n\n## Included Files\n- index.html : Main storefront markup\n- styles.css : Deep Midnight Navy (#101C2C), Rich Black (#111111), Metallic Gold (#C6A45C), and Ivory (#F8F7F3) luxury theme\n- app.js     : Product catalog, live search, wishlist, shopping bag, and member authentication\n\n## How to Run\nOpen index.html in any modern web browser.`;

        zip.file('index.html', cleanHtml);
        zip.file('styles.css', styleContent.trim());
        zip.file('app.js', inlineScript.trim());
        zip.file('README.md', readmeText);

        const blob = await zip.generateAsync({ type: 'blob' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = 'aurelia-sport-ecommerce.zip';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);

        showToast('Downloaded aurelia-sport-ecommerce.zip!');
      } catch (err) {
        showToast('Could not generate ZIP file. Please try again.');
      }
    }

    document.getElementById('downloadZipHeaderBtn').addEventListener('click', downloadWebsiteZip);

    let toastTimer;
    function showToast(message) {
      const toast = document.getElementById('toastBox');
      document.getElementById('toastText').textContent = message;
      toast.classList.add('show');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => toast.classList.remove('show'), 3000);
    }

    // Initialize Page
    updateHeaderBadges();
    renderProducts();
    renderCartDrawer();
    renderWishlistDrawer();