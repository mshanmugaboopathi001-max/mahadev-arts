/**
 * Mahadev Art - Interactive Website Script
 * Designed by Vignesh
 */

document.addEventListener('DOMContentLoaded', () => {
  
  // ==========================================
  // 1. Scroll-sensitive Navigation Bar Header
  // ==========================================
  const navbar = document.getElementById('main-navbar');
  
  const handleScroll = () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };
  
  window.addEventListener('scroll', handleScroll);
  handleScroll(); // Trigger check on initial load

  // ==========================================
  // 2. Mobile Responsive Menu Interaction
  // ==========================================
  const menuToggle = document.getElementById('menu-toggle');
  const navLinks = document.getElementById('nav-links');
  const menuLines = {
    line1: document.getElementById('line1'),
    line2: document.getElementById('line2'),
    line3: document.getElementById('line3')
  };

  menuToggle.addEventListener('click', () => {
    const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', !isExpanded);
    navLinks.classList.toggle('active');
    
    // Simple line animations for hamburger icon
    if (!isExpanded) {
      menuLines.line1.style.transform = 'rotate(45deg) translate(5px, 5px)';
      menuLines.line2.style.opacity = '0';
      menuLines.line3.style.transform = 'rotate(-45deg) translate(7px, -6px)';
    } else {
      menuLines.line1.style.transform = 'none';
      menuLines.line2.style.opacity = '1';
      menuLines.line3.style.transform = 'none';
    }
  });

  // Close menu when clicking on any navigation link
  const links = document.querySelectorAll('.nav-link');
  links.forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('active');
      menuToggle.setAttribute('aria-expanded', 'false');
      menuLines.line1.style.transform = 'none';
      menuLines.line2.style.opacity = '1';
      menuLines.line3.style.transform = 'none';
    });
  });

  // ==========================================
  // 3. Interactive Gallery Filtering Logic
  // ==========================================
  const filterButtons = document.querySelectorAll('.filter-btn');
  const galleryCards = document.querySelectorAll('.gallery-card');

  filterButtons.forEach(button => {
    button.addEventListener('click', () => {
      // Set active button state
      filterButtons.forEach(btn => btn.classList.remove('active'));
      button.classList.add('active');

      const selectedCategory = button.getAttribute('data-category');

      galleryCards.forEach(card => {
        const cardCategory = card.getAttribute('data-category');
        
        if (selectedCategory === 'all' || cardCategory === selectedCategory) {
          card.style.display = 'block';
          // Minor delay to enable smooth opacity transition
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'scale(1)';
          }, 50);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'scale(0.95)';
          // Hide element completely after transition finished
          setTimeout(() => {
            card.style.display = 'none';
          }, 300);
        }
      });
    });
  });

  // ==========================================
  // 4. Gallery Lightbox Modal Popup Details
  // ==========================================
  const lightbox = document.getElementById('lightbox-modal');
  const lightboxImg = document.getElementById('lightbox-art-image');
  const lightboxTag = document.getElementById('lightbox-art-tag');
  const lightboxTitle = document.getElementById('lightbox-art-title');
  const lightboxDesc = document.getElementById('lightbox-art-desc');
  const lightboxMedium = document.getElementById('lightbox-art-medium');
  const lightboxSize = document.getElementById('lightbox-art-size');
  const lightboxStatus = document.getElementById('lightbox-art-status');
  const lightboxCloseBtn = document.getElementById('lightbox-close-btn');
  const lightboxInquireBtn = document.getElementById('lightbox-inquire-btn');

  galleryCards.forEach(card => {
    card.addEventListener('click', () => {
      const imgPath = card.querySelector('.gallery-card-img').src;
      const categoryText = card.querySelector('.gallery-card-tag').textContent;
      const title = card.getAttribute('data-title');
      const medium = card.getAttribute('data-medium');
      const size = card.getAttribute('data-size');
      const desc = card.getAttribute('data-desc');
      const status = card.getAttribute('data-status');

      // Populate elements
      lightboxImg.src = imgPath;
      lightboxImg.alt = title;
      lightboxTag.textContent = categoryText;
      lightboxTitle.textContent = title;
      lightboxDesc.textContent = desc;
      lightboxMedium.textContent = medium;
      lightboxSize.textContent = size;
      lightboxStatus.textContent = status;

      // Update CTA button destination to pass details
      lightboxInquireBtn.addEventListener('click', (e) => {
        e.preventDefault();
        lightbox.classList.remove('active');
        document.body.style.overflow = '';
        
        // Auto-select booking category based on lightbox artwork category
        const selectElement = document.getElementById('art-category');
        if (categoryText.toLowerCase().includes('pencil')) {
          selectElement.value = 'Pencil Portrait Drawing';
        } else if (categoryText.toLowerCase().includes('acrylic') || categoryText.toLowerCase().includes('painting')) {
          selectElement.value = 'Canvas Oil/Acrylic Painting';
        } else if (categoryText.toLowerCase().includes('mural') || categoryText.toLowerCase().includes('wall')) {
          selectElement.value = 'Custom Wall Mural';
        } else if (categoryText.toLowerCase().includes('digital')) {
          selectElement.value = 'Digital Artwork Commission';
        }
        
        // Set pre-filled details text
        const detailsInput = document.getElementById('art-details');
        detailsInput.value = `I am interested in ordering/inquiring about the piece: "${title}" (${medium}, ${size}). Please share pricing and options.`;
        
        // Scroll to form smoothly
        const inquirySection = document.getElementById('inquiry');
        inquirySection.scrollIntoView({ behavior: 'smooth' });
      });

      // Display Modal
      lightbox.classList.add('active');
      document.body.style.overflow = 'hidden'; // Stop background scrolling
    });
  });

  const closeLightbox = () => {
    lightbox.classList.remove('active');
    document.body.style.overflow = ''; // Restore background scrolling
    setTimeout(() => {
      lightboxImg.src = '';
    }, 400);
  };

  lightboxCloseBtn.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
      closeLightbox();
    }
  });

  // ESC key listener to close modal
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox.classList.contains('active')) {
      closeLightbox();
    }
  });

  // ==========================================
  // 5. Booking Form & WhatsApp Integration
  // ==========================================
  const bookingForm = document.getElementById('art-booking-form');
  const whatsappNumber = "919876543210"; // Country code + mobile (Vignesh's studio number)

  bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();

    // Get Form values
    const name = document.getElementById('client-name').value.trim();
    const phone = document.getElementById('client-phone').value.trim();
    const category = document.getElementById('art-category').value;
    const size = document.getElementById('art-size').value;
    const details = document.getElementById('art-details').value.trim();

    if (!name || !phone || !category || !size || !details) {
      alert('Please fill in all the required form fields.');
      return;
    }

    // Format WhatsApp message with layout aesthetics
    const message = `Hello Vignesh! 👋\n\nI want to inquire about custom artwork from the *Mahadev Art* website.\n\n*Inquiry Details:*\n━━━━━━━━━━━━━━━\n👤 *Name:* ${name}\n📞 *Phone:* ${phone}\n🎨 *Category:* ${category}\n📐 *Preferred Size:* ${size}\n📝 *Ideas/Details:* ${details}\n━━━━━━━━━━━━━━━\n\nPlease let me know your availability and estimated price. Thank you!`;

    // Encode text
    const encodedMessage = encodeURIComponent(message);
    
    // Create wa.me url
    const waUrl = `https://api.whatsapp.com/send?phone=${whatsappNumber}&text=${encodedMessage}`;

    // Redirect to WhatsApp window
    window.open(waUrl, '_blank');
  });

  // ==========================================
  // 6. Interactive Testimonials Slider
  // ==========================================
  const slides = document.querySelectorAll('.testimonial-slide');
  const dots = document.querySelectorAll('.slider-dot');
  const prevBtn = document.getElementById('prev-test');
  const nextBtn = document.getElementById('next-test');
  let currentSlide = 0;
  let slideInterval;

  const showSlide = (index) => {
    slides.forEach(slide => slide.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));

    slides[index].classList.add('active');
    dots[index].classList.add('active');
    currentSlide = index;
  };

  const nextSlide = () => {
    let next = currentSlide + 1;
    if (next >= slides.length) next = 0;
    showSlide(next);
  };

  const prevSlide = () => {
    let prev = currentSlide - 1;
    if (prev < 0) prev = slides.length - 1;
    showSlide(prev);
  };

  // Click listeners for arrows
  nextBtn.addEventListener('click', () => {
    nextSlide();
    resetSlideTimer();
  });

  prevBtn.addEventListener('click', () => {
    prevSlide();
    resetSlideTimer();
  });

  // Click listeners for dots
  dots.forEach(dot => {
    dot.addEventListener('click', () => {
      const idx = parseInt(dot.getAttribute('data-index'));
      showSlide(idx);
      resetSlideTimer();
    });
  });

  // Auto-play timer
  const startSlideTimer = () => {
    slideInterval = setInterval(nextSlide, 6000); // Shift slides every 6 seconds
  };

  const resetSlideTimer = () => {
    clearInterval(slideInterval);
    startSlideTimer();
  };

  startSlideTimer();

  // ==========================================
  // 7. Scroll Reveal Entry Animations
  // ==========================================
  const revealElements = document.querySelectorAll('.reveal');

  const revealOnScroll = () => {
    const triggerBottom = window.innerHeight * 0.85;

    revealElements.forEach(el => {
      const elementTop = el.getBoundingClientRect().top;

      if (elementTop < triggerBottom) {
        el.classList.add('active');
      }
    });
  };

  // Add scroll listener & run initial check
  window.addEventListener('scroll', revealOnScroll);
  revealOnScroll();
});
