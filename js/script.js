// TYPING EFFECT

var typed = new Typed('#element', {

    strings: [
        'Java Developer',
        'Spring Boot Developer',
        'Backend Engineer',
        'Full Stack Developer'
    ],

    typeSpeed: 80,
    backSpeed: 50,
    loop: true

});


// AOS

AOS.init({
    duration: 1200,
});


// PARTICLES

particlesJS("particles-js", {

    "particles": {
        "number": {
            "value": 80
        },

        "size": {
            "value": 3
        },

        "move": {
            "speed": 2
        },

        "line_linked": {
            "enable": true
        }
    }
});

// BACK TO TOP BUTTON

let topBtn = document.getElementById("topBtn");

window.onscroll = function () {

    if (document.documentElement.scrollTop > 300) {

        topBtn.style.display = "block";

    } else {

        topBtn.style.display = "none";

    }

};

topBtn.onclick = function () {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

};
// ================= PAGE LOADER =================

window.addEventListener("load", () => {

    setTimeout(() => {

        document.getElementById("loader").style.display = "none";

    }, 1500);

});



// ================= SCROLL PROGRESS =================

window.addEventListener("scroll", () => {

    let scrollTop = document.documentElement.scrollTop;

    let scrollHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

    let progress =
        (scrollTop / scrollHeight) * 100;

    document.getElementById("progress-bar")
        .style.width = progress + "%";

});

// ================= THEME TOGGLE =================

const themeToggle =
    document.querySelector(".theme-toggle");

themeToggle.addEventListener("click", () => {

    document.body.classList.toggle("light-theme");

    if (document.body.classList.contains("light-theme")) {

        themeToggle.innerHTML =
            '<i class="fa-solid fa-sun"></i>';

    } else {

        themeToggle.innerHTML =
            '<i class="fa-solid fa-moon"></i>';

    }

});

// ================= GSAP ANIMATION =================

gsap.from(".main-name", {

    y: -100,
    opacity: 0,
    duration: 1.2

});

gsap.from(".hero-description", {

    x: -100,
    opacity: 0,
    duration: 1.5

});

gsap.from(".hero-buttons", {

    y: 100,
    opacity: 0,
    duration: 1.5

});
// ================= ACTIVE NAVBAR =================

const sections =
    document.querySelectorAll("section");

const navLinks =
    document.querySelectorAll(".nav-link");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop =
            section.offsetTop - 200;

        const sectionHeight =
            section.offsetHeight;

        if (window.scrollY >= sectionTop) {

            current =
                section.getAttribute("id");

        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (
            link.getAttribute("href")
                .includes(current)
        ) {

            link.classList.add("active");

        }

    });

});

// ================= PROJECT FILTER =================

const filterButtons =
    document.querySelectorAll(".filter-btn");

const projectItems =
    document.querySelectorAll(".project-item");

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        // ACTIVE BUTTON

        filterButtons.forEach(btn =>
            btn.classList.remove("active")
        );

        button.classList.add("active");

        // FILTER VALUE

        const filterValue =
            button.getAttribute("data-filter");

        // SHOW PROJECTS

        projectItems.forEach(item => {

            if (
                filterValue === "all" ||
                item.classList.contains(filterValue)
            ) {

                item.classList.remove("hide");

            } else {

                item.classList.add("hide");

            }

        });

    });

});

// ================= GOOGLE SHEET =================

const scriptURL =
    "https://script.google.com/macros/s/AKfycbwzgDi_mqx6tewzUtHA6Y-apZUwI70tNEIADvD0GW5PFy6nXi8KH62DpHsc3ITZc9_W/exec"
const form =
    document.forms['google-sheet'];

form.addEventListener('submit', e => {

    e.preventDefault();

    fetch(scriptURL, {

        method: 'POST',

        body: new FormData(form)

    })

        .then(response => {

            alert(
                "Message Sent Successfully 😄"
            );

            form.reset();

        })

        .catch(error => {

            console.error(
                'Error!',
                error.message
            );

        });

});
"https://script.google.com/macros/s/AKfycbyCE7gEwHql-GcTuLG6NacORhN3P2y5LZrofTY3IEYhFBvJCXWQLmW3gs0PhjDPs3Kd/exec"