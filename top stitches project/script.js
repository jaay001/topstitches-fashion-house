/*=========================================
    TOP STITCHES FASHION HOUSE
    JAVASCRIPT
=========================================*/
/*=========================================
    HERO SLIDER
=========================================*/
const slides = document.querySelectorAll(".hero-slide");
let currentSlide = 0;
function showSlide(index){
    slides.forEach(slide =>{
        slide.classList.remove("active");
    });
    slides[index].classList.add("active");
}
function nextSlide(){
    currentSlide++;
    if(currentSlide >= slides.length){
        currentSlide = 0;
    }
    showSlide(currentSlide);
}
setInterval(nextSlide,5000);
/*=========================================
MOBILE NAVIGATION
=========================================*/
const hamburger = document.querySelector(".hamburger");
const navLinks = document.querySelector(".nav-links");
hamburger.addEventListener("click",()=>{
    hamburger.classList.toggle("active");
navLinks.classList.toggle("active");
});
const links = document.querySelectorAll(".nav-links a");
links.forEach(link=>{
link.addEventListener("click",()=>{
        hamburger.classList.remove("active");
navLinks.classList.remove("active");
    });
});
window.addEventListener("scroll",()=>{
    hamburger.classList.remove("active");
navLinks.classList.remove("active");
});

/*=========================================
    STICKY NAVBAR
=========================================*/

const header = document.querySelector(".header");

window.addEventListener("scroll",()=>{

    if(window.scrollY > 100){

        header.classList.add("sticky");

    }

    else{

        header.classList.remove("sticky");

    }

});

/*=========================================
    SCROLL REVEAL
=========================================*/

const observer = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add("active");

        }

    });

},{
    threshold:0.2
});

const hiddenElements = document.querySelectorAll(".fade-up");

hiddenElements.forEach(element=>{

    observer.observe(element);

});

/*=========================================
TESTIMONIAL SLIDER
=========================================*/
const testimonialCards = document.querySelectorAll(".testimonial-card");
let testimonialIndex = 0;
function showTestimonials(){
    testimonialCards.forEach(card=>{
        card.classList.remove("active");
    });
    testimonialIndex++;
    if(testimonialIndex >= testimonialCards.length){
        testimonialIndex = 0;
    }
    testimonialCards[testimonialIndex].classList.add("active");
}
setInterval(showTestimonials,5000);

/*=========================================
        WHATSAPP BOOKING
=========================================*/
function bookAppointment(){
const name=document.getElementById("name").value;
const phone=document.getElementById("phone").value;
const service=document.getElementById("service").value;
const date=document.getElementById("date").value;
const message=document.getElementById("message").value;
    const text=
`Hello Top Stitches Fashion House.
My name is ${name}.
Phone Number: ${phone}
Service: ${service}
Preferred Date: ${date}
Additional Details:
${message}`;if(!name || !phone || !service){
alert("Please fill in your Name, Phone Number and Service.");
    return;
}

    const whatsappURL=
`https://wa.me/2347089477248?text=${encodeURIComponent(text)}`;
    window.open(whatsappURL,"_blank");
}

/*==========================================
SCROLL PROGRESS BAR
==========================================*/
window.addEventListener("scroll", () => {
    const winScroll = document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (winScroll / height) * 100;
    const progressBar = document.getElementById("progress-bar");
    if(progressBar){
        progressBar.style.width = scrolled + "%";
    }
});

/*=====================================
                BACK TO TOP
=====================================*/
const topBtn= document.getElementById("topBtn");
window.addEventListener("scroll",()=>{
    if(window.scrollY > 400 ){
        topBtn.style.display = "block";
    } else{
        topBtn.style.display = "none";
    }
})

topBtn.onclick=()=>{
    window.scrollTo({
        top:0,
        behavior:"smooth"
    })
}

/*===============================
                COUNTER
================================*/
const counters = document.querySelectorAll(".counter");
counters.forEach(counter=>{
    const target = +counter.getAttribute("data-target");
    const count = + counter.innerText;
    const increment = target/100;
    if(count<target){
        counter.innerText = Math.ceil(count + increment);
        setTimeout(updatecounter, 20);
    }else{
        counter.innerText = target+"+";
    };
    updateCounter();
})

/*=============================
            PRELOADER
==============================*/
window.onload = function (){
    setTimeout(function(){
        const loader = document.getElementById("preloader");
    if (loader){
        loader.style.display = "none";
    }
    },500)
};

function updateCounter(counter){
    const target = +counter.getAttribute("data-target");
    const count = +counter.innerText;
    const increment = target / 100;
    if(count < target){
        counter.innerText = Math.ceil(count + increment);
        setTimeout(() => updateCounter(counter),20);
    }else{
        counter.innerText = target + "+";
    }
}
counters.forEach(counter=>{
    updateCounter(counter);
});

/*=========================================
                FAQ
=========================================*/
const faqs = document.querySelectorAll(".faq-item");
faqs.forEach(item => {
    const question = item.querySelector(".faq-question");
    question.addEventListener("click", () => {
        item.classList.toggle("active");
        const answer = item.querySelector(".faq-answer");
        if(item.classList.contains("active")){
            answer.style.maxHeight = answer.scrollHeight + "px";
            question.querySelector("span").textContent = "−";
        }else{
            answer.style.maxHeight = null;
            question.querySelector("span").textContent = "+";
        }
    });
});


/*=========================================
        GALLERY FILTER
=========================================*/
const filterButtons = document.querySelectorAll(".filter-btn");
const galleryItems = document.querySelectorAll(".gallery-box");
filterButtons.forEach(button => {
    button.addEventListener("click", () => {
        filterButtons.forEach(btn => btn.classList.remove("active"));
        button.classList.add("active");
        const filter = button.getAttribute("data-filter");
        galleryItems.forEach(item => {
            if(filter === "all" || item.classList.contains(filter)){
                item.style.display = "block";
            }else{
                item.style.display = "none";
            }
        });
    });
});

/*=========================================
            LIGHTBOX
=========================================*/
const lightbox = document.querySelector(".lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const closeLightbox = document.querySelector(".close-lightbox");
galleryItems.forEach(item=>{
    item.addEventListener("click",()=>{
        const img = item.querySelector("img");
        lightbox.style.display="flex";
        lightboxImg.src=img.src;
    });
});
closeLightbox.addEventListener("click",()=>{
    lightbox.style.display="none";
});
lightbox.addEventListener("click",(e)=>{
    if(e.target===lightbox){
        lightbox.style.display="none";
    }
});