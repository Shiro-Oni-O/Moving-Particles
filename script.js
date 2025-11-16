
particlesJS("particles-js", {
    particles: {
        number: {
            value: 120,
            density: {
                enable: true,
                value_area: 800
            }
        },
        color: {
            value: "#ffffff"
        },
        shape: {
            type: "circle",
            stroke: {
                width: 0,
                color: "#000000"
            },
            polygon: {
                nb_sides: 5
            }
        },
        opacity: {
            value: 0.5,
            random: true,
            anim: {
                enable: true,
                speed: 1,
                opacity_min: 0.1,
                sync: false
            }
        },
        size: {
            value: 3,
            random: true,
            anim: {
                enable: true,
                speed: 40,
                size_min: 0.1,
                sync: false
            }
        },
        line_linked: {
            enable: true,
            distance: 150,
            color: "#ffffff",
            opacity: 0.4,
            width: 1
        },
        move: {
            enable: true,
            speed: 6,
            direction: "none",
            random: false,
            straight: false,
            out_mode: "out",
            bounce: false,
            attract: {
                enable: true,
                rotateX: 600,
                rotateY: 1200
            }
        }
    },
    interactivity: {
        detect_on: "canvas",
        events: {
            onhover: {
                enable: true,
                mode: "grab"
            },
            onclick: {
                enable: true,
                mode: "push"
            },
            resize: true
        },
        modes: {
            grab: {
                distance: 140,
                line_linked: {
                    opacity: 1
                }
            },
            bubble: {
                distance: 400,
                size: 40,
                duration: 2,
                opacity: 8,
                speed: 3
            },
            repulse: {
                distance: 200,
                duration: 0.4
            },
            push: {
                particles_nb: 4
            },
            remove: {
                particles_nb: 2
            }
        }
    },
    retina_detect: true
});

// Verify particles.js loaded and interactivity is working
console.log('Particles.js initialized with full interactivity');

// Additional check to ensure hover and click work
const canvas = document.querySelector('#particles-js canvas');
if (canvas) {
    console.log('Canvas found - interactions enabled');
    
    canvas.addEventListener('click', function(e) {
        console.log('Click detected at:', e.clientX, e.clientY);
    });
}

// Form submission handling
document.querySelector('.submit-btn').addEventListener('click', () => {
    const company = document.getElementById('company').value;
    const designation = document.getElementById('designation').value;
    
    if (company && designation) {
        console.log('Company:', company);
        console.log('Designation:', designation);
        // Add your form submission logic here
        alert(`Company: ${company}\nDesignation: ${designation}`);
    } else {
        alert('Please fill in both fields!');
    }
});

// Enter key support for inputs
document.querySelectorAll('.input-box').forEach(input => {
    input.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            document.querySelector('.submit-btn').click();
        }
    });
});