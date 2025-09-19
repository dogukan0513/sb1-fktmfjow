// Global JavaScript for the theme

// Add to cart functionality
function addToCart(variantId, quantity = 1) {
  const formData = {
    'items': [{
      'id': variantId,
      'quantity': quantity
    }]
  };

  fetch('/cart/add.js', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(formData)
  })
  .then(response => response.json())
  .then(data => {
    // Update cart count
    updateCartCount();
    // Show notification
    showCartNotification('Item added to cart!');
  })
  .catch((error) => {
    console.error('Error:', error);
    showCartNotification('Error adding item to cart', 'error');
  });
}

// Update cart count in header
function updateCartCount() {
  fetch('/cart.js')
    .then(response => response.json())
    .then(cart => {
      const cartCountElements = document.querySelectorAll('.cart-count');
      cartCountElements.forEach(element => {
        element.textContent = cart.item_count;
        element.style.display = cart.item_count > 0 ? 'flex' : 'none';
      });
    });
}

// Show cart notification
function showCartNotification(message, type = 'success') {
  // Remove existing notifications
  const existingNotifications = document.querySelectorAll('.cart-notification');
  existingNotifications.forEach(notification => notification.remove());

  // Create new notification
  const notification = document.createElement('div');
  notification.className = `cart-notification ${type}`;
  notification.innerHTML = `
    <div class="flex items-center justify-between">
      <span>${message}</span>
      <button onclick="this.parentElement.parentElement.remove()" class="ml-4 text-gray-500 hover:text-gray-700">
        ×
      </button>
    </div>
  `;

  document.body.appendChild(notification);

  // Auto remove after 3 seconds
  setTimeout(() => {
    if (notification.parentElement) {
      notification.remove();
    }
  }, 3000);
}

// Initialize cart count on page load
document.addEventListener('DOMContentLoaded', function() {
  updateCartCount();
});

// Product variant selection
document.addEventListener('DOMContentLoaded', function() {
  const productForm = document.getElementById('product-form');
  if (productForm) {
    const variantSelectors = productForm.querySelectorAll('input[type="radio"]');
    const productSelect = document.getElementById('product-select');
    
    variantSelectors.forEach(selector => {
      selector.addEventListener('change', function() {
        updateVariantSelection();
      });
    });
    
    function updateVariantSelection() {
      const selectedOptions = [];
      variantSelectors.forEach(selector => {
        if (selector.checked) {
          selectedOptions.push(selector.value);
        }
      });
      
      // Find matching variant
      const variants = JSON.parse(productSelect.dataset.variants || '[]');
      const matchingVariant = variants.find(variant => {
        return selectedOptions.every(option => variant.options.includes(option));
      });
      
      if (matchingVariant) {
        productSelect.value = matchingVariant.id;
        // Update price if needed
        const priceElement = document.querySelector('.product-price');
        if (priceElement && matchingVariant.price) {
          priceElement.textContent = formatMoney(matchingVariant.price);
        }
      }
    }
  }
});

// Format money helper
function formatMoney(cents, format = '${{amount}}') {
  const value = (cents / 100).toFixed(2);
  return format.replace('{{amount}}', value);
}

// Mobile menu toggle
function toggleMobileMenu() {
  const menu = document.getElementById('mobile-menu');
  if (menu) {
    menu.classList.toggle('hidden');
  }
}

// Search functionality
document.addEventListener('DOMContentLoaded', function() {
  const searchForm = document.querySelector('form[action="/search"]');
  if (searchForm) {
    const searchInput = searchForm.querySelector('input[name="q"]');
    if (searchInput) {
      searchInput.addEventListener('input', debounce(function() {
        // Implement predictive search if needed
      }, 300));
    }
  }
});

// Debounce helper
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

// Lazy loading for images
document.addEventListener('DOMContentLoaded', function() {
  if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          img.src = img.dataset.src;
          img.classList.remove('lazy');
          imageObserver.unobserve(img);
        }
      });
    });

    document.querySelectorAll('img[data-src]').forEach(img => {
      imageObserver.observe(img);
    });
  }
});