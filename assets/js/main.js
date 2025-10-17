(function ($) {
    "use strict";


    jQuery(document).ready(function ($) {




        //------------ Offcanvas menu -------------

        $('.open__menu').on('click', function () {
            $('.mobile__menu, .overlay').addClass('active');
        })
        $('.close__menu, .overlay').on('click', function () {
            $('.mobile__menu, .overlay').removeClass('active');
        })




        // three-card-slider
        $('.three-card-slider').owlCarousel({
            loop: true,
            nav: true,
            navText: ['<i class="fa-solid fa-left-long"></i>', '<i class="fa-solid fa-right-long"></i>'],
            dots: false,
            autoplay: false,
            smartSpeed: 1000,
            autoplayTimeout: 3500,
            items: 3,
            margin: 11,
            slideToScroll: 1,
            center: false,
            autoplayHoverPause: true,

            responsive: {
                0: {
                    stagePadding: 0,
                },
                320: {
                    items: 1,
                },
                450: {
                    items: 1,
                },
                575: {
                    items: 2,
                    stagePadding: 0,
                },
                768: {
                    items: 2,
                },
                992: {
                    items: 3,
                    stagePadding: 0,
                },
            }

        });



        // testimonial-wrapper
        $('.testimonial-wrapper').owlCarousel({
            loop: true,
            nav: true,
            navText: ['<i class="fa-solid fa-left-long"></i>', '<i class="fa-solid fa-right-long"></i>'],
            dots: false,
            autoplay: false,
            smartSpeed: 1000,
            autoplayTimeout: 3500,
            items: 4,
            margin: 0,
            slideToScroll: 1,
            center: false,
            autoplayHoverPause: true,

            responsive: {
                0: {
                    stagePadding: 0,
                },
                320: {
                    items: 1,
                },
                450: {
                    items: 1,
                },
                575: {
                    items: 2,
                    stagePadding: 0,
                },
                768: {
                    items: 2,
                },
                992: {
                    items: 3,
                    stagePadding: 0,
                },
                1200: {
                    items: 3,
                    stagePadding: 0,
                },
                1400: {
                    items: 4,
                    stagePadding: 0,
                },
            }

        });





    }); //---document-ready-----






    /*magnificPopup active*/
    $('.play__button').magnificPopup({
        type: 'iframe'

    });


    // Nice select
    $('select').niceSelect();


  // page Animation
  AOS.init({
    mirror: true,
    duration: 1500,
    initClassName: 'aos-init',
    once: true,
  });

}(jQuery));