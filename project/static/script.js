// ===== KOKAD ZIBA - MAIN JAVASCRIPT =====
// فروشگاه پوشاک کودک زیبا

document.addEventListener('DOMContentLoaded', function() {
    
    // Initialize all functions
    initQuantityButtons();
    initPasswordToggle();
    initNavbarScroll();
    initSmoothScroll();
    initAlertDismiss();
    initScrollAnimations();
    initImagePreview();
    initNewsletterForm();
    initDynamicLists();
    initDiscountToggle();
    initDateValidation();
    initFormValidation();
    initPersianDatePicker();
    initProductCardEffects();
    initCartAnimations();
    initSearchFunctionality();
    
    console.log('%c🧸 کودک زیبا - فروشگاه پوشاک کودکان', 'color: #ff6b9d; font-size: 20px; font-weight: bold;');
    console.log('%cساخته شده با ❤️ برای کوچولوها', 'color: #7c4dff; font-size: 14px;');
});

// ===== QUANTITY BUTTONS =====
function initQuantityButtons() {
    document.querySelectorAll('.qty-btn').forEach(button => {
        button.addEventListener('click', function() {
            const input = this.parentElement.querySelector('input[type="number"]');
            const currentValue = parseInt(input.value) || 1;
            const min = parseInt(input.min) || 1;
            const max = parseInt(input.max) || 99;
            
            if (this.classList.contains('plus') && currentValue < max) {
                input.value = currentValue + 1;
                animateButton(this, 'success');
            } else if (this.classList.contains('minus') && currentValue > min) {
                input.value = currentValue - 1;
                animateButton(this, 'success');
            } else {
                animateButton(this, 'error');
            }
            
            input.dispatchEvent(new Event('change'));
        });
    });
}

function animateButton(button, type) {
    if (type === 'success') {
        button.style.transform = 'scale(1.2)';
        setTimeout(() => {
            button.style.transform = 'scale(1)';
        }, 150);
    } else {
        button.classList.add('shake');
        setTimeout(() => {
            button.classList.remove('shake');
        }, 500);
    }
}

// ===== PASSWORD TOGGLE =====
function initPasswordToggle() {
    document.querySelectorAll('.toggle-password').forEach(button => {
        button.addEventListener('click', function() {
            const input = this.parentElement.querySelector('input');
            const icon = this.querySelector('i');
            
            if (input.type === 'password') {
                input.type = 'text';
                icon.classList.remove('fa-eye');
                icon.classList.add('fa-eye-slash');
            } else {
                input.type = 'password';
                icon.classList.remove('fa-eye-slash');
                icon.classList.add('fa-eye');
            }
        });
    });
}

// ===== NAVBAR SCROLL EFFECT =====
function initNavbarScroll() {
    const navbar = document.querySelector('.navbar');
    
    if (navbar) {
        let lastScroll = 0;
        
        window.addEventListener('scroll', function() {
            const currentScroll = window.scrollY;
            
            if (currentScroll > 50) {
                navbar.style.boxShadow = '0 5px 30px rgba(0, 0, 0, 0.15)';
                navbar.style.padding = '10px 0';
                navbar.style.background = 'rgba(255, 255, 255, 0.98)';
            } else {
                navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.08)';
                navbar.style.padding = '15px 0';
                navbar.style.background = 'rgba(255, 255, 255, 0.95)';
            }
            
            lastScroll = currentScroll;
        });
    }
}

// ===== SMOOTH SCROLL =====
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            
            if (targetId !== '#' && targetId.length > 1) {
                e.preventDefault();
                const target = document.querySelector(targetId);
                
                if (target) {
                    const navbarHeight = document.querySelector('.navbar')?.offsetHeight || 0;
                    const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - navbarHeight - 20;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
}

// ===== AUTO DISMISS ALERTS =====
function initAlertDismiss() {
    document.querySelectorAll('.alert').forEach(alert => {
        // Add progress bar
        const progressBar = document.createElement('div');
        progressBar.style.cssText = `
            position: absolute;
            bottom: 0;
            right: 0;
            height: 3px;
            background: currentColor;
            opacity: 0.3;
            animation: alertProgress 5s linear forwards;
        `;
        alert.style.position = 'relative';
        alert.style.overflow = 'hidden';
        alert.appendChild(progressBar);
        
        setTimeout(() => {
            if (alert && alert.parentElement) {
                alert.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
                alert.style.opacity = '0';
                alert.style.transform = 'translateY(-20px)';
                
                setTimeout(() => {
                    if (alert.parentElement) {
                        alert.remove();
                    }
                }, 500);
            }
        }, 5000);
    });
    
    // Add progress animation style
    if (!document.getElementById('alertProgressStyle')) {
        const style = document.createElement('style');
        style.id = 'alertProgressStyle';
        style.textContent = `
            @keyframes alertProgress {
                from { width: 100%; }
                to { width: 0%; }
            }
        `;
        document.head.appendChild(style);
    }
}

// ===== ANIMATION ON SCROLL =====
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                // Add staggered delay
                setTimeout(() => {
                    entry.target.classList.add('animate-in');
                }, index * 100);
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    const animatedElements = document.querySelectorAll('.product-card, .category-card, .feature-box, .value-card, .team-card, .stat-card, .admin-menu-card');
    
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// ===== IMAGE PREVIEW FOR ADMIN =====
function initImagePreview() {
    const imageInput = document.getElementById('image');
    const imagePreview = document.getElementById('imagePreview');
    
    if (imageInput && imagePreview) {
        imageInput.addEventListener('input', debounce(function() {
            const url = this.value.trim();
            
            if (url) {
                // Show loading state
                imagePreview.innerHTML = '<div class="text-center p-3"><i class="fas fa-spinner fa-spin fa-2x text-primary"></i><p class="mt-2">در حال بارگذاری...</p></div>';
                
                // Create image element to test URL
                const img = new Image();
                img.onload = function() {
                    imagePreview.innerHTML = `<img src="${url}" alt="پیش‌نمایش" style="max-width: 100%; border-radius: 10px; box-shadow: 0 5px 20px rgba(0,0,0,0.1);">`;
                };
                img.onerror = function() {
                    imagePreview.innerHTML = '<p class="text-danger"><i class="fas fa-exclamation-circle"></i> تصویر یافت نشد یا آدرس نامعتبر است</p>';
                };
                img.src = url;
            } else {
                imagePreview.innerHTML = '';
            }
        }, 500));
    }
}

// ===== NEWSLETTER FORM =====
function initNewsletterForm() {
    const newsletterForm = document.querySelector('.newsletter-form');
    
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const emailInput = this.querySelector('input[type="email"]');
            const email = emailInput.value;
            const button = this.querySelector('button');
            const originalText = button.innerHTML;
            
            // Validate email
            if (!isValidEmail(email)) {
                showToast('لطفاً یک ایمیل معتبر وارد کنید', 'error');
                emailInput.focus();
                return;
            }
            
            // Show success state
            button.innerHTML = '<i class="fas fa-check"></i> عضو شدید!';
            button.style.background = '#6bcb77';
            button.disabled = true;
            
            emailInput.value = '';
            
            showToast('با موفقیت عضو خبرنامه شدید!', 'success');
            
            setTimeout(() => {
                button.innerHTML = originalText;
                button.style.background = '';
                button.disabled = false;
            }, 3000);
        });
    }
}

// ===== DYNAMIC LISTS (Sizes & Colors) =====
function initDynamicLists() {
    // Add item buttons
    document.querySelectorAll('.add-item').forEach(btn => {
        btn.addEventListener('click', function() {
            const targetId = this.dataset.target;
            const placeholder = this.dataset.placeholder;
            const list = document.getElementById(targetId);
            const inputName = targetId === 'sizesList' ? 'sizes[]' : 'colors[]';
            
            const newItem = document.createElement('div');
            newItem.className = 'dynamic-item';
            newItem.style.opacity = '0';
            newItem.style.transform = 'translateY(-10px)';
            newItem.innerHTML = `
                <input type="text" name="${inputName}" class="form-control" required placeholder="${placeholder}">
                <button type="button" class="btn btn-danger btn-sm remove-item"><i class="fas fa-times"></i></button>
            `;
            list.appendChild(newItem);
            
            // Animate in
            setTimeout(() => {
                newItem.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
                newItem.style.opacity = '1';
                newItem.style.transform = 'translateY(0)';
            }, 10);
            
            // Attach remove handler
            newItem.querySelector('.remove-item').addEventListener('click', removeItemHandler);
            
            // Focus on new input
            newItem.querySelector('input').focus();
        });
    });
    
    // Attach remove handlers to existing buttons
    document.querySelectorAll('.remove-item').forEach(btn => {
        btn.addEventListener('click', removeItemHandler);
    });
}

function removeItemHandler() {
    const item = this.closest('.dynamic-item');
    const list = this.closest('.dynamic-list');
    
    if (list.children.length > 1) {
        // Animate out
        item.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
        item.style.opacity = '0';
        item.style.transform = 'translateX(20px)';
        
        setTimeout(() => {
            item.remove();
        }, 300);
    } else {
        showToast('حداقل یک مورد باید وجود داشته باشد', 'warning');
        item.classList.add('shake');
        setTimeout(() => {
            item.classList.remove('shake');
        }, 500);
    }
}

// ===== DISCOUNT TOGGLE =====
function initDiscountToggle() {
    const discountCheckbox = document.getElementById('has_discount');
    const discountFields = document.getElementById('discountFields');
    
    if (discountCheckbox && discountFields) {
        discountCheckbox.addEventListener('change', function() {
            if (this.checked) {
                discountFields.style.display = 'block';
                discountFields.style.opacity = '0';
                discountFields.style.transform = 'translateY(-10px)';
                
                setTimeout(() => {
                    discountFields.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
                    discountFields.style.opacity = '1';
                    discountFields.style.transform = 'translateY(0)';
                }, 10);
            } else {
                discountFields.style.opacity = '0';
                discountFields.style.transform = 'translateY(-10px)';
                
                setTimeout(() => {
                    discountFields.style.display = 'none';
                }, 300);
            }
            
            // Toggle required attributes
            const requiredFields = ['discount_percent', 'discount_start', 'discount_end'];
            requiredFields.forEach(fieldId => {
                const field = document.getElementById(fieldId);
                if (field) {
                    if (this.checked) {
                        field.setAttribute('required', 'required');
                    } else {
                        field.removeAttribute('required');
                        field.value = '';
                    }
                }
            });
        });
        
        // Discount preview calculation
        initDiscountPreview();
    }
}

function initDiscountPreview() {
    const priceInput = document.getElementById('price');
    const discountInput = document.getElementById('discount_percent');
    
    if (priceInput && discountInput) {
        function updateDiscountPreview() {
            const price = parseInt(priceInput.value) || 0;
            const discount = parseInt(discountInput.value) || 0;
            
            const originalPriceEl = document.getElementById('originalPrice');
            const discountAmountEl = document.getElementById('discountAmount');
            const finalPriceEl = document.getElementById('finalPrice');
            const previewEl = document.getElementById('discountPreview');
            
            if (originalPriceEl && discountAmountEl && finalPriceEl) {
                if (price > 0 && discount > 0 && discount <= 99) {
                    const discountAmount = Math.floor(price * discount / 100);
                    const finalPrice = price - discountAmount;
                    
                    originalPriceEl.textContent = formatPrice(price);
                    discountAmountEl.textContent = formatPrice(discountAmount);
                    finalPriceEl.textContent = formatPrice(finalPrice);
                    
                    if (previewEl) {
                        previewEl.style.display = 'block';
                    }
                } else {
                    originalPriceEl.textContent = '-';
                    discountAmountEl.textContent = '-';
                    finalPriceEl.textContent = '-';
                }
            }
        }
        
        priceInput.addEventListener('input', updateDiscountPreview);
        discountInput.addEventListener('input', updateDiscountPreview);
        
        // Initial calculation
        updateDiscountPreview();
    }
}

// ===== DATE VALIDATION =====
function initDateValidation() {
    const discountStart = document.getElementById('discount_start');
    const discountEnd = document.getElementById('discount_end');
    
    if (discountStart && discountEnd) {
        discountEnd.addEventListener('change', function() {
            if (discountStart.value && this.value) {
                if (comparePersianDates(this.value, discountStart.value) <= 0) {
                    showToast('تاریخ پایان باید حداقل یک روز بعد از تاریخ شروع باشد', 'error');
                    this.value = '';
                    this.focus();
                }
            }
        });
        
        discountStart.addEventListener('change', function() {
            const today = this.dataset.minDate;
            if (today && comparePersianDates(this.value, today) < 0) {
                showToast('تاریخ شروع نمی‌تواند قبل از امروز باشد', 'error');
                this.value = today;
            }
            
            // Clear end date if it's before start date
            if (discountEnd.value && comparePersianDates(discountEnd.value, this.value) <= 0) {
                discountEnd.value = '';
            }
        });
    }
}

function comparePersianDates(date1, date2) {
    // Compare dates in format YYYY/MM/DD
    const d1 = date1.replace(/\//g, '');
    const d2 = date2.replace(/\//g, '');
    return d1.localeCompare(d2);
}

// ===== PERSIAN DATE PICKER =====
function initPersianDatePicker() {
    const dateInputs = document.querySelectorAll('.jalali-date');
    
    dateInputs.forEach(input => {
        // Add placeholder format
        if (!input.placeholder) {
            input.placeholder = '۱۴۰۳/۱۰/۰۱';
        }
        
        // Format validation on blur
        input.addEventListener('blur', function() {
            const value = this.value.trim();
            if (value && !isValidPersianDate(value)) {
                showToast('فرمت تاریخ صحیح نیست. مثال: 1403/10/01', 'error');
                this.focus();
            }
        });
        
        // Allow only numbers and /
        input.addEventListener('keypress', function(e) {
            const char = String.fromCharCode(e.which);
            if (!/[0-9\/۰-۹]/.test(char)) {
                e.preventDefault();
            }
        });
        
        // Auto-format as user types
        input.addEventListener('input', function() {
            let value = this.value.replace(/[^0-9۰-۹\/]/g, '');
            value = toEnglishNumber(value);
            
            // Auto-add slashes
            if (value.length === 4 && !value.includes('/')) {
                value += '/';
            } else if (value.length === 7 && value.split('/').length === 2) {
                value += '/';
            }
            
            this.value = value;
        });
    });
}

function isValidPersianDate(dateStr) {
    const pattern = /^1[34]\d{2}\/(0[1-9]|1[0-2])\/(0[1-9]|[12]\d|3[01])$/;
    return pattern.test(toEnglishNumber(dateStr));
}

// ===== FORM VALIDATION =====
function initFormValidation() {
    // Product form validation
    const productForm = document.getElementById('productForm');
    
    if (productForm) {
        productForm.addEventListener('submit', function(e) {
            const discountCheckbox = document.getElementById('has_discount');
            
            if (discountCheckbox && discountCheckbox.checked) {
                const discountPercent = document.getElementById('discount_percent').value;
                const discountStart = document.getElementById('discount_start').value;
                const discountEnd = document.getElementById('discount_end').value;
                
                if (!discountPercent || !discountStart || !discountEnd) {
                    e.preventDefault();
                    showToast('لطفاً تمام فیلدهای تخفیف را پر کنید', 'error');
                    return false;
                }
                
                const percent = parseInt(discountPercent);
                if (percent < 1 || percent > 99) {
                    e.preventDefault();
                    showToast('درصد تخفیف باید بین ۱ تا ۹۹ باشد', 'error');
                    document.getElementById('discount_percent').focus();
                    return false;
                }
                
                if (!isValidPersianDate(discountStart)) {
                    e.preventDefault();
                    showToast('تاریخ شروع تخفیف نامعتبر است', 'error');
                    return false;
                }
                
                if (!isValidPersianDate(discountEnd)) {
                    e.preventDefault();
                    showToast('تاریخ پایان تخفیف نامعتبر است', 'error');
                    return false;
                }
            }
            
            // Check for at least one size
            const sizes = document.querySelectorAll('input[name="sizes[]"]');
            let hasSize = false;
            sizes.forEach(input => {
                if (input.value.trim()) hasSize = true;
            });
            
            if (!hasSize) {
                e.preventDefault();
                showToast('لطفاً حداقل یک سایز وارد کنید', 'error');
                return false;
            }
            
            // Check for at least one color
            const colors = document.querySelectorAll('input[name="colors[]"]');
            let hasColor = false;
            colors.forEach(input => {
                if (input.value.trim()) hasColor = true;
            });
            
            if (!hasColor) {
                e.preventDefault();
                showToast('لطفاً حداقل یک رنگ وارد کنید', 'error');
                return false;
            }
            
            // Show loading state
            showFormLoading(this);
        });
    }
    
    // All forms loading state
    document.querySelectorAll('form:not(#productForm)').forEach(form => {
        form.addEventListener('submit', function() {
            showFormLoading(this);
        });
    });
}

function showFormLoading(form) {
    const button = form.querySelector('button[type="submit"]');
    
    if (button && !button.disabled) {
        const originalContent = button.innerHTML;
        button.disabled = true;
        button.dataset.originalContent = originalContent;
        button.innerHTML = '<i class="fas fa-spinner fa-spin"></i> لطفاً صبر کنید...';
        
        // Re-enable after 10 seconds (in case of error)
        setTimeout(() => {
            if (button.disabled) {
                button.disabled = false;
                button.innerHTML = originalContent;
            }
        }, 10000);
    }
}

// ===== PRODUCT CARD EFFECTS =====
function initProductCardEffects() {
    document.querySelectorAll('.product-card').forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
}

// ===== CART ANIMATIONS =====
function initCartAnimations() {
    document.querySelectorAll('.btn-cart, .btn-add-cart').forEach(button => {
        button.addEventListener('click', function(e) {
            // Create ripple effect
            createRipple(this, e);
            
            // Create floating check icon
            const icon = document.createElement('div');
            icon.innerHTML = '<i class="fas fa-check"></i>';
            icon.className = 'cart-success-icon';
            icon.style.cssText = `
                position: fixed;
                top: 50%;
                left: 50%;
                transform: translate(-50%, -50%) scale(0);
                font-size: 3rem;
                color: #6bcb77;
                z-index: 9999;
                pointer-events: none;
            `;
            
            document.body.appendChild(icon);
            
            // Animate
            setTimeout(() => {
                icon.style.transition = 'transform 0.3s ease';
                icon.style.transform = 'translate(-50%, -50%) scale(1)';
            }, 10);
            
            setTimeout(() => {
                icon.style.opacity = '0';
                setTimeout(() => icon.remove(), 300);
            }, 500);
            
            // Update cart badge animation
            const cartBadge = document.querySelector('.cart-badge');
            if (cartBadge) {
                cartBadge.style.transform = 'scale(1.3)';
                setTimeout(() => {
                    cartBadge.style.transform = 'scale(1)';
                }, 300);
            }
        });
    });
}

function createRipple(element, event) {
    const ripple = document.createElement('span');
    ripple.className = 'ripple-effect';
    
    const rect = element.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    
    ripple.style.cssText = `
        position: absolute;
        width: ${size}px;
        height: ${size}px;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.5);
        transform: scale(0);
        animation: ripple 0.6s linear;
        pointer-events: none;
        left: ${event.clientX - rect.left - size/2}px;
        top: ${event.clientY - rect.top - size/2}px;
    `;
    
    element.style.position = 'relative';
    element.style.overflow = 'hidden';
    element.appendChild(ripple);
    
    setTimeout(() => ripple.remove(), 600);
}

// Add ripple animation style
if (!document.getElementById('rippleStyle')) {
    const style = document.createElement('style');
    style.id = 'rippleStyle';
    style.textContent = `
        @keyframes ripple {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
}

// ===== SEARCH FUNCTIONALITY =====
function initSearchFunctionality() {
    const searchInput = document.getElementById('searchInput');
    
    if (searchInput) {
        searchInput.addEventListener('input', debounce(function() {
            const query = this.value.trim().toLowerCase();
            const products = document.querySelectorAll('.product-card');
            let visibleCount = 0;
            
            products.forEach(product => {
                const name = product.querySelector('.product-name')?.textContent.toLowerCase() || '';
                const category = product.querySelector('.product-category')?.textContent.toLowerCase() || '';
                const age = product.querySelector('.product-age')?.textContent.toLowerCase() || '';
                
                const matches = name.includes(query) || category.includes(query) || age.includes(query);
                
                if (matches || query === '') {
                    product.closest('.col-lg-3, .col-md-4, .col-sm-6').style.display = '';
                    visibleCount++;
                } else {
                    product.closest('.col-lg-3, .col-md-4, .col-sm-6').style.display = 'none';
                }
            });
            
            // Show/hide no results message
            updateNoResultsMessage(visibleCount, query);
        }, 300));
    }
}

function updateNoResultsMessage(count, query) {
    let noResultsEl = document.getElementById('noSearchResults');
    
    if (count === 0 && query) {
        if (!noResultsEl) {
            noResultsEl = document.createElement('div');
            noResultsEl.id = 'noSearchResults';
            noResultsEl.className = 'col-12 text-center py-5';
            noResultsEl.innerHTML = `
                <i class="fas fa-search fa-3x text-muted mb-3"></i>
                <h4>نتیجه‌ای یافت نشد</h4>
                <p class="text-muted">محصولی با عبارت "${query}" پیدا نشد</p>
            `;
            
            const productsRow = document.querySelector('.products-section .row');
            if (productsRow) {
                productsRow.appendChild(noResultsEl);
            }
        }
    } else if (noResultsEl) {
        noResultsEl.remove();
    }
}

// ===== UTILITY FUNCTIONS =====

// Debounce function
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func.apply(this, args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Format price with commas
function formatPrice(price) {
    return new Intl.NumberFormat('fa-IR').format(price);
}

// Email validation
function isValidEmail(email) {
    const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return pattern.test(email);
}

// Persian to English numbers
function toEnglishNumber(str) {
    const persianNumbers = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
    const englishNumbers = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];
    
    let result = str;
    for (let i = 0; i < 10; i++) {
        result = result.replace(new RegExp(persianNumbers[i], 'g'), englishNumbers[i]);
    }
    return result;
}

// English to Persian numbers
function toPersianNumber(num) {
    const persianNumbers = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
    return num.toString().replace(/[0-9]/g, function(w) {
        return persianNumbers[+w];
    });
}

// Toast notification
function showToast(message, type = 'info') {
    // Remove existing toasts
    document.querySelectorAll('.custom-toast').forEach(t => t.remove());
    
    const toast = document.createElement('div');
    toast.className = `custom-toast toast-${type}`;
    
    const icons = {
        success: 'fa-check-circle',
        error: 'fa-exclamation-circle',
        warning: 'fa-exclamation-triangle',
        info: 'fa-info-circle'
    };
    
    const colors = {
        success: '#6bcb77',
        error: '#ff6b6b',
        warning: '#ffd93d',
        info: '#4dabf7'
    };
    
    toast.innerHTML = `
        <i class="fas ${icons[type]}"></i>
        <span>${message}</span>
    `;
    
    toast.style.cssText = `
        position: fixed;
        top: 100px;
        left: 50%;
        transform: translateX(-50%) translateY(-20px);
        background: white;
        color: ${colors[type]};
        padding: 15px 25px;
        border-radius: 15px;
        box-shadow: 0 10px 40px rgba(0,0,0,0.15);
        z-index: 9999;
        display: flex;
        align-items: center;
        gap: 10px;
        font-weight: 600;
        border-right: 4px solid ${colors[type]};
        opacity: 0;
        transition: all 0.3s ease;
    `;
    
    document.body.appendChild(toast);
    
    // Animate in
    setTimeout(() => {
        toast.style.opacity = '1';
        toast.style.transform = 'translateX(-50%) translateY(0)';
    }, 10);
    
    // Animate out
    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateX(-50%) translateY(-20px)';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// ===== MODAL HELPERS =====
function showConfirmModal(title, message, onConfirm) {
    const modalId = 'confirmModal_' + Date.now();
    
    const modalHtml = `
        <div class="modal fade" id="${modalId}" tabindex="-1">
            <div class="modal-dialog modal-dialog-centered">
                <div class="modal-content">
                    <div class="modal-header">
                        <h5 class="modal-title"><i class="fas fa-question-circle text-warning"></i> ${title}</h5>
                        <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                    </div>
                    <div class="modal-body">
                        <p>${message}</p>
                    </div>
                    <div class="modal-footer">
                        <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">انصراف</button>
                        <button type="button" class="btn btn-primary" id="${modalId}_confirm">تأیید</button>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    document.body.insertAdjacentHTML('beforeend', modalHtml);
    
    const modal = new bootstrap.Modal(document.getElementById(modalId));
    modal.show();
    
    document.getElementById(`${modalId}_confirm`).addEventListener('click', function() {
        modal.hide();
        if (onConfirm) onConfirm();
    });
    
    document.getElementById(modalId).addEventListener('hidden.bs.modal', function() {
        this.remove();
    });
}

// ===== LAZY LOADING IMAGES =====
function initLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                observer.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}

// ===== KEYBOARD SHORTCUTS =====
document.addEventListener('keydown', function(e) {
    // ESC to close modals
    if (e.key === 'Escape') {
        const modals = document.querySelectorAll('.modal.show');
        modals.forEach(modal => {
            const bsModal = bootstrap.Modal.getInstance(modal);
            if (bsModal) bsModal.hide();
        });
    }
    
    // Ctrl + / to focus search
    if (e.ctrlKey && e.key === '/') {
        e.preventDefault();
        const searchInput = document.getElementById('searchInput');
        if (searchInput) searchInput.focus();
    }
});

// ===== PRINT STYLES FOR ADMIN =====
function printSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (!section) return;
    
    const printWindow = window.open('', '_blank');
    printWindow.document.write(`
        <html>
        <head>
            <title>چاپ - کودک زیبا</title>
            <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.rtl.min.css" rel="stylesheet">
            <link href="https://fonts.googleapis.com/css2?family=Vazirmatn:wght@400;500;600;700&display=swap" rel="stylesheet">
            <style>
                body { font-family: 'Vazirmatn', sans-serif; direction: rtl; padding: 20px; }
                @media print { .no-print { display: none; } }
            </style>
        </head>
        <body>
            ${section.innerHTML}
        </body>
        </html>
    `);
    printWindow.document.close();
    printWindow.print();
}

// ===== EXPORT DATA (for admin) =====
function exportTableToCSV(tableId, filename) {
    const table = document.getElementById(tableId);
    if (!table) return;
    
    let csv = [];
    const rows = table.querySelectorAll('tr');
    
    rows.forEach(row => {
        const cols = row.querySelectorAll('td, th');
        const rowData = [];
        cols.forEach(col => {
            rowData.push('"' + col.innerText.replace(/"/g, '""') + '"');
        });
        csv.push(rowData.join(','));
    });
    
    const csvContent = '\uFEFF' + csv.join('\n'); // BOM for UTF-8
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = filename + '.csv';
    link.click();
}

// ===== INITIALIZE ON WINDOW LOAD =====
window.addEventListener('load', function() {
    // Remove loading state if any
    document.body.classList.remove('loading');
    
    // Initialize lazy loading
    initLazyLoading();
    
    // Add loaded class for animations
    document.body.classList.add('loaded');
});

// ===== SERVICE WORKER REGISTRATION (for PWA) =====
if ('serviceWorker' in navigator) {
    window.addEventListener('load', function() {
        // Uncomment to enable PWA
        // navigator.serviceWorker.register('/sw.js').then(function(registration) {
        //     console.log('ServiceWorker registered');
        // }).catch(function(err) {
        //     console.log('ServiceWorker registration failed');
        // });
    });
}