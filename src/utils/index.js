export const initDashboardPlugins = () => {
    const $ = window.$;
    if (!$) return () => {};

    if ($.fn && $.fn.owlCarousel) {
        $('.carousel-testimony').owlCarousel({
            center: true,
            loop: false,
            items: 1,
            margin: 30,
            stagePadding: 0,
            nav: false,
            navText: ['<span class="fa fa-chevron-left">', '<span class="fa fa-chevron-right">'],
            responsive: {
                0: { items: 1 },
                600: { items: 2 },
                1000: { items: 3 }
            }
        });
    }

    // Initialize Waypoints / Animations
    if ($.fn && $.fn.waypoint) {
        $('.ftco-animate').waypoint(function (direction) {
            if (direction === 'down' && !$(this.element).hasClass('ftco-animated')) {
                $(this.element).addClass('item-animate');
                setTimeout(function () {
                    $('body .ftco-animate.item-animate').each(function (k) {
                        var el = $(this);
                        setTimeout(function () {
                            var effect = el.data('animate-effect');
                            if (effect === 'fadeIn') {
                                el.addClass('fadeIn ftco-animated');
                            } else if (effect === 'fadeInLeft') {
                                el.addClass('fadeInLeft ftco-animated');
                            } else if (effect === 'fadeInRight') {
                                el.addClass('fadeInRight ftco-animated');
                            } else {
                                el.addClass('fadeInUp ftco-animated');
                            }
                            el.removeClass('item-animate');
                        }, k * 50, 'easeInOutExpo');
                    });
                }, 100);
            }
        }, { offset: '95%' });
    }

    // Fallback to ensure all animated items display
    const timer = setTimeout(() => {
        $('.ftco-animate:not(.ftco-animated)').addClass('fadeInUp ftco-animated');
    }, 200);

    return () => clearTimeout(timer);
};
