// BURGER MENU

const burger = document.querySelector(".burger");
const nav = document.querySelector("nav");

burger.addEventListener("click", () => {
    nav.classList.toggle("active");
});


// ANIMATION ON SCROLL

const reveals = document.querySelectorAll(".reveal");

function revealSections(){

    reveals.forEach(section => {

        const windowHeight = window.innerHeight;

        const sectionTop = section.getBoundingClientRect().top;

        const revealPoint = 100;

        if(sectionTop < windowHeight - revealPoint){
            section.classList.add("active");
        }

    });

}

window.addEventListener("scroll", revealSections);

revealSections();


// HEADER EFFECT ON SCROLL

const header = document.querySelector("header");

window.addEventListener("scroll", () => {

    if(window.scrollY > 50){

        header.style.background = "rgba(15,15,20,0.9)";
        header.style.borderBottom = "1px solid rgba(255,255,255,0.12)";

    }else{

        header.style.background = "rgba(15,15,20,0.6)";
        header.style.borderBottom = "1px solid rgba(255,255,255,0.08)";
    }

});