$(document).ready(function() {
    const $mobileBtn = $('#mobile-btn');
    const $mobileMenu = $('.mobile-menu');
    const $header = $('header');
    const $sections = $('section');
    const $desktopNavItems = $('#nav .nav-item');
    const $mobileNavItems = $('#mobile-nav .nav-item');

    $mobileBtn.on('click', function() {
        $mobileMenu.toggleClass('active');
        $mobileBtn.find('i').toggleClass('fa-bars fa-x');
    });

    // Fecha o menu mobile ao clicar em um link
    $('#mobile-nav .nav-item a').on('click', function() {
        $mobileMenu.removeClass('active');
        $mobileBtn.find('i').removeClass('fa-x').addClass('fa-bars');
    });

    $(window).on('scroll', function() {
        const scrollPosition = $(window).scrollTop();
        const headerHeight = $header.outerHeight() || 0;

        if (scrollPosition <= 0) {
            $header.css('box-shadow', 'none');
        } else {
            $header.css('box-shadow', '5px 1px 5px rgba(0, 0, 0, 0.1)');
        }

        let activeSectionIndex = 0;

        $sections.each(function(i) {
            const $section = $(this);
            const offset = $section.offset();
            if (!offset) return;

            const sectionTop = offset.top - headerHeight - 40;
            const sectionBottom = sectionTop + $section.outerHeight();

            if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
                activeSectionIndex = i;
                return false;
            }
        });

        // Garante ativar a última seção quando chegar perto do fim da página
        const nearBottom = scrollPosition + $(window).innerHeight() >= $(document).height() - 20;
        if (nearBottom && $sections.length > 0) {
            activeSectionIndex = $sections.length - 1;
        }

        $desktopNavItems.removeClass('active');
        $mobileNavItems.removeClass('active');

        if ($desktopNavItems[activeSectionIndex]) {
            $($desktopNavItems[activeSectionIndex]).addClass('active');
        }
        if ($mobileNavItems[activeSectionIndex]) {
            $($mobileNavItems[activeSectionIndex]).addClass('active');
        }
    });
});