/* ==========================================
   AURUM COFFEE
========================================== */

// Navbar blur

const header = document.querySelector(".header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 80) {
        header.classList.add("scrolled");
    } else {
        header.classList.remove("scrolled");
    }

});

// ==========================================
// Back To Top
// ==========================================

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {

    if (window.scrollY > 500) {

        topBtn.classList.add("show");

    } else {

        topBtn.classList.remove("show");

    }

});

topBtn.addEventListener("click", () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});

// ==========================================
// Reveal Animation
// ==========================================

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("active");

        }

    });

}, {

    threshold: .15

});

document.querySelectorAll("section").forEach(section => {

    section.classList.add("hidden");

    observer.observe(section);

});

// ==========================================
// Contact Form
// ==========================================

const form = document.querySelector(".contact-form");

form.addEventListener("submit", function(e){

    e.preventDefault();

    alert("Thank you! Your message has been sent.");

    form.reset();

});

// ==========================================
// Coffee Card Hover
// ==========================================

const cards = document.querySelectorAll(".coffee-card");

cards.forEach(card=>{

    card.addEventListener("mousemove",(e)=>{

        const rect = card.getBoundingClientRect();

        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const rotateY = ((x / rect.width)-0.5)*10;
        const rotateX = ((y / rect.height)-0.5)*-10;

        card.style.transform = `
        perspective(1000px)
        rotateX(${rotateX}deg)
        rotateY(${rotateY}deg)
        translateY(-12px)
        `;

    });

    card.addEventListener("mouseleave",()=>{

        card.style.transform="";

    });

});

/* ==========================
Mobile Menu
========================== */

const menuToggle=document.querySelector(".menu-toggle");

const nav=document.querySelector(".nav");

menuToggle.addEventListener("click",()=>{

    nav.classList.toggle("active");

});

/* ===========================
PRELOADER
=========================== */

window.addEventListener("load",()=>{

const preloader=document.getElementById("preloader");

setTimeout(()=>{

preloader.style.opacity="0";

preloader.style.visibility="hidden";

},1800);

});

/* ===========================================
CUSTOM CURSOR
=========================================== */

const cursor=document.querySelector(".cursor");
const dot=document.querySelector(".cursor-dot");

window.addEventListener("mousemove",(e)=>{

    cursor.style.left=e.clientX+"px";
    cursor.style.top=e.clientY+"px";

    dot.style.left=e.clientX+"px";
    dot.style.top=e.clientY+"px";

});

document.querySelectorAll("a,button").forEach(el=>{

    el.addEventListener("mouseenter",()=>{

        cursor.classList.add("hover");

    });

    el.addEventListener("mouseleave",()=>{

        cursor.classList.remove("hover");

    });

});

/* ==========================================
LIGHTBOX
========================================== */

const galleryImages=document.querySelectorAll(".gallery-grid img");

const lightbox=document.querySelector(".lightbox");

const lightboxImage=document.getElementById("lightbox-image");

galleryImages.forEach(img=>{

img.addEventListener("click",()=>{

lightbox.classList.add("active");

lightboxImage.src=img.src;

});

});

document.querySelector(".close-lightbox").onclick=()=>{

lightbox.classList.remove("active");

}

lightbox.onclick=(e)=>{

if(e.target===lightbox){

lightbox.classList.remove("active");

}

}

/* ===========================================
COUNTERS
=========================================== */

const counters=document.querySelectorAll("[data-target]");

const counterObserver=new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

const el=entry.target;

const target=+el.dataset.target;

let count=0;

const update=()=>{

count+=Math.ceil(target/80);

if(count>=target){

el.innerText=target+"+";

}else{

el.innerText=count;

requestAnimationFrame(update);

}

}

update();

counterObserver.unobserve(el);

}

});

});

counters.forEach(c=>counterObserver.observe(c));

/* ===========================================
PARALLAX CUP
=========================================== */

const cup=document.querySelector(".coffee-cup-img");

document.addEventListener("mousemove",(e)=>{

const x=(window.innerWidth/2-e.clientX)/35;

const y=(window.innerHeight/2-e.clientY)/35;

cup.style.transform=`rotateY(${x}deg) rotateX(${-y}deg)`;

});

/* ===========================================
HERO SCROLL ANIMATION
=========================================== */

const hero = document.querySelector(".hero");
const heroContent = document.querySelector(".hero-content");
const heroImage = document.querySelector(".hero-image");

window.addEventListener("scroll",()=>{

    const scroll = window.scrollY;

    if(scroll < 600){

        const scale = 1 - scroll * 0.00015;

        hero.style.transform = `scale(${scale})`;

        heroContent.style.opacity = 1 - scroll/500;

        heroContent.style.transform =
            `translateY(${scroll*0.25}px)`;

        heroImage.style.transform =
            `translateY(${scroll*0.18}px)`;

    }

});