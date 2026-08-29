/* =====================================================
   HOTEL PRESIDENCY
   PREMIUM INTERACTIONS
===================================================== */


document.addEventListener("DOMContentLoaded", () => {


    /* =================================================
       MOBILE MENU
    ================================================= */

    const menuButton =
        document.querySelector(".mobile-menu-btn");

    const mobileMenu =
        document.querySelector(".mobile-menu");

    const mobileLinks =
        document.querySelectorAll(".mobile-menu a");


    if (menuButton && mobileMenu) {

        menuButton.addEventListener("click", () => {

            mobileMenu.classList.toggle("open");

        });


        mobileLinks.forEach(link => {

            link.addEventListener("click", () => {

                mobileMenu.classList.remove("open");

            });

        });

    }



    /* =================================================
       SCROLL REVEAL
       
       IMPORTANT:
       Animation RESET hoti hai jab element
       viewport se bahar chala jata hai.

       Isliye animation sirf ek baar nahi,
       baar-baar chalegi.
    ================================================= */

    const revealElements =
        document.querySelectorAll(".reveal");


    const revealObserver =
        new IntersectionObserver(

            entries => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add(
                            "is-visible"
                        );

                    } else {

                        entry.target.classList.remove(
                            "is-visible"
                        );

                    }

                });

            },

            {
                threshold: 0.12,

                rootMargin:
                    "0px 0px -60px 0px"

            }

        );


    revealElements.forEach(element => {

        revealObserver.observe(element);

    });



    /* =================================================
       STAGGER ANIMATION
    ================================================= */

    const groups = [
        ".rooms-grid .reveal",
        ".amenities-grid .reveal",
        ".review-grid .reveal",
        ".gallery-grid .reveal"
    ];


    groups.forEach(selector => {

        const items =
            document.querySelectorAll(selector);


        items.forEach((item, index) => {

            item.style.transitionDelay =
                `${index * 0.09}s`;

        });

    });



    /* =================================================
       PREMIUM CURSOR
    ================================================= */

    const cursorDot =
        document.querySelector(".cursor-dot");

    const cursorRing =
        document.querySelector(".cursor-ring");


    if (
        cursorDot &&
        cursorRing &&
        window.matchMedia("(pointer:fine)").matches
    ) {

        let mouseX = 0;
        let mouseY = 0;

        let ringX = 0;
        let ringY = 0;


        document.addEventListener(
            "mousemove",
            event => {

                mouseX = event.clientX;
                mouseY = event.clientY;

                cursorDot.style.left =
                    `${mouseX}px`;

                cursorDot.style.top =
                    `${mouseY}px`;

            }
        );


        function animateCursor() {

            ringX +=
                (mouseX - ringX) * 0.15;

            ringY +=
                (mouseY - ringY) * 0.15;


            cursorRing.style.left =
                `${ringX}px`;

            cursorRing.style.top =
                `${ringY}px`;


            requestAnimationFrame(
                animateCursor
            );

        }


        animateCursor();


        const interactive =
            document.querySelectorAll(
                "a, button, .room-card, .gallery-item"
            );


        interactive.forEach(element => {

            element.addEventListener(
                "mouseenter",
                () => {

                    cursorRing.style.width =
                        "50px";

                    cursorRing.style.height =
                        "50px";

                }
            );


            element.addEventListener(
                "mouseleave",
                () => {

                    cursorRing.style.width =
                        "30px";

                    cursorRing.style.height =
                        "30px";

                }
            );

        });

    }



    /* =================================================
       IMAGE SHINE
       
       Desktop hover + mobile/scroll appearance
    ================================================= */

    const shineImages =
        document.querySelectorAll(".image-shine");


    const shineObserver =
        new IntersectionObserver(

            entries => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add(
                            "shine-active"
                        );

                    } else {

                        entry.target.classList.remove(
                            "shine-active"
                        );

                    }

                });

            },

            {
                threshold: 0.45

            }

        );


    shineImages.forEach(image => {

        shineObserver.observe(image);


        image.addEventListener(
            "mouseenter",
            () => {

                image.classList.remove(
                    "shine-active"
                );


                void image.offsetWidth;


                image.classList.add(
                    "shine-active"
                );

            }
        );

    });



    /* =================================================
       SMOOTH ANCHOR
    ================================================= */

    document
        .querySelectorAll('a[href^="#"]')
        .forEach(anchor => {

            anchor.addEventListener(
                "click",
                event => {

                    const targetId =
                        anchor.getAttribute("href");


                    if (
                        targetId === "#" ||
                        !targetId
                    ) {

                        return;

                    }


                    const target =
                        document.querySelector(
                            targetId
                        );


                    if (!target) {

                        return;

                    }


                    event.preventDefault();


                    target.scrollIntoView({

                        behavior: "smooth",

                        block: "start"

                    });

                }
            );

        });



    /* =================================================
       HEADER SCROLL EFFECT
    ================================================= */

    const header =
        document.querySelector(".site-header");


    if (header) {

        let lastScroll = 0;


        window.addEventListener(
            "scroll",
            () => {

                const currentScroll =
                    window.scrollY;


                if (currentScroll > 50) {

                    header.classList.add(
                        "scrolled"
                    );

                } else {

                    header.classList.remove(
                        "scrolled"
                    );

                }


                lastScroll =
                    currentScroll;

            },
            {
                passive: true
            }
        );

    }



    /* =================================================
       ROOM CARD TILT
       
       Desktop only
    ================================================= */

    const roomCards =
        document.querySelectorAll(".room-card");


    if (
        window.matchMedia("(pointer:fine)").matches
    ) {

        roomCards.forEach(card => {

            card.addEventListener(
                "mousemove",
                event => {

                    const rect =
                        card.getBoundingClientRect();


                    const x =
                        event.clientX -
                        rect.left;


                    const y =
                        event.clientY -
                        rect.top;


                    const centerX =
                        rect.width / 2;


                    const centerY =
                        rect.height / 2;


                    const rotateX =
                        (y - centerY) /
                        centerY *
                        -1.5;


                    const rotateY =
                        (x - centerX) /
                        centerX *
                        1.5;


                    card.style.transform =
                        `translateY(-8px)
                         perspective(900px)
                         rotateX(${rotateX}deg)
                         rotateY(${rotateY}deg)`;

                }
            );


            card.addEventListener(
                "mouseleave",
                () => {

                    card.style.transform =
                        "";

                }
            );

        });

    }



    /* =================================================
       PARALLAX HERO
    ================================================= */

    const heroImage =
        document.querySelector(".hero-image");


    if (heroImage) {

        window.addEventListener(
            "scroll",
            () => {

                const scroll =
                    window.scrollY;


                if (
                    scroll < window.innerHeight
                ) {

                    heroImage.style.transform =
                        `scale(1.04)
                         translateY(${scroll * 0.10}px)`;

                }

            },
            {
                passive: true
            }
        );

    }



    /* =================================================
       CURRENT YEAR
    ================================================= */

    const footerYear =
        document.querySelector(
            ".footer-bottom span"
        );


    if (footerYear) {

        footerYear.textContent =
            `© ${new Date().getFullYear()} Hotel Presidency`;

    }

});