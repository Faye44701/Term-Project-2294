// Student: Farnaz Gholami, Student #: A01416717, Term Project 

$(document).ready(function() {
    
    // Check if the particles library is available
    if (typeof particlesJS !== "undefined") {
        // Create animated floating particles in the background
        particlesJS("particles-js", {
            particles: {
                // Set how many particles appear on screen
                number: { value: 50, density: { enable: true, value_area: 800 } },
                color: { value: "#f472b6" },
                shape: { type: "circle" },
                opacity: { value: 0.4 },
                size: { value: 2, random: true },
                line_linked: { enable: true, distance: 100, color: "#f472b6", opacity: 0.3, width: 1 },
                move: { enable: true, speed: 3, out_mode: "out" }
            },
            interactivity: {
                // Set up mouse interactions
                detect_on: "canvas",
                events: {
                    // Push particles away when mouse hovers
                    onhover: { enable: true, mode: "repulse" },
                    // Add more particles when clicked
                    onclick: { enable: true, mode: "push" },
                    resize: true
                }
            },
            // Make it work on high-resolution screens
            retina_detect: true
        });
    }

    // Check if the AOS animation library is available
    if (typeof AOS !== "undefined") {
        // Set up scroll animations
        AOS.init({
            // How long animations take (1 second)
            duration: 1000,
            // Only animate once when scrolling
            once: true,
            // How far from screen edge to start animation (different for mobile/tablet/desktop)
            offset: window.innerWidth >= 1200 ? 200 : (window.innerWidth >= 768 ? 150 : 100)
        });
        
        // Refresh animations when window is resized
        window.addEventListener("resize", function(){ 
            AOS.refresh(); 
        });
    }

    // Check if the CountUp number animation library is available
    if (typeof CountUp !== "undefined") {
        // Find all elements that should count up
        const counters = document.querySelectorAll(".counter");
        // Track if we already started counting
        let started = false;

        // Function to start all the number animations
        function startCounters() {
            // Don't start again if already started
            if (started) return;
            started = true;
            
            // Go through each counter element
            counters.forEach(function(counter){
                // Get the target number from HTML attribute
                var target = parseInt(counter.getAttribute("data-target"), 10);
                // Create new counter animation that takes 2 seconds
                var instance = new CountUp.CountUp(counter, target, { duration: 2, separator: '' });
                // Start the animation if no errors
                if (!instance.error) instance.start();
            });
        }

        // Find the contact stats and call-to-action sections
        const contactStats = document.querySelector(".contact-stats");
        const cta = document.querySelector(".call-to-action");
        
        // If either section exists, watch for when user scrolls to it
        if (contactStats || cta) {
            // Create observer to watch when sections come into view
            const observer = new IntersectionObserver(function(entries){
                entries.forEach(function(entry){
                    // If section is visible, start counting
                    if (entry.isIntersecting) startCounters();
                });
            }, { threshold: 0.2 }); // Start when 20% visible
            
            // Watch the contact stats section
            if (contactStats) observer.observe(contactStats);
            // Watch the call-to-action section
            if (cta) observer.observe(cta);
        }
    }

    // Find the hamburger menu button
    const menuToggle = document.querySelector('.js-menu-toggle');
    // Find the navigation menu
    const menu = document.querySelector('.js-menu');
    
    // If both elements exist, set up click handler
    if (menuToggle && menu) {
        menuToggle.addEventListener('click', function() {
            // Toggle the active class for hamburger animation
            menuToggle.classList.toggle('active');
            // Check if menu is currently open
            const isOpen = menu.getAttribute('data-open') === '1';
            // Toggle between open (1) and closed (0)
            menu.setAttribute('data-open', isOpen ? '0' : '1');
        });
    }
    
    // Set up form validation rules for the contact form
    $('#contact-form').validate({
        // Define what makes each field valid
        rules: {
            name: {
                required: true, 
                minlength: 2   
            },
            email: {
                required: true, 
                email: true   
            },
            message: {
                required: true, 
                minlength: 10 
            }
        },
        // Custom error messages for each Validation rule
        messages: {
            name: {
                required: "Please enter your name",
                minlength: "Name must be at least 2 characters long"
            },
            email: {
                required: "Please enter your email address",
                email: "Please enter a valid email address"
            },
            message: {
                required: "Please enter a message",
                minlength: "Message must be at least 10 characters long"
            }
        },
        // Where to show error messages
        errorPlacement: function(error, element) {
            // Get the field name (name, email, message)
            const fieldName = element.attr('name');
            // Find the error container for this field
            const errorContainer = $('#' + fieldName + '-error');
            if (errorContainer.length) {
                // Show the error message in the container
                errorContainer.text(error.text()).show();
            }
        },
        // What to do when field becomes valid
        success: function(label, element) {
            // Get the field name
            const fieldName = $(element).attr('name');
            // Find the error container for this field
            const errorContainer = $('#' + fieldName + '-error');
            if (errorContainer.length) {
                // Hide the error message
                errorContainer.hide();
            }
        },
        // What to do when form is submitted and valid
        submitHandler: function(form) {
            // Find the submit button
            const submitButton = $(form).find('button[type="submit"]');
            // Remember the original button text
            const originalText = submitButton.text();
            
            // Show loading state
            submitButton.text('Sending...').prop('disabled', true);
            
            // Add loading animation styles
            submitButton.css({
                'background': '#10b981', 
                'transform': 'scale(0.95)' 
            });
            
            // Simulate sending message (wait 1.5 seconds)
            setTimeout(function() {
                // Show success message
                showFormStatus('Thank you for your message! I\'ll get back to you within 24 hours.', 'success');
                // Clear the form
                form.reset();
                // Clear any error messages
                clearAllErrors();
                
                // Reset button with animation
                submitButton.text(originalText).prop('disabled', false).css({
                    'background': '#f472b6', 
                    'transform': 'scale(1)'  
                });
                
                // Success animation - make form slightly bigger then back to normal
                $('#contact-form').css('transform', 'scale(1.02)');
                setTimeout(() => {
                    $('#contact-form').css('transform', 'scale(1)');
                }, 200);
                
            }, 1500); // Wait 1.5 seconds
            
            return false; // Prevent actual form submission
        }
    });
    
    // Function to show success or error messages
    function showFormStatus(message, type) {
        // Find the status message element
        const statusElement = $('#form-status');
        if (statusElement.length) {
            // Set the message text and styling
            statusElement.text(message)
                        .removeClass('success error') 
                        .addClass(type)              
                        .show()                     
                        .css({
                            'opacity': '0',           
                            'transform': 'translateY(-10px)' 
                        })
                        .animate({
                            'opacity': '1'          
                        }, 300)
                        .css('transform', 'translateY(0)'); 
            
            // Auto-hide after 5 seconds
            setTimeout(function() {
                statusElement.fadeOut(300);
            }, 5000);
        }
    }
    
    // Function to clear all error messages
    function clearAllErrors() {
        $('.error-message').text('').hide();
    }
    
    // Array of inspiring quotes about design
    const quotes = [
        "Design is not just what it looks like and feels like. Design is how it works. - Steve Jobs",
        "The best design is the simplest one that works. - Albert Einstein",
        "Good design is obvious. Great design is transparent. - Joe Sparano",
        "Design creates culture. Culture shapes values. Values determine the future. - Robert L. Peters",
        "Simplicity is the ultimate sophistication. - Leonardo da Vinci",
        "Design is thinking made visual. - Saul Bass",
        "A user interface is like a joke. If you have to explain it, it's not that good. - Martin LeBlanc",
        "The details are not the details. They make the design. - Charles Eames",
        "Design is where science and art break even. - Robin Mathew",
        "Good design is all about making other designers feel like idiots because that idea wasn't theirs. - Frank Chimero"
    ];
    
    // When quote button is clicked
    $('#quote-btn').on('click', function() {
        // Pick a random number between 0 and the number of quotes
        const randomIndex = Math.floor(Math.random() * quotes.length);
        // Get the quote at that random position
        const quote = quotes[randomIndex];
        
        // Enhanced quote animation - fade out, change text, fade in
        $('#quote-text').fadeOut(200, function() {
            $(this).text(quote).fadeIn(400);
        });
        
        // Button animation - make smaller then back to normal
        $(this).css('transform', 'scale(0.95)');
        setTimeout(() => {
            $(this).css('transform', 'scale(1)');
        }, 150);
    });
    
    // When user clicks in a form field
    $('.form-group input, .form-group textarea').on('focus', function() {
        // Add visual effects to the field group
        $(this).parent().addClass('focused').css({
            'transform': 'translateY(-2px)',  
            'box-shadow': '0 5px 15px rgba(244, 114, 182, 0.2)' 
        });
    }).on('blur', function() {
        // When user clicks out of field, remove effects
        $(this).parent().removeClass('focused').css({
            'transform': 'translateY(0)',   
            'box-shadow': 'none'           
        });
    });
    
  
    // When clicking links that start with #
    $('a[href^="#"]').on('click', function(e) {
        e.preventDefault(); // Don't use browser's default jump behavior
        
        // Get the target section ID
        const targetId = $(this).attr('href');
        // Find the target section
        const targetElement = $(targetId);
        
        // If target section exists
        if (targetElement.length) {
            // Get height of fixed header
            const headerHeight = $('.site-header').outerHeight();
            // Calculate where to scroll (target position minus header height)
            const targetPosition = targetElement.offset().top - headerHeight;
            
            // Smooth scroll to target position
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


    // Create a button to scroll back to top
    const scrollTopButton = $('<button class="scroll-top-btn">↑</button>');
    // Add button to the page
    $("body").append(scrollTopButton);
    // Hide it initially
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
            scrollTopButton.fadeIn();  // Show the button
        } else {
            scrollTopButton.fadeOut(); // Hide the button
        }
    });

    // When scroll to top button is clicked
    scrollTopButton.on("click", function() {
        // Smooth scroll to top of page
        $("html, body").animate({scrollTop: 0}, 600);
    });


    // When hovering over contact information items
    $(".contact-item").hover(
        function() {
            // Mouse enters - add hover effects
            $(this).css({
                "transform": "translateX(10px)",  
                "background": "rgba(244, 114, 182, 0.1)", 
                "border-radius": "8px",         
                "padding": "10px",               
                "transition": "all 0.3s ease"    
            });
        },
        function() {
            // Mouse leaves - remove hover effects
            $(this).css({
                "transform": "translateX(0)",   
                "background": "transparent",    
                "padding": "0"                
            });
        }
    );

    // Quote generator button hover effect
    $('#quote-btn').hover(
        function() {
            // Mouse enters - make button bigger and add glow
            $(this).css({
                'transform': 'scale(1.05)',
                'box-shadow': '0 8px 25px rgba(244, 114, 182, 0.4)'
            });
        },
        function() {
            // Mouse leaves - return to normal size and remove glow
            $(this).css({
                'transform': 'scale(1)',
                'box-shadow': 'none'
            });
        }
    );

    // Form submission loading effect enhancement
    $("#contact-form").on("submit", function() {
        // Add particle burst effect on submit
        if (typeof particlesJS !== "undefined") {
            // Temporarily increase particles on form submit 
            particlesJS("particles-js", {
                particles: {
                    number: { value: 100 },       
                    color: { value: "#10b981" },   
                    shape: { type: "circle" },
                    opacity: { value: 0.8 },       
                    size: { value: 4, random: true }, 
                    move: { enable: true, speed: 8, out_mode: "out" } 
                }
            });
            
            // Reset particles after 2 seconds back to normal
            setTimeout(() => {
                particlesJS("particles-js", {
                    particles: {
                        number: { value: 50 },         
                        color: { value: "#f472b6" },   
                        shape: { type: "circle" },
                        opacity: { value: 0.4 },       
                        size: { value: 2, random: true }, 
                        move: { enable: true, speed: 3, out_mode: "out" } 
                    }
                });
            }, 2000);
        }
    });
    
    // Log message when everything is loaded
    console.log('Contact page initialized with ALL plugins: jQuery Validate, Particles.js, AOS, CountUp.js, Slick, and Lightbox2!');
});