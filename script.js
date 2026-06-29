
const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {

        navbar.classList.add("scrolled");

    } else {

        navbar.classList.remove("scrolled");

    }

});

const sections =
document.querySelectorAll("section");

const navLinks =
document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop =
        section.offsetTop - 200;

        const sectionHeight =
        section.clientHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY <
            sectionTop + sectionHeight
        ) {

            current =
            section.getAttribute("id");

        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (
            link.getAttribute("href") ===
            "#" + current
        ) {

            link.classList.add("active");

        }

    });

});

const counters =
document.querySelectorAll(".counter");

const counterObserver =
new IntersectionObserver(entries => {

entries.forEach(entry => {

if(entry.isIntersecting){

const counter =
entry.target;

const target =
+counter.dataset.target;

let count = 0;

const updateCounter = () => {

const increment =
target / 100;

if(count < target){

count += increment;

counter.innerText =
Math.ceil(count);

setTimeout(
updateCounter,
20
);

}else{

counter.innerText =
target + "+";

}

};

updateCounter();

counterObserver.unobserve(counter);

}

});

},{
threshold:0.5
});

counters.forEach(counter => {

counterObserver.observe(counter);

});

// ===========================
// SCROLL REVEAL ANIMATION
// ===========================

const revealElements =
document.querySelectorAll(
".service-card, .portfolio-card, .stat-box, .testimonial-card, .about-content, .about-image"
);

const revealObserver =
new IntersectionObserver(entries => {

entries.forEach(entry => {

if(entry.isIntersecting){

entry.target.style.opacity = "1";

entry.target.style.transform =
"translateY(0)";

}

});

},{
threshold:0.15
});

revealElements.forEach(el => {

el.style.opacity = "0";

el.style.transform =
"translateY(60px)";

el.style.transition =
"all .8s ease";

revealObserver.observe(el);

});

// ===========================
// BACK TO TOP BUTTON
// ===========================

const topBtn =
document.getElementById("topBtn");

window.addEventListener("scroll", () => {

if(window.scrollY > 500){

topBtn.style.display = "flex";

}else{

topBtn.style.display = "none";

}

});

topBtn.addEventListener("click", () => {

window.scrollTo({

top:0,
behavior:"smooth"

});

});

// ===========================
// CONTACT FORM
// ===========================

const form =
document.querySelector(".contact-form");

if(form){

form.addEventListener(
"submit",
(e)=>{

e.preventDefault();

alert(
"✅ Thank you! Your message has been sent successfully."
);

form.reset();

});

}

// ===========================
// MOBILE MENU TOGGLE
// ===========================

const menuBtn =
document.querySelector(".menu-btn");

const navMenu =
document.querySelector(".nav-links");

if(menuBtn){

menuBtn.addEventListener(
"click",
()=>{

if(
navMenu.style.display === "flex"
){

navMenu.style.display = "none";

}else{

navMenu.style.display = "flex";

navMenu.style.flexDirection =
"column";

navMenu.style.position =
"absolute";

navMenu.style.top = "80px";

navMenu.style.right = "8%";

navMenu.style.background =
"#14141c";

navMenu.style.padding =
"20px";

navMenu.style.borderRadius =
"15px";

navMenu.style.gap =
"20px";

}

});

}

// ===========================
// HERO FADE-IN
// ===========================

window.addEventListener("load", () => {

const heroContent =
document.querySelector(".hero-content");

const heroImage =
document.querySelector(".hero-image");

heroContent.style.opacity = "0";
heroImage.style.opacity = "0";

heroContent.style.transform =
"translateX(-50px)";

heroImage.style.transform =
"translateX(50px)";

setTimeout(() => {

heroContent.style.transition =
"all 1s ease";

heroImage.style.transition =
"all 1s ease";

heroContent.style.opacity = "1";
heroImage.style.opacity = "1";

heroContent.style.transform =
"translateX(0)";

heroImage.style.transform =
"translateX(0)";

},300);

});

// ===========================
// PORTFOLIO HOVER EFFECT
// ===========================

const portfolioCards =
document.querySelectorAll(
".portfolio-card"
);

portfolioCards.forEach(card => {

card.addEventListener(
"mouseenter",
()=>{

card.style.transform =
"translateY(-10px)";

});

card.addEventListener(
"mouseleave",
()=>{

card.style.transform =
"translateY(0)";

});

});

// ===========================
// SMOOTH PAGE LOADED
// ===========================

document.body.style.opacity = "0";

window.addEventListener(
"load",
()=>{

document.body.style.transition =
"opacity .8s ease";

document.body.style.opacity =
"1";

});