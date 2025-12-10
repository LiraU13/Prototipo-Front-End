document.addEventListener('DOMContentLoaded', () => {
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    const body = document.body;

    // 1. Setup Dropdowns FIRST to identify toggles
    const dropdowns = document.querySelectorAll('.dropdown');
    
    dropdowns.forEach(dropdown => {
        const link = dropdown.querySelector('a');
        
        if(link) {
            link.classList.add('dropdown-toggle');
            
            // Interaction on Mobile:
            // User requested HOVER to open (handled by CSS now) 
            // and CLICK on option to close.
            // But we must handle the click on the toggle itself. 
            link.addEventListener('click', (e) => {
                if (window.innerWidth <= 768) {
                    e.preventDefault(); // Just prevent navigation/jumping
                    // No need to toggle class if using hover interaction requested by user
                    // However, for better touch support, we could toggle specific class if focus isn't enough.
                    // But user specifically asked for "cursor over" behavior. 
                }
            });
        }
    });

    // 2. Main Mobile Menu Toggle
    if (hamburger && navLinks) {
        hamburger.addEventListener('click', (e) => {
            e.stopPropagation();
            toggleMenu();
        });

        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (navLinks.classList.contains('active') && !navLinks.contains(e.target) && !hamburger.contains(e.target)) {
                closeMenu();
            }
        });

        // Close menu when clicking ANY link that is NOT a dropdown toggle
        // IMPORTANT: identifying .dropdown-toggle correctly now because we added classes first.
        navLinks.querySelectorAll('a:not(.dropdown-toggle)').forEach(link => {
            link.addEventListener('click', () => {
                closeMenu();
            });
        });
    }

    function toggleMenu() {
        navLinks.classList.toggle('active');
        hamburger.classList.toggle('active');
        
        if(navLinks.classList.contains('active')){
            body.classList.add('no-scroll');
        } else {
            body.classList.remove('no-scroll');
        }
        
        // Animate icon
        const icon = hamburger.querySelector('i');
        if(icon) {
            if(navLinks.classList.contains('active')) {
                icon.classList.remove('bx-menu');
                icon.classList.add('bx-x');
            } else {
                icon.classList.remove('bx-x');
                icon.classList.add('bx-menu');
            }
        }
    }

    function closeMenu() {
        if(navLinks.classList.contains('active')) {
            navLinks.classList.remove('active');
            hamburger.classList.remove('active');
            body.classList.remove('no-scroll');
            
            const icon = hamburger.querySelector('i');
            if(icon){
                icon.classList.remove('bx-x');
                icon.classList.add('bx-menu');
            }
        }
    }
    
    // Reset on resize
    window.addEventListener('resize', () => {
        if (window.innerWidth > 768) {
            closeMenu();
            // Dropdowns reset automatically via CSS media queries
        }
    });
});
