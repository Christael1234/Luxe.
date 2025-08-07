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
document.querySelectorAll('.product-card, .collection-card, .about-content').forEach(el => {
   el.style.opacity = '0';
   el.style.transform = 'translateY(30px)';
   el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
   observer.observe(el);
});

// Notification system
function showNotification(message, type = 'info') {
   // Remove existing notifications
   const existingNotifications = document.querySelectorAll('.notification');
   existingNotifications.forEach(notification => notification.remove());

   const notification = document.createElement('div');
   notification.className = `notification notification-${type}`;
   notification.innerHTML = `
      <div class="notification-content">
         <span class="notification-message">${message}</span>
         <button class="notification-close">&times;</button>
      </div>
   `;

   // Add styles for the notification
   notification.style.cssText = `
      position: fixed;
      top: 100px;
      right: 20px;
      background: #000000;
      color: #ffffff;
      padding: 15px 20px;
      border-radius: 5px;
      box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
      z-index: 10000;
      transform: translateX(400px);
      transition: transform 0.3s ease;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 1px;
   `;

   document.body.appendChild(notification);

   // Animate in
   setTimeout(() => {
      notification.style.transform = 'translateX(0)';
   }, 100);

   // Close button functionality
   const closeButton = notification.querySelector('.notification-close');
   closeButton.addEventListener('click', () => {
      notification.style.transform = 'translateX(400px)';
      setTimeout(() => {
         notification.remove();
      }, 300);
   });

   // Auto remove after 5 seconds
   setTimeout(() => {
      if (notification.parentNode) {
         notification.style.transform = 'translateX(400px)';
         setTimeout(() => {
            notification.remove();
         }, 300);
      }
   }, 5000);
}

// Quick view modal
function showQuickViewModal(productName, productPrice) {
   // Remove existing modals
   const existingModals = document.querySelectorAll('.quick-view-modal');
   existingModals.forEach(modal => modal.remove());

   const modal = document.createElement('div');
   modal.className = 'quick-view-modal';
   modal.innerHTML = `
      <div class="modal-overlay">
         <div class="modal-content">
            <button class="modal-close">&times;</button>
            <div class="modal-header">
               <h2>${productName}</h2>
               <p class="modal-price">${productPrice}</p>
            </div>
            <div class="modal-body">
               <div class="product-gallery">
                  <img src="images/artboard__17_-removebg-preview.png" alt="${productName}" class="main-image">
                  <div class="thumbnail-images">
                     <img src="images/artboard__17_-removebg-preview.png" alt="Thumbnail 1" class="thumbnail active">
                     <img src="images/artboard__16_-removebg-preview.png" alt="Thumbnail 2" class="thumbnail">
                     <img src="images/artboard__14_-removebg-preview.png" alt="Thumbnail 3" class="thumbnail">
                  </div>
               </div>
               <div class="product-details">
                  <h3>Product Details</h3>
                  <p>Premium streetwear piece from LETHEREAL collection. Made with high-quality materials and designed for the culture.</p>
                  
                  <div class="size-selection">
                     <h4>Select Size</h4>
                     <div class="size-options">
                        <button class="size-btn" data-size="S">S</button>
                        <button class="size-btn active" data-size="M">M</button>
                        <button class="size-btn" data-size="L">L</button>
                        <button class="size-btn" data-size="XL">XL</button>
                     </div>
                  </div>
                  
                  <div class="quantity-selection">
                     <h4>Quantity</h4>
                     <div class="quantity-controls">
                        <button class="qty-btn" data-action="decrease">-</button>
                        <span class="quantity">1</span>
                        <button class="qty-btn" data-action="increase">+</button>
                     </div>
                  </div>
                  
                  <button class="add-to-cart-modal">Add to Cart</button>
               </div>
            </div>
         </div>
      </div>
   `;

   // Add styles for the modal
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
      opacity: 0;
      transition: opacity 0.3s ease;
   `;

   const overlay = modal.querySelector('.modal-overlay');
   overlay.style.cssText = `
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: rgba(0, 0, 0, 0.6);
      backdrop-filter: blur(10px);
   `;

   const content = modal.querySelector('.modal-content');
   content.style.cssText = `
      background: #ffffff;
      border: 1px solid #e0e0e0;
      border-radius: 15px;
      max-width: 900px;
      width: 90%;
      max-height: 90vh;
      overflow-y: auto;
      position: relative;
      color: #000000;
      transform: scale(0.8);
      opacity: 0;
      transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
   `;

   const closeBtn = modal.querySelector('.modal-close');
   closeBtn.style.cssText = `
      position: absolute;
      top: 20px;
      right: 20px;
      background: none;
      border: none;
      color: #000000;
      font-size: 2rem;
      cursor: pointer;
      z-index: 1;
      transition: all 0.3s ease;
   `;

   const header = modal.querySelector('.modal-header');
   header.style.cssText = `
      padding: 30px 30px 20px;
      border-bottom: 1px solid #e0e0e0;
   `;

   const headerTitle = header.querySelector('h2');
   headerTitle.style.cssText = `
      font-size: 1.8rem;
      font-weight: 700;
      margin-bottom: 0.5rem;
      color: #000000;
   `;

   const price = header.querySelector('.modal-price');
   price.style.cssText = `
      font-size: 1.5rem;
      font-weight: 700;
      color: #000000;
   `;

   const body = modal.querySelector('.modal-body');
   body.style.cssText = `
      padding: 30px;
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 30px;
   `;

   const gallery = modal.querySelector('.product-gallery');
   gallery.style.cssText = `
      text-align: center;
   `;

   const mainImage = gallery.querySelector('.main-image');
   mainImage.style.cssText = `
      width: 100%;
      max-width: 400px;
      height: auto;
      border-radius: 10px;
      margin-bottom: 20px;
      transition: transform 0.3s ease;
   `;

   const thumbnails = gallery.querySelector('.thumbnail-images');
   thumbnails.style.cssText = `
      display: flex;
      gap: 10px;
      justify-content: center;
   `;

   const thumbnailImgs = gallery.querySelectorAll('.thumbnail');
   thumbnailImgs.forEach(img => {
      img.style.cssText = `
         width: 60px;
         height: 60px;
         object-fit: cover;
         border-radius: 5px;
         cursor: pointer;
         border: 2px solid transparent;
         transition: all 0.3s ease;
      `;
   });

   const details = modal.querySelector('.product-details');
   details.style.cssText = `
      color: #666666;
   `;

   const detailsTitle = details.querySelector('h3');
   detailsTitle.style.cssText = `
      font-size: 1.3rem;
      font-weight: 600;
      margin-bottom: 1rem;
      color: #000000;
   `;

   const detailsText = details.querySelector('p');
   detailsText.style.cssText = `
      margin-bottom: 2rem;
      line-height: 1.6;
   `;

   const sizeSection = details.querySelector('.size-selection');
   sizeSection.style.cssText = `
      margin-bottom: 2rem;
   `;

   const sizeTitle = sizeSection.querySelector('h4');
   sizeTitle.style.cssText = `
      font-size: 1rem;
      font-weight: 600;
      margin-bottom: 1rem;
      color: #000000;
   `;

   const sizeOptions = sizeSection.querySelector('.size-options');
   sizeOptions.style.cssText = `
      display: flex;
      gap: 10px;
   `;

   const sizeBtns = sizeOptions.querySelectorAll('.size-btn');
   sizeBtns.forEach(btn => {
      btn.style.cssText = `
         padding: 10px 20px;
         background: #f8f8f8;
         border: 1px solid #e0e0e0;
         color: #000000;
         cursor: pointer;
         transition: all 0.3s ease;
      `;
   });

   const qtySection = details.querySelector('.quantity-selection');
   qtySection.style.cssText = `
      margin-bottom: 2rem;
   `;

   const qtyTitle = qtySection.querySelector('h4');
   qtyTitle.style.cssText = `
      font-size: 1rem;
      font-weight: 600;
      margin-bottom: 1rem;
      color: #000000;
   `;

   const qtyControls = qtySection.querySelector('.quantity-controls');
   qtyControls.style.cssText = `
      display: flex;
      align-items: center;
      gap: 15px;
   `;

   const qtyBtns = qtyControls.querySelectorAll('.qty-btn');
   qtyBtns.forEach(btn => {
      btn.style.cssText = `
         width: 40px;
         height: 40px;
         background: #f8f8f8;
         border: 1px solid #e0e0e0;
         color: #000000;
         cursor: pointer;
         transition: all 0.3s ease;
      `;
   });

   const quantity = qtyControls.querySelector('.quantity');
   quantity.style.cssText = `
      font-size: 1.2rem;
      font-weight: 600;
      color: #000000;
      min-width: 30px;
      text-align: center;
   `;

   const addToCartBtn = details.querySelector('.add-to-cart-modal');
   addToCartBtn.style.cssText = `
      width: 100%;
      padding: 15px;
      background: #000000;
      color: #ffffff;
      border: none;
      border-radius: 0;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 1px;
      cursor: pointer;
      transition: all 0.3s ease;
   `;

   document.body.appendChild(modal);

   // Animate modal in
   setTimeout(() => {
      modal.style.opacity = '1';
      content.style.transform = 'scale(1)';
      content.style.opacity = '1';
   }, 10);

   // Event listeners
   function closeModal() {
      modal.style.opacity = '0';
      content.style.transform = 'scale(0.8)';
      content.style.opacity = '0';
      setTimeout(() => {
         modal.remove();
      }, 400);
   }

   closeBtn.addEventListener('click', closeModal);
   overlay.addEventListener('click', closeModal);

   // Close button hover effect
   closeBtn.addEventListener('mouseenter', () => {
      closeBtn.style.transform = 'scale(1.2)';
      closeBtn.style.color = '#e74c3c';
   });

   closeBtn.addEventListener('mouseleave', () => {
      closeBtn.style.transform = 'scale(1)';
      closeBtn.style.color = '#000000';
   });

   // Size selection
   sizeBtns.forEach(btn => {
      btn.addEventListener('click', () => {
         sizeBtns.forEach(b => {
            b.style.background = '#f8f8f8';
            b.style.borderColor = '#e0e0e0';
            b.style.color = '#000000';
         });
         btn.style.background = '#000000';
         btn.style.borderColor = '#000000';
         btn.style.color = '#ffffff';
      });
   });

   // Quantity controls
   let qty = 1;
   qtyBtns.forEach(btn => {
      btn.addEventListener('click', () => {
         const action = btn.dataset.action;
         if (action === 'increase') {
            qty++;
         } else if (action === 'decrease' && qty > 1) {
            qty--;
         }
         quantity.textContent = qty;
         
         // Add animation to quantity change
         quantity.style.transform = 'scale(1.2)';
         setTimeout(() => {
            quantity.style.transform = 'scale(1)';
         }, 200);
      });
   });

   // Add to cart from modal
   addToCartBtn.addEventListener('click', () => {
      cartCount++;
      cartCountElement.textContent = cartCount;
      showNotification('Product added to cart!', 'success');
      closeModal();
   });

   // Thumbnail click
   thumbnailImgs.forEach((thumb, index) => {
      thumb.addEventListener('click', () => {
         thumbnailImgs.forEach(t => t.style.borderColor = 'transparent');
         thumb.style.borderColor = '#000000';
         // Change main image with animation
         mainImage.style.transform = 'scale(0.95)';
         setTimeout(() => {
            mainImage.src = thumb.src;
            mainImage.style.transform = 'scale(1)';
         }, 150);
      });
   });

   // Hover effects for buttons
   addToCartBtn.addEventListener('mouseenter', () => {
      addToCartBtn.style.transform = 'translateY(-2px)';
      addToCartBtn.style.boxShadow = '0 10px 20px rgba(0, 0, 0, 0.2)';
   });

   addToCartBtn.addEventListener('mouseleave', () => {
      addToCartBtn.style.transform = 'translateY(0)';
      addToCartBtn.style.boxShadow = 'none';
   });

   // Hover effects for size buttons
   sizeBtns.forEach(btn => {
      btn.addEventListener('mouseenter', () => {
         if (!btn.classList.contains('active')) {
            btn.style.transform = 'scale(1.05)';
         }
      });
      
      btn.addEventListener('mouseleave', () => {
         btn.style.transform = 'scale(1)';
      });
   });

   // Hover effects for quantity buttons
   qtyBtns.forEach(btn => {
      btn.addEventListener('mouseenter', () => {
         btn.style.transform = 'scale(1.1)';
      });
      
      btn.addEventListener('mouseleave', () => {
         btn.style.transform = 'scale(1)';
      });
   });
}

// Active navigation highlighting
function updateActiveNavLink() {
   const sections = document.querySelectorAll('section[id]');
   const navLinks = document.querySelectorAll('.nav-link');

   let current = '';
   sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      if (window.scrollY >= (sectionTop - 200)) {
         current = section.getAttribute('id');
      }
   });

   navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
         link.classList.add('active');
      }
   });
}

window.addEventListener('scroll', updateActiveNavLink);

// Initialize
document.addEventListener('DOMContentLoaded', () => {
   updateActiveNavLink();
}); 