document.addEventListener('DOMContentLoaded', function() {
    // Get all navigation links
    const navLinks = document.querySelectorAll('.nav-link, .logo, .color-card, .footer-link');
    const pageSections = document.querySelectorAll('.page-section');
    
    // Function to switch pages
    function switchPage(pageId) {
        // Hide all pages
        pageSections.forEach(section => {
            section.classList.remove('active');
        });
        
        // Show the selected page
        const targetPage = document.getElementById(pageId);
        if (targetPage) {
            targetPage.classList.add('active');
        }
        
        // Update active nav link
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('data-page') === pageId) {
                link.classList.add('active');
            }
        });
        
        // Update body theme class
        document.body.className = pageId + '-theme';
        
        // Scroll to top
        window.scrollTo(0, 0);
        
        // Close mobile menu if open
        closeMobileMenu();
    }
    
    // Add click event listeners to all navigation elements
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const pageId = this.getAttribute('data-page');
            if (pageId) {
                switchPage(pageId);
            }
        });
    });
    
    // Mobile menu functionality
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinksContainer = document.querySelector('.nav-links');
    
    function toggleMobileMenu() {
        navLinksContainer.classList.toggle('active');
        menuToggle.classList.toggle('active');
    }
    
    function closeMobileMenu() {
        navLinksContainer.classList.remove('active');
        menuToggle.classList.remove('active');
    }
    
    if (menuToggle && navLinksContainer) {
        menuToggle.addEventListener('click', function(e) {
            e.stopPropagation();
            toggleMobileMenu();
        });
        
        // Close menu when clicking on a link
        const navLinksItems = navLinksContainer.querySelectorAll('a');
        navLinksItems.forEach(link => {
            link.addEventListener('click', function() {
                closeMobileMenu();
            });
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', function(event) {
            if (!event.target.closest('.nav-container')) {
                closeMobileMenu();
            }
        });
    }
    
    // Initialize with home page
    switchPage('home');
});