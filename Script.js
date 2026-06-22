     // Initialize Sliders
     $('.item-slider').slick({
        dots: false, infinite: true, arrows : false, speed: 300, slidesToShow: 8, slidesToScroll: 1,
        responsive: [{breakpoint: 1024, settings: {slidesToShow: 3, slidesToScroll: 3}}, {breakpoint: 600, settings: {slidesToShow: 2, slidesToScroll: 2}}]
    
    });
    
            $('.product-slider').slick({
                dots: false, infinite: true, arrows : false, speed: 300, slidesToShow: 4, slidesToScroll: 1,
                responsive: [{breakpoint: 1024, settings: {slidesToShow: 3, slidesToScroll: 3}}, {breakpoint: 600, settings: {slidesToShow: 2, slidesToScroll: 2}}]
            });
    
            $('.product-slider-2').slick({
                dots: false, infinite: true, arrows : false, speed: 300, slidesToShow: 3, slidesToScroll: 1,
                responsive: [{breakpoint: 1024, settings: {slidesToShow: 3, slidesToScroll: 3}}, {breakpoint: 600, settings: {slidesToShow: 2, slidesToScroll: 2}}]
            });
    
            // Smooth Scroll Logic for Navbar Items
            $('.navbar a, .nav-btn a').on('click', function(e) {
        const targetHash = this.hash;
        if (targetHash !== "") {
            e.preventDefault();
            
            const navbarHeight = $('.navbar').outerHeight(); 
            
            $('html, body').animate({
                scrollTop: $(targetHash).offset().top - navbarHeight
            }, 600);
        }
    });
            // Functional Dynamic Cart Logics
            let totalCartPrice = 0;
            let totalCartCount = 0;
    
            $(document).on('click', '.add-to-cart-btn', function(e) {
                e.preventDefault();
                
                // Extract price from the target product card layout structure
                const priceText = $(this).closest('.pr-text').find('.price').text();
                const numericPrice = parseFloat(priceText.replace('$', ''));
    
                // Calculations update
                totalCartCount += 1;
                totalCartPrice += numericPrice;
    
                // DOM UI Rendering
                $('#cart-count').text(totalCartCount);
                $('#cart-total').text('$' + totalCartPrice.toFixed(2));
    
                // Smooth Scroll action targeting the top main layout cart item element 
                $('html, body').animate({
                    scrollTop: $("#header-top").offset().top
                }, 500);
            });

