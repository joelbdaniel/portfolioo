// ...
document.addEventListener('DOMContentLoaded', () => {
    initSakura();
    initTimeline();
    initNavbarScroll();
    initScrollPathway();
    initScatteredImages();
    initEasterEgg();
    initThemeToggle();
});

function initThemeToggle() {
    const toggleBtn = document.getElementById('theme-toggle');
    const htmlElement = document.documentElement;

    // Check for saved user preference, else use system preference
    if (localStorage.getItem('theme') === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
        htmlElement.classList.add('dark');
    } else {
        htmlElement.classList.remove('dark');
    }

    toggleBtn.addEventListener('click', () => {
        htmlElement.classList.toggle('dark');
        
        // Save preference
        if (htmlElement.classList.contains('dark')) {
            localStorage.setItem('theme', 'dark');
        } else {
            localStorage.setItem('theme', 'light');
        }
    });
}


function initSakura() {
    const container = document.getElementById('sakura-container');
    const petalCount = 40; // Number of petals for atmosphere

    for (let i = 0; i < petalCount; i++) {
        createPetal(container);
    }
}

function createPetal(container) {
    const petal = document.createElement('div');
    petal.classList.add('sakura-petal');
    
    // Randomize horizontal position to favor the sides (0-25vw or 75-100vw)
    const isLeft = Math.random() > 0.5;
    let xPos = isLeft ? Math.random() * 25 : 75 + (Math.random() * 25);
    
    const size = 6 + Math.random() * 8; // Size between 6px and 14px
    const duration = 10 + Math.random() * 15; // Fall duration between 10s and 25s
    const delay = Math.random() * 20; // Random delay to stagger

    // 20% chance to be a crimson tinted petal
    if (Math.random() > 0.8) {
        petal.classList.add('crimson-tint');
    }

    petal.style.left = `${xPos}vw`;
    petal.style.width = `${size}px`;
    petal.style.height = `${size * 1.5}px`;
    petal.style.animationDuration = `${duration}s`;
    // Negative delay so they are already on screen when loaded
    petal.style.animationDelay = `-${delay}s`; 

    container.appendChild(petal);
}

function initTimeline() {
    const points = document.querySelectorAll('.timeline-point');
    const cloudInfo = document.getElementById('cloud-info');
    const cloudYear = document.getElementById('cloud-year');
    const cloudTitle = document.getElementById('cloud-title');
    const cloudDesc = document.getElementById('cloud-desc');

    points.forEach(point => {
        point.addEventListener('mouseenter', () => {
            const year = point.getAttribute('data-year');
            const title = point.getAttribute('data-title');
            const desc = point.getAttribute('data-desc');

            cloudYear.textContent = year;
            cloudTitle.textContent = title;
            cloudDesc.textContent = desc;

            cloudInfo.classList.add('active');
        });

        point.addEventListener('mouseleave', () => {
            cloudInfo.classList.remove('active');
        });
    });
}

function initNavbarScroll() {
    const nav = document.querySelector('nav');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            nav.classList.add('bg-[#d9d9d9]/90', 'backdrop-blur-lg', 'shadow-md', 'shadow-noir-300');
            nav.classList.remove('bg-[#d9d9d9]/80');
        } else {
            nav.classList.add('bg-[#d9d9d9]/80');
            nav.classList.remove('bg-[#d9d9d9]/90', 'backdrop-blur-lg', 'shadow-md', 'shadow-noir-300');
        }
    });
}

function initScrollPathway() {
    const svg = document.getElementById('ink-path-svg');
    const path = document.getElementById('ink-path');
    const pathSub1 = document.getElementById('ink-path-sub1');
    const pathSub2 = document.getElementById('ink-path-sub2');
    
    if (!svg || !path || !pathSub1 || !pathSub2) return;

    let pathLength, sub1Length, sub2Length;

    function drawPath() {
        const docHeight = document.documentElement.scrollHeight;
        svg.setAttribute('height', docHeight);
        svg.setAttribute('viewBox', `0 0 100 ${docHeight}`);
        
        let dMain = `M 50 0 `;
        let dSub1 = ``;
        let dSub2 = ``;

        // Create a softer, meandering path down the center with diverging branches that rejoin
        for (let y = 200; y <= docHeight + 400; y += 400) {
            dMain += `Q 75 ${y - 100}, 50 ${y} `;
            dMain += `Q 25 ${y + 100}, 50 ${y + 200} `;
            
            // Sub-path 1 (Branches right, then rejoins the center)
            dSub1 += `M 50 ${y-200} Q 90 ${y-100}, 50 ${y} `;
            // Sub-path 2 (Branches left, then rejoins the center)
            dSub2 += `M 50 ${y} Q 10 ${y+100}, 50 ${y+200} `;
        }
        
        path.setAttribute('d', dMain);
        pathSub1.setAttribute('d', dSub1);
        pathSub2.setAttribute('d', dSub2);

        pathLength = path.getTotalLength();
        sub1Length = pathSub1.getTotalLength();
        sub2Length = pathSub2.getTotalLength();

        path.style.strokeDasharray = pathLength;
        path.style.strokeDashoffset = pathLength;
        pathSub1.style.strokeDasharray = sub1Length;
        pathSub1.style.strokeDashoffset = sub1Length;
        pathSub2.style.strokeDasharray = sub2Length;
        pathSub2.style.strokeDashoffset = sub2Length;
    }

    drawPath();

    window.addEventListener('resize', () => {
        drawPath();
    });

    window.addEventListener('scroll', () => {
        const scrollTop = document.documentElement.scrollTop || document.body.scrollTop;
        const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrollPercent = scrollTop / scrollHeight;
        // Adjusted speed to 0.85 to make it visibly slower than the scroll
        // This ensures the drawing tip stays squarely in the middle of the viewport as they scroll
        const progress = Math.min((scrollPercent * 0.85) + 0.05, 1.0);
        
        path.style.strokeDashoffset = pathLength * (1 - progress);
        pathSub1.style.strokeDashoffset = sub1Length * (1 - progress);
        pathSub2.style.strokeDashoffset = sub2Length * (1 - progress);
    });
}

function initScatteredImages() {
    const images = [
        "23580cb1a340a0a.png",
        "abstract-paint-canvas_53876-88901.avif",
        "blooming-cherry-blossom-branch-detailed-black-and-white-botanical-illustration-photo.jpeg",
        "hand-drawn-chinese-style-illustration_23-2149716751 (1).avif",
        "hand-drawn-chinese-style-illustration_23-2149716751.avif",
        "images (1).jpg",
        "images (2).jpg",
        "images (3).jpg",
        "images (4).jpg",
        "images (5).jpg",
        "images (6).jpg",
        "images (7).jpg",
        "images.jpg",
        "japanese-black_and_white_art_-_trees_8c1dd24b-6aa3-4b16-b423-d633a2d39b30.webp",
        "japanese-style-sumi-e-blooming-plum-tree-ink-painting-great-greeting-cards-texture-design-90312158.webp",
        "japanese-style-sumi-e-lake-herons-ink-painting-great-greeting-cards-texture-design-83607365.webp",
        "pngtree-japanese-style-waves-and-smoke-line-art-minimalistic-black-and-white-png-image_18481368.webp"
    ];

    setTimeout(() => {
        const startY = window.innerHeight; 
        
        // Find the exact bottom of the footer so we know the natural page limit
        const footer = document.querySelector('footer');
        const docHeight = footer ? footer.offsetTop + footer.offsetHeight : document.documentElement.scrollHeight;
        
        // Create a dedicated container that strictly cuts off any overflow at the bottom
        const scatterContainer = document.createElement('div');
        scatterContainer.className = 'absolute top-0 left-0 w-full pointer-events-none z-0 overflow-hidden';
        scatterContainer.style.height = `${docHeight}px`;
        document.body.appendChild(scatterContainer);
        
        // Track the lowest Y coordinate on both sides to prevent any overlap
        let leftY = startY;
        let rightY = startY + 400; // offset the right side so they naturally stagger

        const scatterElements = [];
        let i = 0;

        // Recursive function to load images sequentially so we can read their exact intrinsic heights
        function loadNext() {
            // Stop loading if we run out of images OR if both sides have reached the footer
            if (i >= images.length || (leftY > docHeight && rightY > docHeight)) {
                // Done loading. Trigger resize so the SVG ink path recalculates to the true doc height
                window.dispatchEvent(new Event('resize'));
                return;
            }

            const img = document.createElement('img');
            img.src = `al/${images[i]}`;
            img.alt = "Scattered Art";
            img.className = "absolute opacity-40 mix-blend-multiply pointer-events-none z-0 transition-transform duration-75 ease-out";
            
            img.onload = () => {
                // Always place on the side that has the most vertical space available
                const isLeft = leftY <= rightY;
                
                // Allow them to bleed slightly off the edges
                const randomXOffset = Math.floor(Math.random() * 20) - 10; 
                
                if (isLeft) {
                    img.style.left = `${randomXOffset}%`;
                    img.style.top = `${leftY}px`;
                    // Add the image's exact height plus padding to the left column
                    leftY += img.height + 150; 
                } else {
                    img.style.right = `${randomXOffset}%`;
                    img.style.top = `${rightY}px`;
                    // Add the image's exact height plus padding to the right column
                    rightY += img.height + 150;
                }
                
                // Uniform speed so they don't collide during parallax scrolling
                const speed = 0.15; 
                
                scatterContainer.appendChild(img);
                scatterElements.push({ el: img, speed: speed });
                
                i++;
                loadNext();
            };
            
            // Fallback if an image fails to load
            img.onerror = () => {
                i++;
                loadNext();
            };
        }

        loadNext();

        window.addEventListener('scroll', () => {
            const scrollTop = document.documentElement.scrollTop || document.body.scrollTop;
            scatterElements.forEach(item => {
                const yOffset = scrollTop * item.speed;
                item.el.style.transform = `translateY(${yOffset}px)`;
            });
        });
    }, 500);
}

function initEasterEgg() {
    let input = '';
    
    window.addEventListener('keydown', (e) => {
        // Only track single character keys to avoid capturing 'Shift', 'Backspace', etc.
        if (e.key.length === 1) {
            input += e.key.toLowerCase();
            
            // Keep a rolling buffer of the last 15 characters
            if (input.length > 15) {
                input = input.substring(input.length - 15);
            }
            
            if (input.endsWith('samurai')) {
                triggerSamurai();
                input = '';
            }
        }
    });
}

function triggerSamurai() {
    if (document.getElementById('samurai-shatter-container')) return; // Prevent double trigger

    const w = document.documentElement.scrollWidth;
    const h = document.documentElement.scrollHeight;
    const scrollY = window.scrollY;
    const winH = window.innerHeight;

    // Capture the clean page HTML before adding our animation layers
    const contentHtml = document.body.innerHTML; 

    // Container for all animation elements
    const container = document.createElement('div');
    container.id = 'samurai-shatter-container';
    container.style.position = 'absolute';
    container.style.top = '0';
    container.style.left = '0';
    container.style.width = `${w}px`;
    container.style.height = `${h}px`;
    container.style.zIndex = '9999';
    container.style.pointerEvents = 'none';
    container.style.overflow = 'hidden';
    document.body.appendChild(container);

    // 1. Draw a rapid flurry of sword slashes crossing exactly at the center
    const drawSlash = (angle, delay) => {
        setTimeout(() => {
            const slash = document.createElement('div');
            slash.style.position = 'absolute';
            slash.style.top = `${scrollY + (winH * 0.5)}px`;
            slash.style.left = '-50%';
            slash.style.width = '200%';
            slash.style.height = '3px';
            slash.style.backgroundColor = '#000';
            slash.style.boxShadow = '0 0 10px 2px #000, 0 0 15px 5px rgba(0,0,0,0.5)';
            slash.style.transform = `translateY(-50%) rotate(${angle}deg) scaleX(0)`;
            slash.style.transformOrigin = 'center';
            slash.style.transition = 'transform 0.05s cubic-bezier(0.1, 0.8, 0.2, 1)';
            container.appendChild(slash);

            requestAnimationFrame(() => {
                slash.style.transform = `translateY(-50%) rotate(${angle}deg) scaleX(1)`;
            });
            // Keep the black slash on screen, then fade it out right as the white light bursts through
            setTimeout(() => {
                slash.style.transition = 'opacity 0.8s ease-out';
                slash.style.opacity = '0';
            }, 850 - delay);
        }, delay);
    };

    const slashAngles = [15, 50, 85, -20, -55];
    slashAngles.forEach((angle, idx) => {
        drawSlash(angle, idx * 150);
    });

    // 2. Shatter exactly along the slash lines
    setTimeout(() => {
        const px = w / 2; 
        const py = scrollY + winH / 2; 
        const R = Math.max(w, h) * 2; 

        // Convert slash angles to 10 sorted rays radiating from the center
        const rays = [];
        slashAngles.forEach(a => {
            let r1 = (a % 360 + 360) % 360;
            let r2 = ((a + 180) % 360 + 360) % 360;
            rays.push(r1, r2);
        });
        rays.sort((a, b) => a - b);

        const polygons = [];
        const transforms = [];

        // Generate a wedge for each ray pair
        for (let i = 0; i < rays.length; i++) {
            const a1 = rays[i] * Math.PI / 180;
            const a2 = rays[(i + 1) % rays.length] * Math.PI / 180;
            
            // Vertices projected far outside the screen
            const x1 = px + R * Math.cos(a1);
            const y1 = py + R * Math.sin(a1);
            const x2 = px + R * Math.cos(a2);
            const y2 = py + R * Math.sin(a2);
            
            const cp = `${(px/w)*100}% ${(py/h)*100}%`;
            const p1 = `${(x1/w)*100}% ${(y1/h)*100}%`;
            const p2 = `${(x2/w)*100}% ${(y2/h)*100}%`;
            polygons.push(`polygon(${cp}, ${p1}, ${p2})`);

            // Compute outward trajectory directly away from the center of the wedge
            let nextRay = rays[(i + 1) % rays.length];
            if (nextRay < rays[i]) nextRay += 360;
            const midRad = ((rays[i] + nextRay) / 2) * Math.PI / 180;
            
            const dist = 50 + Math.random() * 40;
            const tx = dist * Math.cos(midRad);
            const ty = dist * Math.sin(midRad);
            const rot = (Math.random() - 0.5) * 8; 
            
            transforms.push(`translate(${tx}px, ${ty}px) rotate(${rot}deg)`);
        }

        const clones = [];
        const baseStyle = `position: absolute; top: 0; left: 0; width: ${w}px; height: ${h}px; pointer-events: none; overflow: hidden; background-color: #d9d9d9; background-image: radial-gradient(#a3a3a3 1px, transparent 1px); background-size: 20px 20px;`;

        for(let i=0; i<10; i++) {
            const clone = document.createElement('div');
            clone.innerHTML = contentHtml;
            clone.style = baseStyle + `clip-path: ${polygons[i]}; transition: transform 5s ease-out, filter 5s ease-out; transform-origin: ${(px/w)*100}% ${(py/h)*100}%;`;
            container.appendChild(clone);
            clones.push(clone);
        }

        const originalChildren = Array.from(document.body.children);
        originalChildren.forEach(c => {
            if (c.tagName !== 'SCRIPT' && c.tagName !== 'STYLE' && c !== container) {
                c.style.opacity = '0'; 
            }
        });

        const oldBg = document.body.style.backgroundColor;
        document.body.style.backgroundColor = '#fff'; 
        
        setTimeout(() => {
            clones.forEach((clone, i) => {
                clone.style.transform = transforms[i] + ' scale(0.96)';
                clone.style.filter = 'drop-shadow(0 0 30px rgba(255,255,255,1)) brightness(1.05)';
            });
        }, 50);

        setTimeout(() => {
            clones.forEach(clone => {
                clone.style.transition = 'transform 0.8s cubic-bezier(0.2, 0.8, 0.2, 1), filter 0.8s';
                clone.style.transform = 'translate(0, 0) rotate(0deg) scale(1)';
                clone.style.filter = 'none';
            });
        }, 5500);

        setTimeout(() => {
            container.remove();
            document.body.style.backgroundColor = oldBg;
            originalChildren.forEach(c => {
                if (c.tagName !== 'SCRIPT' && c.tagName !== 'STYLE' && c !== container) {
                    c.style.opacity = '1';
                }
            });
        }, 6500);

    }, 850); 
}
