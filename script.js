
window.addEventListener("scroll", function () {
    const navbar = document.querySelector(".navbar");

    if (window.scrollY > 100) {  // after hero section starts scrolling
        navbar.classList.add("scrolled");
    } else {
        navbar.classList.remove("scrolled");
    }
});

let box1 = document.getElementById("box1");
let box2 = document.getElementById("box2");
let box3 = document.getElementById("box3");
let box4 = document.getElementById("box4");

let item1 = document.getElementById("item1");
let item2 = document.getElementById("item2");
let item3 = document.getElementById("item3");
let item4 = document.getElementById("item4");

let h1 = document.getElementById("fir1");
let h2 = document.getElementById("fir2");
let h3 = document.getElementById("fir3");
let h4 = document.getElementById("fir4");

box1.addEventListener("click", () =>{
    h1.style.color = "#ef5335";
    item1.style.display = "flex";
    item2.style.display = "none";
    item3.style.display = "none";
    item4.style.display = "none";
})
box2.addEventListener("click", () =>{
     h2.style.color = "#ef5335";
    item1.style.display = "none";
    item2.style.display = "flex";
    item3.style.display = "none";
    item4.style.display = "none";
})
box3.addEventListener("click", () =>{
     h3.style.color = "#ef5335";
    item1.style.display = "none";
    item2.style.display = "none";
    item3.style.display = "flex";
    item4.style.display = "none";
})
box4.addEventListener("click", () =>{
     h4.style.color = "#ef5335";
    item1.style.display = "none";
    item2.style.display = "none";
    item3.style.display = "none";
    item4.style.display = "flex";
})
