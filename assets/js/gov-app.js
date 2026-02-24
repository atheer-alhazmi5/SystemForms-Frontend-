/**
 * Government Template - Home Page JavaScript
 * Handles all interactions for the government home page
 */

(function() {
    'use strict';
    
    // ============================================
    // SEARCH FUNCTIONALITY
    // ============================================
    const searchInput = document.getElementById('searchInput');
    const clearBtn = document.getElementById('clearBtn');
    const searchSuggestions = document.getElementById('searchSuggestions');
    
    if (searchInput) {
        // Mock search data
        const searchData = [
            'نموذج طلب إجازة',
            'نموذج انتداب',
            'تقرير دوري',
            'صندوق الوارد',
            'إدارة المستخدمين',
            'النماذج الجاهزة',
            'إنشاء نموذج جديد',
            'التقارير والإحصائيات'
        ];
        
        // Show/hide clear button
        searchInput.addEventListener('input', function(e) {
            const value = e.target.value.trim();
            
            if (value.length > 0) {
                clearBtn.classList.remove('d-none');
                showSuggestions(value);
            } else {
                clearBtn.classList.add('d-none');
                hideSuggestions();
            }
        });
        
        // Clear search
        clearBtn.addEventListener('click', function() {
            searchInput.value = '';
            clearBtn.classList.add('d-none');
            hideSuggestions();
            searchInput.focus();
        });
        
        // Show suggestions
        function showSuggestions(query) {
            const filtered = searchData.filter(item => 
                item.includes(query)
            );
            
            if (filtered.length === 0) {
                hideSuggestions();
                return;
            }
            
            const html = filtered.map(item => `
                <div class="suggestion-item" data-value="${item}">
                    <i class="bi bi-search me-2"></i>${item}
                </div>
            `).join('');
            
            searchSuggestions.innerHTML = html;
            searchSuggestions.classList.remove('d-none');
            
            // Click handler for suggestions
            searchSuggestions.querySelectorAll('.suggestion-item').forEach(item => {
                item.addEventListener('click', function() {
                    searchInput.value = this.dataset.value;
                    hideSuggestions();
                });
            });
        }
        
        function hideSuggestions() {
            searchSuggestions.classList.add('d-none');
        }
        
        // Close suggestions when clicking outside
        document.addEventListener('click', function(e) {
            if (!e.target.closest('.search-container')) {
                hideSuggestions();
            }
        });
        
        // Keyboard navigation
        searchInput.addEventListener('keydown', function(e) {
            if (e.key === 'Escape') {
                hideSuggestions();
            }
        });
    }
    
    // ============================================
    // LANGUAGE TOGGLE
    // ============================================
    const langToggle = document.getElementById('langToggle');
    
    if (langToggle) {
        langToggle.addEventListener('click', function() {
            const currentLang = document.documentElement.lang;
            const newLang = currentLang === 'ar' ? 'en' : 'ar';
            const newDir = newLang === 'ar' ? 'rtl' : 'ltr';
            
            document.documentElement.lang = newLang;
            document.documentElement.dir = newDir;
            
            this.textContent = newLang === 'ar' ? 'EN' : 'عربي';
            
            // Store preference
            localStorage.setItem('preferredLang', newLang);
        });
        
        // Load saved preference
        const savedLang = localStorage.getItem('preferredLang');
        if (savedLang && savedLang !== 'ar') {
            langToggle.click();
        }
    }
    
    // ============================================
    // TOOLTIPS
    // ============================================
    const tooltipTriggerList = [].slice.call(
        document.querySelectorAll('[data-bs-toggle="tooltip"]')
    );
    
    tooltipTriggerList.map(function (tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl);
    });
    
    // ============================================
    // FEEDBACK SECTION
    // ============================================
    const feedbackYes = document.getElementById('feedbackYes');
    const feedbackNo = document.getElementById('feedbackNo');
    const feedbackForm = document.getElementById('feedbackForm');
    
    if (feedbackYes) {
        feedbackYes.addEventListener('click', function() {
            feedbackForm.classList.remove('d-none');
            this.classList.add('active');
            feedbackNo.classList.remove('active');
        });
    }
    
    if (feedbackNo) {
        feedbackNo.addEventListener('click', function() {
            feedbackForm.classList.remove('d-none');
            this.classList.add('active');
            feedbackYes.classList.remove('active');
        });
    }
    
    // ============================================
    // SHOW ALL FEATURES BUTTON
    // ============================================
    const showAllFeatures = document.getElementById('showAllFeatures');
    
    if (showAllFeatures) {
        showAllFeatures.addEventListener('click', function() {
            // This would load more features dynamically
            alert('سيتم تحميل المزيد من المميزات...');
        });
    }
    
    // ============================================
    // SMOOTH SCROLL
    // ============================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href !== '#' && href !== '#!') {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });
    
    // ============================================
    // UPDATE DATES IN FOOTER
    // ============================================
    const lastPageUpdate = document.getElementById('lastPageUpdate');
    const lastPlatformUpdate = document.getElementById('lastPlatformUpdate');
    
    if (lastPageUpdate) {
        const now = new Date();
        const options = { 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
        };
        lastPageUpdate.textContent = now.toLocaleDateString('ar-SA', options);
    }
    
    if (lastPlatformUpdate) {
        const now = new Date();
        const options = { 
            year: 'numeric', 
            month: 'long'
        };
        lastPlatformUpdate.textContent = now.toLocaleDateString('ar-SA', options);
    }
    
    // ============================================
    // ACCESSIBILITY ENHANCEMENTS
    // ============================================
    
    // Keyboard navigation for clickable cards
    document.querySelectorAll('.card-clickable').forEach(card => {
        card.setAttribute('tabindex', '0');
        card.setAttribute('role', 'button');
        
        card.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                const link = this.querySelector('a');
                if (link) {
                    link.click();
                }
            }
        });
    });
    
    // ARIA labels for interactive elements
    document.querySelectorAll('.card-clickable a').forEach(link => {
        if (!link.hasAttribute('aria-label')) {
            const cardTitle = link.closest('.card').querySelector('.card-title');
            if (cardTitle) {
                link.setAttribute('aria-label', cardTitle.textContent.trim());
            }
        }
    });
    
    // ============================================
    // MOBILE MENU ACCESSIBILITY
    // ============================================
    const navbarToggler = document.querySelector('.navbar-toggler');
    const navbarCollapse = document.querySelector('.navbar-collapse');
    
    if (navbarToggler && navbarCollapse) {
        navbarToggler.addEventListener('click', function() {
            const isExpanded = this.getAttribute('aria-expanded') === 'true';
            this.setAttribute('aria-expanded', !isExpanded);
        });
    }
    
    // ============================================
    // LOADING STATE
    // ============================================
    window.addEventListener('load', function() {
        document.body.classList.add('loaded');
    });
    
    // ============================================
    // CONSOLE MESSAGE
    // ============================================
    console.log('%c🇸🇦 نظام إدارة النماذج الإلكترونية', 'color: #006341; font-size: 20px; font-weight: bold');
    console.log('%cبني وفقاً لنظام التصميم الحكومي السعودي', 'color: #666; font-size: 12px');
    console.log('design.dga.gov.sa');
    
})();
