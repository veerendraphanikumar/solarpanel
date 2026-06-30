// Mobile Menu Handler - Clean Version
(function() {
    'use strict';
    
    console.log('Mobile menu script loaded');
    
    // Wait for DOM to be ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initMobileMenu);
    } else {
        initMobileMenu();
    }
    
    function initMobileMenu() {
        const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
        const navMenu = document.querySelector('.nav-menu');
        const body = document.body;
        
        console.log('Initializing mobile menu...');
        console.log('Toggle button found:', !!mobileMenuToggle);
        console.log('Nav menu found:', !!navMenu);
        
        if (!mobileMenuToggle || !navMenu) {
            console.error('Mobile menu elements not found!');
            return;
        }
        
        // Toggle menu on button click
        mobileMenuToggle.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            
            const isCurrentlyOpen = navMenu.classList.contains('active');
            console.log('Menu toggle clicked. Currently open:', isCurrentlyOpen);
            
            if (isCurrentlyOpen) {
                closeMenu();
            } else {
                openMenu();
            }
        });
        
        // Function to open menu
        function openMenu() {
            console.log('Opening menu...');
            mobileMenuToggle.classList.add('open');
            navMenu.classList.add('active');
            body.classList.add('menu-open');
            mobileMenuToggle.setAttribute('aria-label', 'Close menu');
            mobileMenuToggle.setAttribute('aria-expanded', 'true');
            
            console.log('Menu opened. Classes:', navMenu.className);
        }
        
        // Function to close menu
        function closeMenu() {
            console.log('Closing menu...');
            mobileMenuToggle.classList.remove('open');
            navMenu.classList.remove('active');
            body.classList.remove('menu-open');
            mobileMenuToggle.setAttribute('aria-label', 'Open menu');
            mobileMenuToggle.setAttribute('aria-expanded', 'false');
            
            console.log('Menu closed. Classes:', navMenu.className);
        }
        
        // Close menu when clicking on a link
        const navLinks = navMenu.querySelectorAll('a');
        console.log('Found nav links:', navLinks.length);
        
        navLinks.forEach(link => {
            link.addEventListener('click', function(e) {
                console.log('Nav link clicked, closing menu');
                closeMenu();
            });
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', function(event) {
            const isClickInsideMenu = navMenu.contains(event.target);
            const isClickOnToggle = mobileMenuToggle.contains(event.target);
            
            if (!isClickInsideMenu && !isClickOnToggle && navMenu.classList.contains('active')) {
                console.log('Click outside detected, closing menu');
                closeMenu();
            }
        });
        
        // Close menu on escape key
        document.addEventListener('keydown', function(event) {
            if (event.key === 'Escape' && navMenu.classList.contains('active')) {
                console.log('Escape key pressed, closing menu');
                closeMenu();
            }
        });
        
        console.log('Mobile menu initialized successfully');
    }
})();
