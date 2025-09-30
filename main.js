// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize the application
    initApp();
});

// Main initialization function
function initApp() {
    // Mobile Menu Toggle
    initMobileMenu();
    
    // Car Slider Functionality
    initCarSlider();
    
    // Booking Form Functionality
    initBookingForm();
    
    // Fleet Filtering
    initFleetFiltering();
    
    // Testimonial Slider
    initTestimonialSlider();
    
    // Modal Functionality
    initModals();
    
    // Date Picker Setup
    initDatePickers();
    
    // Car Inventory Animation
    initCarAnimations();
    
    // Button Event Listeners
    initButtonEvents();
    
    // Load Car Inventory
    loadCarInventory();
}

// Mobile Menu Functionality
function initMobileMenu() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger) {
        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    }

    // Close mobile menu when clicking on a link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
}

// Car Slider Functionality
function initCarSlider() {
    const slides = document.querySelectorAll('.car-slide');
    const prevBtn = document.querySelector('.slider-btn.prev');
    const nextBtn = document.querySelector('.slider-btn.next');
    let currentSlide = 0;

    // Show initial slide
    showSlide(currentSlide);

    // Next button event
    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            currentSlide = (currentSlide + 1) % slides.length;
            showSlide(currentSlide);
        });
    }

    // Previous button event
    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            currentSlide = (currentSlide - 1 + slides.length) % slides.length;
            showSlide(currentSlide);
        });
    }

    // Auto-advance slides every 5 seconds
    setInterval(() => {
        currentSlide = (currentSlide + 1) % slides.length;
        showSlide(currentSlide);
    }, 5000);

    function showSlide(index) {
        slides.forEach((slide, i) => {
            slide.classList.toggle('active', i === index);
        });
    }
}

// Booking Form Functionality
function initBookingForm() {
    const bookingForm = document.getElementById('bookingForm');
    
    if (bookingForm) {
        bookingForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = {
                pickupLocation: document.getElementById('pickupLocation').value,
                returnLocation: document.getElementById('returnLocation').value,
                pickupDate: document.getElementById('pickupDate').value,
                returnDate: document.getElementById('returnDate').value,
                carType: document.getElementById('carType').value
            };
            
            // Validate dates
            if (!validateDates(formData.pickupDate, formData.returnDate)) {
                showNotification('Return date must be after pickup date', 'error');
                return;
            }
            
            // Simulate form processing
            simulateSearch(formData);
        });
    }
}

// Date Validation
function validateDates(pickupDate, returnDate) {
    if (!pickupDate || !returnDate) return true;
    
    const pickup = new Date(pickupDate);
    const returnD = new Date(returnDate);
    
    return returnD >= pickup;
}

// Simulate Search Process
function simulateSearch(formData) {
    const searchBtn = document.querySelector('.btn-search');
    const originalText = searchBtn.innerHTML;
    
    // Show loading state
    searchBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Searching...';
    searchBtn.disabled = true;
    
    // Simulate API call
    setTimeout(() => {
        // Show results
        showSearchResults(formData);
        
        // Reset button
        searchBtn.innerHTML = originalText;
        searchBtn.disabled = false;
    }, 2000);
}

// Show Search Results
function showSearchResults(formData) {
    // In a real app, this would show actual search results
    const availableCars = Math.floor(Math.random() * 15) + 5;
    
    showNotification(`Found ${availableCars} available cars matching your criteria!`, 'success');
    
    // Scroll to fleet section
    document.getElementById('fleet').scrollIntoView({ 
        behavior: 'smooth' 
    });
    
    // Filter fleet based on search
    if (formData.carType) {
        const filterBtn = document.querySelector(`[data-filter="${formData.carType}"]`);
        if (filterBtn) {
            filterBtn.click();
        }
    }
}

// Fleet Filtering Functionality
function initFleetFiltering() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    
    filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            // Remove active class from all buttons
            filterBtns.forEach(b => b.classList.remove('active'));
            
            // Add active class to clicked button
            this.classList.add('active');
            
            // Filter cars
            const filter = this.getAttribute('data-filter');
            filterCars(filter);
        });
    });
}

// Filter Cars
function filterCars(filter) {
    const carItems = document.querySelectorAll('.car-item');
    
    carItems.forEach(car => {
        const carType = car.getAttribute('data-type');
        
        if (filter === 'all' || carType === filter) {
            car.style.display = 'block';
            // Add animation
            car.style.animation = 'fadeInUp 0.5s ease forwards';
        } else {
            car.style.display = 'none';
        }
    });
}

// Testimonial Slider
function initTestimonialSlider() {
    const testimonials = document.querySelectorAll('.testimonial');
    const controls = document.querySelectorAll('.testimonial-btn');
    let currentTestimonial = 0;

    // Show initial testimonial
    showTestimonial(currentTestimonial);

    // Add event listeners to controls
    controls.forEach((control, index) => {
        control.addEventListener('click', () => {
            currentTestimonial = index;
            showTestimonial(currentTestimonial);
        });
    });

    // Auto-advance testimonials
    setInterval(() => {
        currentTestimonial = (currentTestimonial + 1) % testimonials.length;
        showTestimonial(currentTestimonial);
    }, 6000);

    function showTestimonial(index) {
        // Hide all testimonials
        testimonials.forEach(testimonial => {
            testimonial.classList.remove('active');
        });
        
        // Remove active class from all controls
        controls.forEach(control => {
            control.classList.remove('active');
        });
        
        // Show current testimonial
        testimonials[index].classList.add('active');
        controls[index].classList.add('active');
    }
}

// Modal Functionality
function initModals() {
    // Booking Modal
    const bookingModal = document.getElementById('bookingModal');
    const bookNowBtn = document.getElementById('bookNowBtn');
    const ctaBookBtn = document.getElementById('ctaBookBtn');
    const closeModal = document.querySelector('.modal .close');
    
    // Open modal events
    [bookNowBtn, ctaBookBtn].forEach(btn => {
        if (btn) {
            btn.addEventListener('click', () => {
                bookingModal.style.display = 'block';
                document.body.style.overflow = 'hidden';
            });
        }
    });
    
    // Close modal events
    if (closeModal) {
        closeModal.addEventListener('click', () => {
            bookingModal.style.display = 'none';
            document.body.style.overflow = 'auto';
        });
    }
    
    // Close modal when clicking outside
    window.addEventListener('click', (e) => {
        if (e.target === bookingModal) {
            bookingModal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });
    
    // Booking modal form submission
    const bookingModalForm = document.querySelector('.booking-modal-form');
    if (bookingModalForm) {
        bookingModalForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = {
                carType: document.getElementById('modalCarType').value,
                pickupDate: document.getElementById('modalPickupDate').value,
                returnDate: document.getElementById('modalReturnDate').value,
                location: document.getElementById('modalLocation').value
            };
            
            // Process booking
            processBooking(formData);
        });
    }
}

// Process Booking
function processBooking(formData) {
    // Show loading state
    const submitBtn = document.querySelector('.booking-modal-form .btn-primary');
    const originalText = submitBtn.innerHTML;
    
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';
    submitBtn.disabled = true;
    
    // Simulate booking processing
    setTimeout(() => {
        // Show success message
        showNotification('Booking confirmed! You will receive a confirmation email shortly.', 'success');
        
        // Close modal
        document.getElementById('bookingModal').style.display = 'none';
        document.body.style.overflow = 'auto';
        
        // Reset form
        document.querySelector('.booking-modal-form').reset();
        
        // Reset button
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
    }, 3000);
}

// Date Picker Setup
function initDatePickers() {
    const pickupDate = document.getElementById('pickupDate');
    const returnDate = document.getElementById('returnDate');
    const modalPickupDate = document.getElementById('modalPickupDate');
    const modalReturnDate = document.getElementById('modalReturnDate');
    
    // Set minimum dates to today
    const today = new Date().toISOString().split('T')[0];
    
    [pickupDate, modalPickupDate].forEach(dateInput => {
        if (dateInput) {
            dateInput.min = today;
            
            // Update return date min when pickup date changes
            dateInput.addEventListener('change', function() {
                const correspondingReturnDate = dateInput === pickupDate ? returnDate : modalReturnDate;
                if (correspondingReturnDate) {
                    correspondingReturnDate.min = this.value;
                    
                    // If return date is before new min date, clear it
                    if (correspondingReturnDate.value && correspondingReturnDate.value < this.value) {
                        correspondingReturnDate.value = '';
                    }
                }
            });
        }
    });
}

// Car Animations
function initCarAnimations() {
    // Add scroll animations for car items
    const carItems = document.querySelectorAll('.car-item');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'fadeInUp 0.6s ease forwards';
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });
    
    carItems.forEach(item => {
        observer.observe(item);
    });
}

// Button Events
function initButtonEvents() {
    // Explore Fleet Button
    const exploreFleetBtn = document.getElementById('exploreFleetBtn');
    if (exploreFleetBtn) {
        exploreFleetBtn.addEventListener('click', () => {
            document.getElementById('fleet').scrollIntoView({ 
                behavior: 'smooth' 
            });
        });
    }
    
    // View All Vehicles Button
    const viewAllBtn = document.getElementById('viewAllBtn');
    if (viewAllBtn) {
        viewAllBtn.addEventListener('click', () => {
            const allFilterBtn = document.querySelector('[data-filter="all"]');
            if (allFilterBtn) {
                allFilterBtn.click();
            }
        });
    }
    
    // Call Us Button
    const ctaCallBtn = document.getElementById('ctaCallBtn');
    if (ctaCallBtn) {
        ctaCallBtn.addEventListener('click', () => {
            showNotification('Calling 1-800-SPEEDRENT...', 'info');
            // In a real app, this would initiate a phone call
        });
    }
    
    // Book Now buttons in offers
    document.querySelectorAll('.offer-card .btn-primary').forEach(btn => {
        btn.addEventListener('click', function() {
            const offerTitle = this.closest('.offer-card').querySelector('h3').textContent;
            showNotification(`Redirecting to booking for: ${offerTitle}`, 'info');
            
            // Open booking modal
            document.getElementById('bookingModal').style.display = 'block';
            document.body.style.overflow = 'hidden';
        });
    });
    
    // Quick View and Book Now buttons in car items
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('btn-quick-view')) {
            const carTitle = e.target.closest('.car-item').querySelector('h3').textContent;
            showNotification(`Quick view: ${carTitle}`, 'info');
        }
        
        if (e.target.classList.contains('btn-book-now')) {
            const carTitle = e.target.closest('.car-item').querySelector('h3').textContent;
            const carPrice = e.target.closest('.car-item').querySelector('.price').textContent;
            
            showNotification(`Booking: ${carTitle} for ${carPrice}`, 'info');
            
            // Open booking modal
            document.getElementById('bookingModal').style.display = 'block';
            document.body.style.overflow = 'hidden';
        }
    });
}

// Load Car Inventory
function loadCarInventory() {
    const carGrid = document.getElementById('carGrid');
    
    if (!carGrid) return;
    
    // Sample car data
    const cars = [
        {
            id: 1,
            name: 'Toyota Corolla',
            type: 'economy',
            price: 45,
            features: { passengers: 5, bags: 2, transmission: 'Auto', ac: true },
            image: 'economy'
        },
        {
            id: 2,
            name: 'Honda Civic',
            type: 'compact',
            price: 52,
            features: { passengers: 5, bags: 2, transmission: 'Auto', ac: true },
            image: 'compact'
        },
        {
            id: 3,
            name: 'Toyota Camry',
            type: 'midsize',
            price: 65,
            features: { passengers: 5, bags: 3, transmission: 'Auto', ac: true },
            image: 'midsize'
        },
        {
            id: 4,
            name: 'Ford Explorer',
            type: 'suv',
            price: 85,
            features: { passengers: 7, bags: 4, transmission: 'Auto', ac: true },
            image: 'suv'
        },
        {
            id: 5,
            name: 'BMW 5 Series',
            type: 'luxury',
            price: 120,
            features: { passengers: 5, bags: 3, transmission: 'Auto', ac: true },
            image: 'luxury'
        },
        {
            id: 6,
            name: 'Porsche 911',
            type: 'sports',
            price: 199,
            features: { passengers: 2, bags: 2, transmission: 'Auto', ac: true },
            image: 'sports'
        },
        {
            id: 7,
            name: 'Chevrolet Spark',
            type: 'economy',
            price: 38,
            features: { passengers: 4, bags: 1, transmission: 'Manual', ac: true },
            image: 'economy'
        },
        {
            id: 8,
            name: 'Jeep Grand Cherokee',
            type: 'suv',
            price: 95,
            features: { passengers: 5, bags: 4, transmission: 'Auto', ac: true },
            image: 'suv'
        }
    ];
    
    // Clear loading state
    carGrid.innerHTML = '';
    
    // Add cars to grid
    cars.forEach(car => {
        const carElement = createCarElement(car);
        carGrid.appendChild(carElement);
    });
}

// Create Car Element
function createCarElement(car) {
    const carDiv = document.createElement('div');
    carDiv.className = 'car-item';
    carDiv.setAttribute('data-type', car.type);
    
    // Generate gradient based on car type
    const gradients = {
        economy: 'linear-gradient(45deg, #4CAF50, #8BC34A)',
        compact: 'linear-gradient(45deg, #2196F3, #03A9F4)',
        midsize: 'linear-gradient(45deg, #FF9800, #FFC107)',
        suv: 'linear-gradient(45deg, #795548, #9E9E9E)',
        luxury: 'linear-gradient(45deg, #607D8B, #9E9E9E)',
        sports: 'linear-gradient(45deg, #E53935, #E57373)'
    };
    
    carDiv.innerHTML = `
        <div class="car-item-image" style="background: ${gradients[car.type] || gradients.economy};">
            <div class="car-type-badge">${car.type.charAt(0).toUpperCase() + car.type.slice(1)}</div>
        </div>
        <div class="car-item-content">
            <div class="car-item-header">
                <div class="car-item-title">
                    <h3>${car.name}</h3>
                    <p>${car.type.charAt(0).toUpperCase() + car.type.slice(1)} Class</p>
                </div>
                <div class="car-item-price">
                    <div class="price">$${car.price}</div>
                    <div class="period">per day</div>
                </div>
            </div>
            <div class="car-item-features">
                <div class="feature">
                    <i class="fas fa-user"></i>
                    <span>${car.features.passengers}</span>
                </div>
                <div class="feature">
                    <i class="fas fa-suitcase"></i>
                    <span>${car.features.bags}</span>
                </div>
                <div class="feature">
                    <i class="fas fa-cog"></i>
                    <span>${car.features.transmission}</span>
                </div>
                <div class="feature">
                    <i class="fas fa-snowflake"></i>
                    <span>${car.features.ac ? 'A/C' : 'No A/C'}</span>
                </div>
            </div>
            <div class="car-item-actions">
                <button class="btn-outline btn-quick-view">
                    <i class="fas fa-eye"></i>
                    Quick View
                </button>
                <button class="btn-primary btn-book-now">
                    <i class="fas fa-calendar-check"></i>
                    Book Now
                </button>
            </div>
        </div>
    `;
    
    return carDiv;
}

// Notification System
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
            <i class="fas fa-${getNotificationIcon(type)}"></i>
            <span>${message}</span>
        </div>
        <button class="notification-close">
            <i class="fas fa-times"></i>
        </button>
    `;
    
    // Add to page
    document.body.appendChild(notification);
    
    // Show notification
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);
    
    // Auto remove after 5 seconds
    const autoRemove = setTimeout(() => {
        hideNotification(notification);
    }, 5000);
    
    // Close button event
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.addEventListener('click', () => {
        clearTimeout(autoRemove);
        hideNotification(notification);
    });
    
    // Click to close
    notification.addEventListener('click', (e) => {
        if (e.target === notification) {
            clearTimeout(autoRemove);
            hideNotification(notification);
        }
    });
}

// Get notification icon based on type
function getNotificationIcon(type) {
    const icons = {
        success: 'check-circle',
        error: 'exclamation-circle',
        warning: 'exclamation-triangle',
        info: 'info-circle'
    };
    
    return icons[type] || 'info-circle';
}

// Hide notification
function hideNotification(notification) {
    notification.classList.remove('show');
    notification.classList.add('hide');
    
    setTimeout(() => {
        if (notification.parentNode) {
            notification.parentNode.removeChild(notification);
        }
    }, 300);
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

// Navbar scroll effect
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(255, 255, 255, 0.98)';
        navbar.style.backdropFilter = 'blur(10px)';
    } else {
        navbar.style.background = 'var(--white)';
        navbar.style.backdropFilter = 'none';
    }
});

// Add CSS for animations and notifications
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    .car-item {
        opacity: 0;
    }
    
    .notification {
        position: fixed;
        top: 100px;
        right: 20px;
        background: white;
        border-left: 4px solid var(--primary-red);
        border-radius: 8px;
        box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
        padding: 1rem;
        min-width: 300px;
        transform: translateX(400px);
        transition: transform 0.3s ease;
        z-index: 10000;
    }
    
    .notification.show {
        transform: translateX(0);
    }
    
    .notification.hide {
        transform: translateX(400px);
    }
    
    .notification-success {
        border-left-color: var(--success);
    }
    
    .notification-error {
        border-left-color: var(--error);
    }
    
    .notification-warning {
        border-left-color: var(--warning);
    }
    
    .notification-info {
        border-left-color: var(--accent);
    }
    
    .notification-content {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        margin-right: 2rem;
    }
    
    .notification-close {
        position: absolute;
        top: 0.5rem;
        right: 0.5rem;
        background: none;
        border: none;
        cursor: pointer;
        color: var(--gray);
    }
    
    .car-type-badge {
        position: absolute;
        top: 1rem;
        left: 1rem;
        background: rgba(0, 0, 0, 0.7);
        color: white;
        padding: 0.25rem 0.75rem;
        border-radius: 15px;
        font-size: 0.8rem;
        font-weight: 600;
    }
    
    @media (max-width: 768px) {
        .nav-menu {
            position: fixed;
            top: 70px;
            left: -100%;
            width: 100%;
            background: white;
            flex-direction: column;
            text-align: center;
            transition: 0.3s;
            box-shadow: 0 10px 27px rgba(0, 0, 0, 0.05);
            padding: 2rem 0;
        }
        
        .nav-menu.active {
            left: 0;
        }
        
        .hamburger.active span:nth-child(2) {
            opacity: 0;
        }
        
        .hamburger.active span:nth-child(1) {
            transform: translateY(8px) rotate(45deg);
        }
        
        .hamburger.active span:nth-child(3) {
            transform: translateY(-8px) rotate(-45deg);
        }
    }
`;
document.head.appendChild(style);