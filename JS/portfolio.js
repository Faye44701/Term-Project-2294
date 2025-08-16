// Student: Farnaz Gholami, Student #: A01416717, Term Project 
$(document).ready(function() {
    
    // Check if particles library is available
    if (typeof particlesJS !== "undefined") {
        // Create animated background particles for portfolio page
        particlesJS("particles-js", {
            particles: {
                // Fewer particles than home page for subtler effect
                number: { value: 60, density: { enable: true, value_area: 800 } },
                // Pink particles to match theme
                color: { value: "#f472b6" },
                // Circular particle shape
                shape: { type: "circle" },
                // More transparent than home page
                opacity: { value: 0.3 },
                // Small particles with random sizes
                size: { value: 2, random: true },
                // Connect particles with lines
                line_linked: { enable: true, distance: 120, color: "#f472b6", opacity: 0.3, width: 1 },
                // Particles move at medium speed
                move: { enable: true, speed: 4, out_mode: "out" }
            },
            interactivity: {
                // Set up mouse Interaction
                detect_on: "canvas",
                events: {
                    // Push Particles away when mouse hovers
                    onhover: { enable: true, mode: "repulse" },
                    // Add particles when mouse clicks
                    onclick: { enable: true, mode: "push" },
                    // Adjust when window resizes
                    resize: true
                }
            },
            // Support hight-resolution displays
            retina_detect: true
        });
    }

    // Check if AOS animation library is available
    if (typeof AOS !== "undefined") {
        // Initialize scroll animations
        AOS.init({
            // Animation duration (1 second)
            duration: 1000,
            // Only animate once when scrolling
            once: true,
            // Different starting points for different screen sizes
            offset: window.innerWidth >= 1200 ? 200 : (window.innerWidth >= 768 ? 150 : 100)
        });
        
        // Refresh animations when window size changes
        window.addEventListener("resize", function(){ 
            AOS.refresh(); 
        });
    }

    // Check if CountUp number animation library is available
    if (typeof CountUp !== "undefined") {
        // Find all elements that should count up
        const counters = document.querySelectorAll(".counter");
        // Track if we've already started counting
        let started = false;

        // Function to start all counter animations
        function startCounters() {
            // Don't start again if already started
            if (started) return;
            started = true;
            
            // Go through each counter element
            counters.forEach(function(counter){
                // Get target number from HTML attribute
                var target = parseInt(counter.getAttribute("data-target"), 10);
                // Create counter animation 
                var instance = new CountUp.CountUp(counter, target, { duration: 2, separator: '' });
                // Start animation if no errors
                if (!instance.error) instance.start();
            });
        }

        // Find call-to-action section to watch
        const cta = document.querySelector(".call-to-action");
        if (cta) {
            // Create observer to watch when CTA comes into view
            const observer = new IntersectionObserver(function(entries){
                entries.forEach(function(entry){
                    // If CTA section is visible, start counters
                    if (entry.isIntersecting) startCounters();
                });
            }, { threshold: 0.2 }); // Start when 20% visible
            // Start watching the CTA section
            observer.observe(cta);
        }
    }

    // Find hamburger menu button
    const menuToggle = document.querySelector('.js-menu-toggle');
    // Find navigation menu
    const menu = document.querySelector('.js-menu');
    
    // If both exist, set up click handler
    if (menuToggle && menu) {
        menuToggle.addEventListener('click', function() {
            // Toggle active class for hamburger animation
            menuToggle.classList.toggle('active');
            // Check if menu is currently open
            const isOpen = menu.getAttribute('data-open') === '1';
            // Toggle between open and closed
            menu.setAttribute('data-open', isOpen ? '0' : '1');
        });
    }
    
    // Initialize the portfolio carousel with Slick library
    $('.portfolio-carousel').slick({
        slidesToShow: 3,      
        slidesToScroll: 1,    
        infinite: true,        
        dots: true,          
        arrows: true,          
        autoplay: true,       
        autoplaySpeed: 3000, 

        // Custom arrow HTML with Font Awesome icons
        prevArrow: '<button type="button" class="slick-prev custom-arrow"><i class="fa fa-chevron-left"></i></button>',
        nextArrow: '<button type="button" class="slick-next custom-arrow"><i class="fa fa-chevron-right"></i></button>',
        // Responsive settings for different screen sizes
        responsive: [
            {
                // Mobile settings (under 767px)
                breakpoint: 767,
                settings: {
                    slidesToShow: 1,     
                    slidesToScroll: 1,     
                    centerMode: true,      
                    centerPadding: '20px', 
                    arrows: false,        
                    dots: true           
                }
            },
            {
                // Tablet settings (768px to 1199px)
                breakpoint: 1199,
                settings: {
                    slidesToShow: 2,     
                    slidesToScroll: 1,    
                    arrows: true,   
                    dots: true           
                }
            }
        ]
    });

    // Style the custom arrows after slick loads
    $(".custom-arrow").css({
        "position": "absolute",                          
        "top": "50%",                                  
        "transform": "translateY(-50%)",                 
        "background": "#f472b6",                       
        "color": "#fff",                               
        "border": "none",                             
        "width": "40px",                               
        "height": "40px",                           
        "border-radius": "50%",                         
        "cursor": "pointer",                           
        "z-index": "10",                                 
        "transition": "all 0.3s ease",                
        "box-shadow": "0 4px 12px rgba(244, 114, 182, 0.3)" 
    });

    // Position arrows on left and right sides
    $(".slick-prev.custom-arrow").css("left", "-20px");   
    $(".slick-next.custom-arrow").css("right", "-20px");  

    // Arrow hover effects
    $(".custom-arrow").hover(
        function() {
            // Mouse enters - change to green and grow
            $(this).css({
                "background": "#10b981",                        
                "transform": "translateY(-50%) scale(1.1)",      
                "box-shadow": "0 6px 16px rgba(16, 185, 129, 0.4)" 
            });
        },
        function() {
            // Mouse leaves - back to pink and normal size
            $(this).css({
                "background": "#f472b6",                       
                "transform": "translateY(-50%) scale(1)",       
                "box-shadow": "0 4px 12px rgba(244, 114, 182, 0.3)" 
            });
        }
    );
    
    // Check if Lightbox library is availeble 
    if (window.lightbox) {
        // Configure Lightbox options
        lightbox.option({ 
            resizeDuration: 200,                   
            wrapAround: true,                  
            albumLabel: 'Image %1 of %2',          
            fadeDuration: 300                      
        });
    }

    // Find all gallery items to be filtered
    const galleryItems = $('.gallery-item');
    // Define available categories
    const categories = ['all', 'web-dev', 'ui-ux', 'design', 'photography'];
    
    // Create filter buttons dynamically
    function createFilterButtons() {

        // Find container for filter buttons
        const filterContainer = $('.filter-controls');
        
        const buttonLabels = {
            'all': 'All Projects',
            'web-dev': 'Web Development', 
            'ui-ux': 'UI/UX Design',
            'design': 'Design',
            'photography': 'Photography'
        };
        
        // Create a button for each category
        categories.forEach(function(category, index) {
            // Create new button element
            const button = $('<button>')
                .addClass('filter-btn js-filter')     
                .attr('data-filter', category)       
                .text(buttonLabels[category]);        
                
            // Make first button active by default
            if (index === 0) button.addClass('active');
            // Add button to container
            filterContainer.append(button);
        });
    }
    
    // Add data-category attributes to gallery items based on their position
    function assignCategories() {
        // Go through each gallery item
        galleryItems.each(function(index) {
            let category;
            // Assign category based on position in grid
            if (index >= 0 && index <= 3) {
                category = 'web-dev';         
            } else if (index >= 4 && index <= 7) {
                category = 'ui-ux';           
            } else if (index >= 8 && index <= 11) {
                category = 'design';          
            } else {
                category = 'photography';     
            }

            // Set the category attribute on the element
            $(this).attr('data-category', category);
        });
    }
    
    // Enhanced filter functianalioty with animations
    function setupFilters() {

        // When any filter button is clicked
        $('.filter-controls').on('click', '.js-filter', function() {

            // Get the filter category from clicked button
            const filter = $(this).attr('data-filter');
            
            // Remove active class and reset styling from all buttons
            $('.js-filter').removeClass('active').css({
                'background': 'rgba(255, 255, 255, 0.1)',  
                'color': '#fff',                         
                'transform': 'scale(1)'                  
            });
            
            // Add active class and styling to clicked button
            $(this).addClass('active').css({
                'background': '#f472b6',                 
                'color': '#fff',                        
                'transform': 'scale(1.05)'              
            });
            
            // Filter gallery items with enhanced animation
            galleryItems.each(function() {
                // Get category of this gallery item
                const itemCategory = $(this).attr('data-category');
                
                // Show item if it matches filter or if showing all
                if (filter === 'all' || itemCategory === filter) {
                    $(this).fadeIn(400).css('transform', 'scale(1)');  
                } else {
                    $(this).fadeOut(300);                           
                }
            });
        });
    }

    // Initialize filter system
    createFilterButtons();  
    assignCategories();    
    setupFilters();        
    
    // When a work card in the carousel is clicked
    $('.work-card').on('click', function() {
        // Get category from the card's caption
        const category = $(this).find('figcaption').text().toLowerCase().replace(/[^a-z]/g, '');
        // Map card categories to filter categories
        const categoryMap = {
            'webdevelopment': 'web-dev',
            'uiuxdesign': 'ui-ux', 
            'digitalart': 'design',
            'photography': 'photography'
        };
        
        // Get the corresponding filter category
        const filterCategory = categoryMap[category] || 'all';
        // Trigger click on the appropriate filter button
        $(`.js-filter[data-filter="${filterCategory}"]`).trigger('click');
        
        // Smooth scroll to gallery section
        $('html, body').animate({
            scrollTop: $('.gallery-grid').offset().top - $('.site-header').outerHeight() - 20
        }, 800); // Takes 0.8 seconds to scroll
    });
    
    // Enhanced Gallery hover effects
    $('.gallery-item').hover(
        function() {
            // Mouse enters - zoom image and lift card
            $(this).find('.gallery-placeholder').css({
                'transform': 'scale(1.1)',            
                'transition': 'transform 0.3s ease'    
            });
            $(this).css({
                'box-shadow': '0 15px 35px rgba(244, 114, 182, 0.4)',
                'transform': 'translateY(-5px)'       
            });
        },
        function() {
            // Mouse leaves - return to normal
            $(this).find('.gallery-placeholder').css('transform', 'scale(1)'); 
            $(this).css({
                'box-shadow': 'none',               
                'transform': 'translateY(0)'          
            });
        }
    );
    
    // Enhanced Work card hover effects
    $('.work-card').hover(
        function() {
            // Mouse enters - dramatic lift and grow effect
            $(this).css({
                'transform': 'translateY(-15px) scale(1.03)',      
                'box-shadow': '0 20px 40px rgba(244, 114, 182, 0.4)', 
                'transition': 'all 0.3s ease'                     
            });
        },
        function() {
            // Mouse leaves - return to default hover state
            $(this).css({
                'transform': 'translateY(-10px) scale(1)',    
                'box-shadow': '0 15px 35px rgba(244, 114, 182, 0.3)' 
            });
        }
    );

    // When clicking navigation links that start with #
    $('a[href^="#"]').on('click', function(e) {
        e.preventDefault(); // Prevent browser's default jump behavior
        
        // Get target section ID
        const targetId = $(this).attr('href');
        // Find the target section
        const targetElement = $(targetId);
        
        // If target section exists
        if (targetElement.length) {
            // Get header height to avoid scrolling behind fixed header
            const headerHeight = $('.site-header').outerHeight();
            // Calculate final scroll position
            const targetPosition = targetElement.offset().top - headerHeight;
            
            // Smooth scroll to target
            $('html, body').animate({
                scrollTop: targetPosition
            }, 500); // Takes 0.5 seconds
        }
    });
    
    // When user scrolls the page
    $(window).on('scroll', function() {
        // Find the navigation bar
        const nav = $('.site-header');
        // If scrolled down more than 100 pixels
        if ($(window).scrollTop() > 100) {
            // Make navigation more solid and add shadow
            nav.css({
                'background': 'rgba(44, 1, 109, 0.98)',      
                'box-shadow': '0 2px 20px rgba(244, 114, 182, 0.3)' 
            });
        } else {
            // Make navigation more transparent and remove shadow
            nav.css({
                'background': 'rgba(44, 1, 109, 0.95)',
                'box-shadow': 'none'                             
            });
        }
    });


    // Create scroll to top button
    const scrollTopButton = $('<button class="scroll-top-btn">↑</button>');
    // Add button to page
    $("body").append(scrollTopButton);
    // Hide initially
    scrollTopButton.hide();
    
    // Style the scroll to top button
    scrollTopButton.css({
        position: "fixed",     
        bottom: "30px",       
        right: "30px",         
        width: "50px",        
        height: "50px",        
        border: "none",        
        borderRadius: "50%",   
        background: "#f472b6", 
        color: "#fff",         
        fontSize: "20px",     
        cursor: "pointer",      
        zIndex: 1000,         
        transition: "0.3s"     
    });

    // Show/hide scroll to top button based on scroll position
    $(window).on("scroll", function () {
        // If scrolled down more than 500 pixels
        if ($(this).scrollTop() > 500) {
            scrollTopButton.fadeIn();  
        } else {
            scrollTopButton.fadeOut();
        }
    });

    // Scroll to top when button is clicked
    scrollTopButton.on("click", function() {
        // Smooth scroll to top of page
        $("html, body").animate({scrollTop: 0}, 600);
    });

    // Add accessibility labels to lightbox images
    $("[data-lightbox]").each(function(){

        // Get title from data-title attribute
        var title = $(this).attr("data-title");
        if (title) {

            // Set aria-label for screen readers
            $(this).attr("aria-label", title);
        }
    });

    // Animate gallery items when page loads
    $('.gallery-item').each(function(index) {
        // Start invisible and moved down
        $(this).css({
            'opacity': '0',                   
            'transform': 'translateY(30px)'  
        });
        
        // Stagger the animations - each item starts 100ms after the previous
        setTimeout(() => {
            $(this).css({
                'opacity': '1',                
                'transform': 'translateY(0)',     
                'transition': 'all 0.6s ease'    
            });
        }, index * 100); // Multiply index by 100ms for stagger effect
    });

    // Log success message
    console.log('Portfolio page initialized with ALL plugins: Slick carousel, Lightbox2, Particles.js, AOS, CountUp.js, and jQuery Validate!');
});