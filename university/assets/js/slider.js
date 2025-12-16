// Simple Hero Slider for Home Page

document.addEventListener('DOMContentLoaded', () => {
  const slides = [
    {
      image: 'assets/images/campus.jpg',
      heading: 'Welcome to Our University',
      text: 'Empowering students for a brighter future',
      btnText: 'Apply Now',
      btnLink: 'admissions.html'
    },
    {
      image: 'assets/images/campus2.jpg',
      heading: 'Innovative Research',
      text: 'Join our cutting-edge labs and projects',
      btnText: 'Learn More',
      btnLink: 'departments.html'
    },
    {
      image: 'assets/images/campus3.jpg',
      heading: 'Vibrant Campus Life',
      text: 'Experience diverse clubs and activities',
      btnText: 'Explore Events',
      btnLink: 'events.html'
    }
  ];

  let currentIndex = 0;

  const heroImage = document.querySelector('.hero-image img');
  const heroHeading = document.querySelector('.hero-text h1');
  const heroText = document.querySelector('.hero-text p');
  const heroButton = document.querySelector('.hero-text a');

  function showSlide(index) {
    const slide = slides[index];
    heroImage.src = slide.image;
    heroHeading.textContent = slide.heading;
    heroText.textContent = slide.text;
    heroButton.textContent = slide.btnText;
    heroButton.href = slide.btnLink;
  }

  function nextSlide() {
    currentIndex = (currentIndex + 1) % slides.length;
    showSlide(currentIndex);
  }

  // Initialize first slide
  showSlide(currentIndex);

  // Auto-slide every 5 seconds
  setInterval(nextSlide, 5000);
});
