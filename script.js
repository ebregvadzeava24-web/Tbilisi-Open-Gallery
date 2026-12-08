
// REGISTER GSAP PLUGIN

gsap.registerPlugin(ScrollTrigger);


// HERO ANIMATION

gsap.from(".eyebrow", {
    y: 30,
    opacity: 0,
    duration: 1
});

gsap.from(".hero h1", {
    y: 100,
    opacity: 0,
    duration: 1.5,
    delay: 0.3,
    ease: "power4.out"
});

gsap.from(".hero-subtitle", {
    y: 30,
    opacity: 0,
    duration: 1,
    delay: 0.8
});

gsap.from(".scroll-text", {
    opacity: 0,
    duration: 1,
    delay: 1.5
});


// SLIDESHOW ANIMATION

const slides = gsap.utils.toArray(".slide");

const slideshowTimeline = gsap.timeline({
    scrollTrigger: {
        trigger: ".slideshow",
        start: "top top",
        end: "+=2500",
        pin: true,
        scrub: 1
    }
});

slides.forEach((slide, index) => {

    if (index === 0) return;

    slideshowTimeline
        .to(slides[index - 1], {
            autoAlpha: 0,
            duration: 1
        })
        .fromTo(slide, {
            autoAlpha: 0,
            scale: 1.15
        }, {
            autoAlpha: 1,
            scale: 1,
            duration: 1
        }, "<");
});


// TIMELINE ANIMATION

gsap.utils.toArray(".timeline-item").forEach((item) => {

    gsap.to(item, {
        y: 0,
        opacity: 1,
        duration: 1,
        ease: "power2.out",

        scrollTrigger: {
            trigger: item,
            start: "top 80%",
            toggleActions: "play none none reverse"
        }
    });

});


// TIMELINE LINE ANIMATION

gsap.from(".timeline::before", {
    scaleY: 0,
    transformOrigin: "top"
});


// MAP

const map = L.map("map").setView(
    [41.7151, 44.8271],
    13
);

// MAP TILES

L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: '&copy; OpenStreetMap contributors'
}).addTo(map);


// MAP LOCATIONS

const locations = [

    {
        name: "Fabrika",
        coords: [41.7108, 44.8009],
        description: "An important creative and cultural space in Tbilisi.",
        image: "images/street1.jpeg"
    },

    {
        name: "Dry Bridge",
        coords: [41.7029, 44.8015],
        description: "An urban area known for its flea market and visual character.",
        image: "images/street2.jpeg"
    },

    {
        name: "Marjanishvili",
        coords: [41.7105, 44.7980],
        description: "Explore the streets and visual culture of this neighborhood.",
        image: "images/street3.jpeg"
    }

];


// CREATE INTERACTIVE MARKERS

locations.forEach((place) => {

    const marker = L.marker(place.coords).addTo(map);

    marker.bindPopup(`
        <img src="${place.image}" alt="${place.name}">
        <h3>${place.name}</h3>
        <p>${place.description}</p>
    `);

});


// OUTRO ANIMATION

gsap.from(".outro-content", {
    y: 100,
    opacity: 0,
    duration: 1.5,
    ease: "power3.out",

    scrollTrigger: {
        trigger: ".outro",
        start: "top 70%"
    }
});
