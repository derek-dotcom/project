gsap.registerPlugin(ScrollTrigger);

document.addEventListener("DOMContentLoaded", () => {

    // 1. Image Sequence Canvas Animation
    const canvas = document.getElementById("hero-canvas");
    const context = canvas.getContext("2d");

    // Number of frames in the sequence
    const frameCount = 180;

    // Create an object to hold the current frame index for GSAP to tween
    const sequence = {
        frame: 0
    };

    // Array to store preloaded images
    const images = [];

    // Function to pad frame numbers (e.g., 1 -> "001")
    const currentFrame = index => (
        `frames/ezgif-frame-${(index + 1).toString().padStart(3, '0')}.jpg`
    );

    // Preload images
    for (let i = 0; i < frameCount; i++) {
        const img = new Image();
        img.src = currentFrame(i);
        images.push(img);
    }

    // Function to render the current frame to the canvas
    function render() {
        // Only render if image is loaded
        if (images[sequence.frame] && images[sequence.frame].complete) {
            // Calculate scale to "cover" the canvas like object-fit: cover
            const img = images[sequence.frame];
            const scale = Math.max(canvas.width / img.width, canvas.height / img.height);
            const x = (canvas.width / 2) - (img.width / 2) * scale;
            const y = (canvas.height / 2) - (img.height / 2) * scale;

            context.clearRect(0, 0, canvas.width, canvas.height);
            context.drawImage(img, x, y, img.width * scale, img.height * scale);
        }
    }

    // Resize canvas to window size
    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        render();
    }

    window.addEventListener("resize", resizeCanvas);

    // Initial render once the first image loads
    images[0].onload = () => {
        resizeCanvas();
    };

    // Create the GSAP ScrollTrigger timeline for the sequence
    gsap.to(sequence, {
        frame: frameCount - 1,
        snap: "frame",
        ease: "none",
        scrollTrigger: {
            trigger: ".hero-sequence-section",
            start: "top top",
            end: "bottom bottom",
            scrub: 0.5 // smooth scrubbing
        },
        onUpdate: render // Render the canvas every time the frame updates
    });

    // Parallax effect for the hero content text over the sequence
    gsap.to(".sequence-content", {
        yPercent: -50,
        opacity: 0,
        ease: "none",
        scrollTrigger: {
            trigger: ".hero-sequence-section",
            start: "top top",
            end: "bottom bottom",
            scrub: true
        }
    });

    // Fade out the scroll indicator quickly
    gsap.to(".scroll-indicator", {
        opacity: 0,
        ease: "power1.out",
        scrollTrigger: {
            trigger: ".hero-sequence-section",
            start: "top top",
            end: "20% top",
            scrub: true
        }
    });


    // 2. Section Animations
    const sections = gsap.utils.toArray('.section');

    sections.forEach(section => {
        const header = section.querySelector('.section-header');
        if (header) {
            gsap.from(header, {
                scrollTrigger: {
                    trigger: section,
                    start: "top 80%",
                },
                y: 50,
                opacity: 0,
                duration: 1,
                ease: "power3.out"
            });
        }

        const gridItems = section.querySelectorAll('.grid-item');
        if (gridItems.length > 0) {
            gsap.from(gridItems, {
                scrollTrigger: {
                    trigger: section.querySelector('.image-grid'),
                    start: "top 75%",
                },
                y: 50,
                opacity: 0,
                duration: 0.8,
                stagger: 0.2,
                ease: "power3.out"
            });
        }

        const splitText = section.querySelector('.text-content');
        const splitCard = section.querySelector('.slider-content');
        if (splitText && splitCard) {
            gsap.from(splitText, {
                scrollTrigger: {
                    trigger: section,
                    start: "top 75%",
                },
                x: -50,
                opacity: 0,
                duration: 1,
                ease: "power3.out"
            });

            gsap.from(splitCard, {
                scrollTrigger: {
                    trigger: section,
                    start: "top 75%",
                },
                x: 50,
                opacity: 0,
                duration: 1,
                ease: "power3.out",
                delay: 0.2
            });
        }
    });

    // 3. Navbar Background Effect
    const nav = document.querySelector('.header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            nav.style.background = 'rgba(13, 13, 15, 0.95)';
            nav.style.boxShadow = '0 4px 30px rgba(0, 0, 0, 0.5)';
        } else {
            nav.style.background = 'rgba(13, 13, 15, 0.8)';
            nav.style.boxShadow = 'none';
        }
    });
});
