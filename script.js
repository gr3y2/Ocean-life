/** Loader **/ 
window.addEventListener('load', () => { 
    document.getElementById('loader').style.display = 'none'; 
});

/** Hamburger Toggle **/ 
const hamburger = document.querySelector('.hamburger'); 
const sideNav = document.querySelector('.side-nav');

hamburger.addEventListener('click', () => { 
    sideNav.classList.toggle('show');
});

/** Video Modal **/ 
const watchBtn = document.querySelector('.watch-video-btn'); 
const videoModal = document.getElementById('videoModal'); 
const videoFrame = document.getElementById('videoPlayer'); 
const closeBtn = document.querySelector('.close-btn');

watchBtn.addEventListener('click', () => { 
    videoModal.classList.add('show'); 
    videoPlayer.src = 'vid/Clip (1).mp4';
    videoPlayer.play();
});

closeBtn.addEventListener('click', () => { 
    videoModal.classList.remove('show'); 
    videoPlayer.pause();
    videoPlayer.currentTime = 0;
    videoPlayer.src ='';
});

window.addEventListener('click', (e) => { 
    if (e.target === videoModal) { 
        videoModal.classList.remove('show'); 
        videoPlayer.pause();
        videoPlayer.currentTime = 0;
        videoPlayer.src ='';
    } 
    });

/** Scroll To Top Button **/ 
const scrollTopBtn = document.getElementById('scrollTop');

window.addEventListener('scroll', () => { 
    if (window.scrollY > window.innerHeight / 2) { 
        scrollTopBtn.style.display = 'block'; 
    } else { scrollTopBtn.style.display = 'none'; } 
});

scrollTopBtn.addEventListener('click', () => { 
    window.scrollTo({ top: 0, behavior: 'smooth' }); 
});

/** Scroll Animations **/ 
const revealElements = document.querySelectorAll( 
    '.stat-box, .explore-box, .marine-box, .about-content, .newsletter, .contact-grid, .info-col' );

const observer = new IntersectionObserver((entries) => { 
    entries.forEach(entry => { 
        if (entry.isIntersecting) { 
            entry.target.classList.add('animate'); 
        } 
    }); 
}, { 
    threshold: 0.2 });

revealElements.forEach(el => observer.observe(el));
