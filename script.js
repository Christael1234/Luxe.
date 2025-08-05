// Mobile Navigation
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
   hamburger.classList.toggle('active');
   navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', () => {
   hamburger.classList.remove('active');
   navMenu.classList.remove('active');
}));

// Cart functionality
let cartCount = 0;
const cartCountElement = document.querySelector('.cart-count');
const addToCartButtons = document.querySelectorAll('.add-to-cart');

addToCartButtons.forEach(button => {
   button.addEventListener('click', () => {
      cartCount++;
      cartCountElement.textContent = cartCount;

      // Add animation to cart icon
      const cartIcon = document.querySelector('.cart-icon');
      cartIcon.style.transform = 'scale(1.2)';
      setTimeout(() => {
         cartIcon.style.transform = 'scale(1)';
      }, 200);

      // Show success message
      showNotification('Product added to cart!', 'success');
   });
});

// Quick view functionality
const quickViewButtons = document.querySelectorAll('.quick-view');

quickViewButtons.forEach(button => {
   button.addEventListener('click', (e) => {
      e.stopPropagation();
      const productCard = button.closest('.product-card');
      const productName = productCard.querySelector('h3').textContent;
      const productPrice = productCard.querySelector('.price').textContent;

      showQuickViewModal(productName, productPrice);
   });
});

// Newsletter form
const newsletterForm = document.querySelector('.newsletter-form');
if (newsletterForm) {
   newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = newsletterForm.querySelector('input').value;

      if (email) {
         showNotification('Thank you for subscribing!', 'success');
         newsletterForm.reset();
      }
   });
}

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
   anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
         target.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
         });
      }
   });
});

// Navbar background on scroll
window.addEventListener('scroll', () => {
   const navbar = document.querySelector('.navbar');
   if (window.scrollY > 100) {
      navbar.style.background = 'rgba(255, 255, 255, 0.98)';
      navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
   } else {
      navbar.style.background = 'rgba(255, 255, 255, 0.95)';
      navbar.style.boxShadow = 'none';
   }
});

// Intersection Observer for animations
const observerOptions = {
   threshold: 0.1,
   rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
   entries.forEach(entry => {
      if (entry.isIntersecting) {
         entry.target.style.opacity = '1';
         entry.target.style.transform = 'translateY(0)';
      }
   });
}, observerOptions);

// Observe elements for animation
document.querySelectorAll('.product-card, .category-card').forEach(el => {
   el.style.opacity = '0';
   el.style.transform = 'translateY(30px)';
   el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
   observer.observe(el);
});

// Notification system
function showNotification(message, type = 'info') {
   // Remove existing notifications
   const existingNotification = document.querySelector('.notification');
   if (existingNotification) {
      existingNotification.remove();
   }

   // Create notification element
   const notification = document.createElement('div');
   notification.className = `notification notification-${type}`;
   notification.innerHTML = `
        <div class="notification-content">
            <span class="notification-message">${message}</span>
            <button class="notification-close">&times;</button>
        </div>
    `;

   // Add styles
   notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#4CAF50' : '#2196F3'};
        color: white;
        padding: 15px 20px;
        border-radius: 10px;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
        z-index: 10000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
        max-width: 300px;
    `;

   // Add to page
   document.body.appendChild(notification);

   // Animate in
   setTimeout(() => {
      notification.style.transform = 'translateX(0)';
   }, 100);

   // Close button functionality
   const closeButton = notification.querySelector('.notification-close');
   closeButton.addEventListener('click', () => {
      notification.style.transform = 'translateX(100%)';
      setTimeout(() => {
         notification.remove();
      }, 300);
   });

   // Auto remove after 5 seconds
   setTimeout(() => {
      if (notification.parentNode) {
         notification.style.transform = 'translateX(100%)';
         setTimeout(() => {
            notification.remove();
         }, 300);
      }
   }, 5000);
}

// Quick view modal
function showQuickViewModal(productName, productPrice) {
   // Remove existing modal
   const existingModal = document.querySelector('.quick-view-modal');
   if (existingModal) {
      existingModal.remove();
   }

   // Create modal
   const modal = document.createElement('div');
   modal.className = 'quick-view-modal';
   modal.innerHTML = `
        <div class="modal-overlay">
            <div class="modal-content">
                <div class="modal-header">
                    <h3>${productName}</h3>
                    <button class="modal-close">&times;</button>
                </div>
                <div class="modal-body">
                    <div class="product-preview">
                        <img src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80" alt="${productName}">
                    </div>
                    <div class="product-details">
                        <h4>${productName}</h4>
                        <p class="product-description">Experience premium quality and innovative design with this exceptional product.</p>
                        <div class="product-price">
                            <span class="price">${productPrice}</span>
                            <span class="original-price">$${parseInt(productPrice.replace('$', '')) + 100}</span>
                        </div>
                        <div class="product-options">
                            <div class="quantity-selector">
                                <label>Quantity:</label>
                                <select>
                                    <option value="1">1</option>
                                    <option value="2">2</option>
                                    <option value="3">3</option>
                                    <option value="4">4</option>
                                    <option value="5">5</option>
                                </select>
                            </div>
                        </div>
                        <button class="add-to-cart-modal">Add to Cart</button>
                    </div>
                </div>
            </div>
        </div>
    `;

   //    // Add styles
   //    modal.style.cssText = `
   //    position: fixed;
   //    top: 0;
   //    left: 0;
   //    width: 100%;
   //    height: 100%;
   //    z-index: 10000;
   //    display: flex;
   //    align-items: center;
   //    justify-content: center;
   //    padding: 20px;
   //    box-sizing: border-box;
   // `;

   //    const overlay = modal.querySelector('.modal-overlay');
   //    overlay.style.cssText = `
   //    position: absolute;
   //    top: 0;
   //    left: 0;
   //    width: 100%;
   //    height: 100%;
   //    background: rgba(0, 0, 0, 0.5);
   //    display: flex;
   //    align-items: center;
   //    justify-content: center;
   //    padding: 20px;
   //    box-sizing: border-box;
   // `;

   //    const content = modal.querySelector('.modal-content');
   //    content.style.cssText = `
   //    background: white;
   //    border-radius: 20px;
   //    max-width: 600px;
   //    width: 100%;
   //    max-height: 80vh;
   //    overflow-y: auto;
   //    padding: 20px;
   //    position: relative;
   //    transform: scale(0.95);
   //    opacity: 0;
   //    transition: all 0.3s ease;
   //    box-sizing: border-box;
   // `;



   //    // Add image-specific styling
   //    const images = content.querySelectorAll('img');
   //    images.forEach(img => {
   //       img.style.cssText = `
   //        max-width: 100%;
   //        height: auto;
   //        display: block;
   //        margin-bottom: 15px;
   //        border-radius: 10px;
   //    `;
   //    });


   modal.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    z-index: 10000;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 20px;
    box-sizing: border-box;
`;

   const overlay = modal.querySelector('.modal-overlay');
   overlay.style.cssText = `
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.5);
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 20px;
    box-sizing: border-box;
`;

   const content = modal.querySelector('.modal-content');
   content.style.cssText = `
    background: white;
    border-radius: 20px;
    max-width: 600px;
    width: 100%;
    max-height: 80vh;
    overflow-y: auto;
    padding: 20px;
    position: relative;
    transform: scale(0.95);
    opacity: 0;
    transition: all 0.3s ease;
    box-sizing: border-box;
`;

   // Style images inside the modal
   const images = content.querySelectorAll('img');
   images.forEach(img => {
      img.style.cssText = `
        max-width: 100%;
        height: auto;
        display: block;
        margin-bottom: 15px;
        border-radius: 10px;
    `;
   });

   // Style the add-to-cart button
   const addToCartBtn = content.querySelector('.add-to-cart-modal');
   if (addToCartBtn) {
      addToCartBtn.style.cssText = `
        width: 100%;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
        border: none;
        padding: 12px;
        border-radius: 10px;
        font-weight: 600;
        cursor: pointer;
        transition: all 0.3s ease;
        margin-top: 20px;
        display: block;
    `;

      // Add hover effect (JS can't do :hover, so you’d need CSS or JS events)
      addToCartBtn.addEventListener('mouseenter', () => {
         addToCartBtn.style.transform = 'translateY(-2px)';
         addToCartBtn.style.boxShadow = '0 10px 30px rgba(102, 126, 234, 0.3)';
      });

      addToCartBtn.addEventListener('mouseleave', () => {
         addToCartBtn.style.transform = 'none';
         addToCartBtn.style.boxShadow = 'none';
      });
   }


   // Add to page
   document.body.appendChild(modal);

   // Animate in
   setTimeout(() => {
      content.style.transform = 'scale(1)';
      content.style.opacity = '1';
   }, 100);

   // Close functionality
   const closeButton = modal.querySelector('.modal-close');
   const overlayClick = modal.querySelector('.modal-overlay');

   function closeModal() {
      content.style.transform = 'scale(0.8)';
      content.style.opacity = '0';
      setTimeout(() => {
         modal.remove();
      }, 300);
   }

   closeButton.addEventListener('click', closeModal);
   overlayClick.addEventListener('click', (e) => {
      if (e.target === overlayClick) {
         closeModal();
      }
   });

   // Add to cart from modal
   const addToCartModal = modal.querySelector('.add-to-cart-modal');
   addToCartModal.addEventListener('click', () => {
      cartCount++;
      cartCountElement.textContent = cartCount;
      showNotification('Product added to cart!', 'success');
      closeModal();
   });
}

// Lazy loading for images
const images = document.querySelectorAll('img');
const imageObserver = new IntersectionObserver((entries, observer) => {
   entries.forEach(entry => {
      if (entry.isIntersecting) {
         const img = entry.target;
         img.src = img.dataset.src || img.src;
         img.classList.remove('lazy');
         imageObserver.unobserve(img);
      }
   });
});

images.forEach(img => {
   if (img.dataset.src) {
      imageObserver.observe(img);
   }
});

// Add loading animation
window.addEventListener('load', () => {
   document.body.classList.add('loaded');
});

// Add some fun interactions
document.addEventListener('DOMContentLoaded', () => {
   // Parallax effect for hero section
   window.addEventListener('scroll', () => {
      const scrolled = window.pageYOffset;
      const hero = document.querySelector('.hero');
      if (hero) {
         hero.style.transform = `translateY(${scrolled * 0.5}px)`;
      }
   });

   // Add hover effects to category cards
   const categoryCards = document.querySelectorAll('.category-card');
   categoryCards.forEach(card => {
      card.addEventListener('mouseenter', () => {
         card.style.transform = 'translateY(-10px) scale(1.02)';
      });

      card.addEventListener('mouseleave', () => {
         card.style.transform = 'translateY(0) scale(1)';
      });
   });
}); 