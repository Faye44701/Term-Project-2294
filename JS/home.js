// Student: Farnaz Gholami, Student #: A01416717, Term Project 

document.addEventListener('DOMContentLoaded', function() {
    // Find the hamburger menu button
    const menuToggle = document.querySelector('.js-menu-toggle');
    // Find the navigation menu
    const menu = document.querySelector('.js-menu');
    
    // If both elements exist, set up click handler
    if (menuToggle && menu) {
        menuToggle.addEventListener('click', function() {
           
            // Add or remove the 'active' class for hamburger animation
            menuToggle.classList.toggle('active');
            // Check if menu is currently open (data-open="1" means open)
            const isOpen = menu.getAttribute('data-open') === '1';
            // Toggle between open (1) and closed (0)
            menu.setAttribute('data-open', isOpen ? '0' : '1');
        });
    }
    
    // Find all navigation links
    const navLinks = document.querySelectorAll('.site-header__menu a');
    navLinks.forEach(function(link) {
        link.addEventListener('click', function() {
            // Only close menu on mobile (screen width less than 768px)
            if (window.innerWidth < 768) {
                // Remove active class from hamburger
                menuToggle.classList.remove('active');
                // Close the menu
                menu.setAttribute('data-open', '0');
            }
        });
    });

    // Check if particles library is loaded
    if (typeof particlesJS !== "undefined") {
        // Setup animated background particles
        particlesJS("particles-js", {
            particles: {
                // More particles than contact page for more dynamic effect
                number: { value: 80, density: { enable: true, value_area: 800 } },
                // Using your purple color for particles
                color: { value: "#f472b6" },
                shape: { type: "circle" },
                opacity: { value: 0.5 },
                size: { value: 3, random: true },
                line_linked: { enable: true, distance: 150, color: "#f472b6", opacity: 0.4, width: 1 },
                move: { enable: true, speed: 6, out_mode: "out" }
            },
            interactivity: {
                // Set up mouse interactions
                detect_on: "canvas",
                events: {
                    // Push particles away when mouse hovers
                    onhover: { enable: true, mode: "repulse" },
                    // Add more particles when clicked
                    onclick: { enable: true, mode: "push" },
                    // Adjust when window size changes
                    resize: true
                }
            },
            // Make it work on high-resolution screens
            retina_detect: true
        });
    }

    // Check if CountUp library is loaded
    if (typeof CountUp !== "undefined") {
        // Find all elements with class "counter"
        const counters = document.querySelectorAll(".counter");
        // Track if we already started the animations
        let started = false;

        // Function to start all counter animations
        function startCounters() {
            // Don't start again if already started
            if (started) return;
            started = true;
            
            // Go through each counter element
            counters.forEach(function(counter){
                // Get the target number from data-target attribute
                var target = parseInt(counter.getAttribute("data-target"), 10);
                // Create new CountUp animation (takes 2 seconds, no comma separators)
                var instance = new CountUp.CountUp(counter, target, { duration: 2, separator: '' });
                // Start the animation if no errors occurred
                if (!instance.error) instance.start();
            });
        }

        // Find the call-to-action section to watch for scroll
        const cta = document.querySelector(".call-to-action");
        if (cta) {
            // Create an observer to watch when call-to-action section comes into view
            const observer = new IntersectionObserver(function(entries){
                entries.forEach(function(entry){
                    // If call-to-action section is visible on screen, start counters
                    if (entry.isIntersecting) startCounters();
                });
            }, { threshold: 0.2 }); // Start when 20% of section is visible
        
            observer.observe(cta);
        }
    }

    // Check if AOS library is loaded
    if (typeof AOS !== "undefined") {
        // Initialize AOS scroll animations
        AOS.init({
            // Animation duration (1 second)
            duration: 1000,
            // Only animate once when scrolling down
            once: true,
            // Different offset for different screen sizes
            offset: window.innerWidth >= 1200 ? 200 : (window.innerWidth >= 768 ? 150 : 100),
            // Disable animations on mobile for performance
            disable: function(){ return window.innerWidth < 768; }
        });
        
        // Refresh animations when window is resized
        window.addEventListener("resize", function(){ 
            AOS.refresh(); 
        });
    }


    // Initialize the hero image carousel
    initHeroCarousel();
    
 
    // Initialize the skills thumbnail gallery
    initSkillsGallery();
    
 
    // Initialize the quote generator button
    initQuoteGenerator();
    
    // Smooth Scrolling - Enhanced
    // Set up smooth scrolling for navigation links
    initSmoothScrolling();
    
    // Navigation scroll effect
    // Change navigation appearance when scrolling
    initScrollEffect();
    
    // Log success message
    console.log('Home page initialized with ALL plugins successfully!');
});

function initHeroCarousel() {
    // Variables to track carousel state
    let current_index = 0;        // Which image is currently showing
    let carousel_interval = null; // Timer for auto-rotation
    let playing = false;          // Is carousel currently playing
    
    // Find all navigation icons
    const nav_icons = document.querySelectorAll(".nav-icon");
    // List of hero image filenames
    const image_names = [
        "hero-1.jpg",
        "hero-2.jpg", 
        "hero-3.jpg"
    ];
    
    // Exit if no carousel found on page
    if (!document.querySelector('#hero-carousel')) return;
    
    // Function to change the main hero image
    function set_main_image(index) {
        // Find the main hero image element
        const mainImage = document.querySelector("#hero-main-image");
        if (mainImage) {
            // Change the image source to new image
            mainImage.src = "images/hero/" + image_names[index];
            // Update current index
            current_index = index;
            // Update navigation buttons to show active state
            set_nav_buttons(index);
        }
    }
    
    // Function to start automatic image rotation
    function start_rotation() {
        // Set up timer to change image every 2.5 seconds
        carousel_interval = window.setInterval(function() {
            set_next_image();
        }, 2500);
        // Mark as playing
        playing = true;
    }
    
    // Function to go to next image in sequence
    function set_next_image() {
        // Calculate next index (loop back to 0 if at end)
        const next_index = (current_index >= image_names.length - 1) ? 0 : current_index + 1;
        // Change to next image
        set_main_image(next_index);
    }
    
    // Function to update navigation button appearance
    function set_nav_buttons(index) {
        // Go through each navigation icon
        nav_icons.forEach(function(icon, loop_index) {
            // Set active or inactive icon based on current image
            icon.src = (loop_index == index) ? "images/nav/active.png" : "images/nav/inactive.png";
        });
    }
    
    // Function to play or pause the carousel
    function toggle_play_pause() {
        // Find the play/pause button
        const play_btn = document.querySelector("#play-pause");
        if (!play_btn) return;
        
        if (playing) {
            // Currently playing - switch to pause
            play_btn.src = "images/nav/play.png";    
            window.clearInterval(carousel_interval);  
            playing = false;                       
        } else {
            // Currently paused - switch to play
            play_btn.src = "images/nav/pause.png";   
            start_rotation();                         
        }
    }
    

    // When mouse hovers over navigation icons, change to that image
    nav_icons.forEach(function(icon, index) {
        icon.addEventListener("mouseover", function() {
            set_main_image(index);
        });
    });
    
    // When play/pause button is clicked
    const play_btn = document.querySelector("#play-pause");
    if (play_btn) {
        play_btn.addEventListener("click", toggle_play_pause);
    }
    
    // Initialize - start the carousel playing
    start_rotation();
}

function initSkillsGallery() {
    // Array of skill image names 
    const image_names = ["1", "2", "3"];
    
    // Exit if no skills gallery found on page
    if (!document.querySelector('#skills-thumbnails')) return;
    
    // Function to change the main skills image
    function set_main_image(image_index) {
        // Find the main skills image element
        const mainImage = document.querySelector('#skills-main-image');
        if (mainImage) {
            // Change to the full-size version of selected image
            mainImage.src = "images/" + image_names[image_index] + "-full.jpg";
        }
    }
    
    // Function to create clickable thumbnail images
    function set_thumbnails() {
        // Find the thumbnail container
        const thumbnailContainer = document.querySelector('#skills-thumbnails');
        if (!thumbnailContainer) return;
        
        // Create thumbnail for each image
        image_names.forEach(function(name, index) {
            // Create new image element
            let new_thumb = document.createElement('img');
            // Set thumbnail image source
            new_thumb.src = "images/" + name + "-thumb.jpg";
            // Add clickable class for styling
            new_thumb.classList.add("clickable");
            // Set alt text for accessibility
            new_thumb.alt = name + " skills";
            
            // When thumbnail is clicked, change main image
            new_thumb.addEventListener('click', function() {
                set_main_image(index);
            });
            
            // Add thumbnail to container
            thumbnailContainer.appendChild(new_thumb);
        });
    }
    
    // Initialize
   
    set_main_image(0);
    // Create all thumbnails
    set_thumbnails();
}

// 
function initQuoteGenerator() {
    // Array of inspirational quotes about design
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
    
    // Find the quote button
    const quoteBtn = document.querySelector('#quote-btn');
    if (!quoteBtn) return;
    
    // When quote button is clicked
    quoteBtn.addEventListener('click', function() {
        // Generate random number between 0 and number of quotes
        const randomIndex = Math.floor(Math.random() * quotes.length);
        // Get the quote at that random position
        const quote = quotes[randomIndex];
        
        // Find the quote display element
        const quoteDisplay = document.querySelector('#quote-text');
        if (quoteDisplay) {
            // Update the displayed quote
            quoteDisplay.textContent = quote;
        }
    });
}

function initSmoothScrolling() {

    const navLinks = document.querySelectorAll('a[href^="#"]');
    
    // Set up click handler for each link
    navLinks.forEach(function(link) {
        link.addEventListener('click', function(e) {
            // Prevent browser's default jump behavior
            e.preventDefault();
            
            // Get the target section ID from the link
            const targetId = this.getAttribute('href');
            // Find the target section on the page
            const targetElement = document.querySelector(targetId);
            
            // If target section exists
            if (targetElement) {
                // Get height of fixed header so we don't scroll behind it
                const headerHeight = document.querySelector('.site-header').offsetHeight;
                // Calculate final scroll position 
                const targetPosition = targetElement.offsetTop - headerHeight;
                
                // Smooth scroll to target position
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'  // This makes it smooth instead of instant
                });
            }
        });
    });
}

// Navigation scroll effect
function initScrollEffect() {
    // When user scrolls the page
    window.addEventListener('scroll', function() {
        // Find the navigation bar
        const nav = document.querySelector('.site-header');
        // If scrolled down more than 100 pixels
        if (window.scrollY > 100) {
            // Make navigation more solid/opaque
            nav.style.background = 'rgba(44, 1, 109, 0.98)';
        } else {
            // Make navigation more transparent
            nav.style.background = 'rgba(44, 1, 109, 0.95)';
        }
    });
}

$(function () {
    

    // Create a new button element with up arrow
    const scrollTopButton = $('<button class="scroll-top-btn">↑</button>');
    // Add the button to the page
    $("body").append(scrollTopButton);
    // Hide it initially
    scrollTopButton.hide();

    // Style the button with CSS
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

    // Show/hide button based on scroll position
    $(window).on("scroll", function () {
        // If user has scrolled down more than 500 pixels
        if ($(this).scrollTop() > 500) {
            scrollTopButton.fadeIn();  
        } else {
            scrollTopButton.fadeOut(); 
        }
    });

    // Scroll to top when clicked
    scrollTopButton.on("click", function() {
        // Smooth scroll to top of page (takes 0.6 seconds)
        $("html, body").animate({scrollTop: 0}, 600);
    });

    // Skill card hover effect
    // When mouse enters or leaves skill category cards
    $(".skill-category").hover(
        function() {
            // Mouse enters - add hover effects
            $(this).css({
                "box-shadow":"0 15px 35px rgba(244, 114, 182, 0.3)", 
                "transform":"translateY(-10px) scale(1.02)"         
            });
        },
        function() {
            // Mouse leaves - remove hover effects
            $(this).css({
                "box-shadow":"none",                             
                "transform":"translateY(0) scale(1)"                 
            });
        }
    );

    // When hero avatar image is clicked
    $(".hero-avatar").on("click", function() {
        // Stop the floating animation temporarily
        $(this).css({
            "animation":"none",                         
            "transform":"scale(1.1) rotate(5deg)",         
            "transition":"transform 0.3s ease"             
        });
        
        // After 0.3 seconds, return to normal
        setTimeout(function() {
            $(".hero-avatar").css({
                "transform":"scale(1) rotate(0deg)",        
                "animation":"float 3s ease-in-out infinite"  
            });
        }, 300);
    });
    
    // Log success message
    console.log('jQuery enhancements loaded successfully!');
});