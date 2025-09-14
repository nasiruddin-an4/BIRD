(function () {
    //===== Preloader
    window.onload = function () {
        window.setTimeout(fadeout, 500);
    };

    function fadeout() {
        const preloader = document.querySelector('.preloader');
        if (preloader) {
            preloader.style.opacity = '0';
            preloader.style.display = 'none';
        }
    }

    //===== Sticky Navbar
    window.onscroll = function () {
        const header_navbar = document.querySelector('.navbar-area');
        const sticky = header_navbar.offsetTop;

        if (window.pageYOffset > sticky) {
            header_navbar.classList.add('sticky');
        } else {
            header_navbar.classList.remove('sticky');
        }

        // Show or hide the back-to-top button
        const backToTop = document.querySelector('.scroll-top');
        if (document.body.scrollTop > 50 || document.documentElement.scrollTop > 50) {
            backToTop.style.display = 'flex';
        } else {
            backToTop.style.display = 'none';
        }
    };

    //===== Mobile Menu Icon Toggle
    const toggler = document.querySelector('.navbar-toggler');
    const collapseMenu = document.getElementById('navbarSupportedContent');
    const openIcon = toggler.querySelector('.open-icon');
    const closeIcon = toggler.querySelector('.close-icon');

    // Handle Bootstrap collapse events for icon toggle
    collapseMenu.addEventListener('show.bs.collapse', () => {
        openIcon.style.display = 'none';
        closeIcon.style.display = 'inline-block';
    });

    collapseMenu.addEventListener('hide.bs.collapse', () => {
        openIcon.style.display = 'inline-block';
        closeIcon.style.display = 'none';
    });
})();