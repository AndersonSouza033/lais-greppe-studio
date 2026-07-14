const header = document.querySelector(".header");

window.addEventListener("scroll", ()=>{

    if(window.scrollY > 40){

        header.classList.add("scrolled");

    }else{

        header.classList.remove("scrolled");

    }

});

/* Menu Mobile */
const menuMobile = document.querySelector(".menu-mobile");
const navbarMobile = document.querySelector(".navbar-mobile");
const closeMobile = document.querySelector(".close-mobile");
const mobileOverlay = document.querySelector(".mobile-overlay");
const mobileLinks = document.querySelectorAll(".navbar-mobile a");

function openMobileMenu(){
    navbarMobile.classList.add("active");
    mobileOverlay.classList.add("active");
}

function closeMobileMenu(){
    navbarMobile.classList.remove("active");
    mobileOverlay.classList.remove("active");
}

if(menuMobile){
    menuMobile.addEventListener("click", openMobileMenu);
}

if(closeMobile){
    closeMobile.addEventListener("click", closeMobileMenu);
}

if(mobileOverlay){
    mobileOverlay.addEventListener("click", closeMobileMenu);
}

mobileLinks.forEach(link => {
    link.addEventListener("click", closeMobileMenu);
});

/* Scrollspy - destaca o link da seção atual */
const sections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll(".navbar a, .navbar-mobile a");

const scrollSpy = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if(entry.isIntersecting){

            const id = entry.target.getAttribute("id");

            navLinks.forEach(link => {

                link.classList.remove("active");

                if(link.getAttribute("href") === `#${id}`){
                    link.classList.add("active");
                }

            });

        }

    });

}, { rootMargin: "-45% 0px -45% 0px", threshold: 0 });

sections.forEach(section => scrollSpy.observe(section));