/**
 * Sakshi Shirdhonkar - Personal Portfolio JS
 * Modern, Interactive & Fully Responsive
 */

document.addEventListener('DOMContentLoaded', () => {
  // --------------------------------------------------------------------------
  // 1. Dynamic Typing Effect
  // --------------------------------------------------------------------------
  const typedTextEl = document.getElementById('typed-text');
  const words = [
    'B.Tech ENTC Student',
    'IoT & Embedded Systems Enthusiast',
    'Frontend & Web Developer',
    'Circuit & PCB Designer',
    'Tech Explorer & Innovator'
  ];
  let wordIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typingSpeed = 100;

  function typeEffect() {
    if (!typedTextEl) return;
    const currentWord = words[wordIndex];

    if (isDeleting) {
      typedTextEl.textContent = currentWord.substring(0, charIndex - 1);
      charIndex--;
      typingSpeed = 50;
    } else {
      typedTextEl.textContent = currentWord.substring(0, charIndex + 1);
      charIndex++;
      typingSpeed = 100;
    }

    if (!isDeleting && charIndex === currentWord.length) {
      typingSpeed = 2000; // Pause at end of word
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      wordIndex = (wordIndex + 1) % words.length;
      typingSpeed = 500; // Pause before typing new word
    }

    setTimeout(typeEffect, typingSpeed);
  }

  typeEffect();

  // --------------------------------------------------------------------------
  // 2. Interactive Hero Canvas Particle Background
  // --------------------------------------------------------------------------
  const canvas = document.getElementById('hero-canvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let width, height;
    let particles = [];

    function resizeCanvas() {
      width = canvas.width = canvas.parentElement.offsetWidth;
      height = canvas.height = canvas.parentElement.offsetHeight;
    }

    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    class Particle {
      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.vx = (Math.random() - 0.5) * 0.8;
        this.vy = (Math.random() - 0.5) * 0.8;
        this.radius = Math.random() * 2 + 1;
        this.color = Math.random() > 0.5 ? 'rgba(0, 210, 255,' : 'rgba(157, 78, 221,';
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;

        if (this.x < 0 || this.x > width) this.vx *= -1;
        if (this.y < 0 || this.y > height) this.vy *= -1;
      }

      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = this.color + '0.7)';
        ctx.shadowBlur = 8;
        ctx.shadowColor = '#00d2ff';
        ctx.fill();
      }
    }

    const particleCount = Math.min(Math.floor(window.innerWidth / 20), 45);
    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }

    function animateParticles() {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        particles[i].update();
        particles[i].draw();

        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(0, 210, 255, ${0.15 * (1 - dist / 120)})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }
      requestAnimationFrame(animateParticles);
    }

    animateParticles();
  }

  // --------------------------------------------------------------------------
  // 3. Mobile Navigation Drawer & Backdrop
  // --------------------------------------------------------------------------
  const sidebar = document.getElementById('sidebar');
  const mobileToggle = document.getElementById('mobile-toggle');
  const sidebarBackdrop = document.getElementById('sidebar-backdrop');
  const navLinks = document.querySelectorAll('.nav-link');

  function openSidebar() {
    if (sidebar) sidebar.classList.add('open');
    if (sidebarBackdrop) sidebarBackdrop.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeSidebar() {
    if (sidebar) sidebar.classList.remove('open');
    if (sidebarBackdrop) sidebarBackdrop.classList.remove('active');
    document.body.style.overflow = '';
  }

  if (mobileToggle) {
    mobileToggle.addEventListener('click', () => {
      if (sidebar && sidebar.classList.contains('open')) {
        closeSidebar();
      } else {
        openSidebar();
      }
    });
  }

  if (sidebarBackdrop) {
    sidebarBackdrop.addEventListener('click', closeSidebar);
  }

  // Close mobile sidebar on nav link click
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (window.innerWidth <= 900) {
        closeSidebar();
      }
    });
  });

  // --------------------------------------------------------------------------
  // 4. Scrollspy & Active Navigation Highlight
  // --------------------------------------------------------------------------
  const sections = document.querySelectorAll('section[id]');

  function updateActiveNav() {
    const scrollY = window.pageYOffset;

    sections.forEach(current => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop - 150;
      const sectionId = current.getAttribute('id');

      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }

  window.addEventListener('scroll', updateActiveNav);
  updateActiveNav();

  // --------------------------------------------------------------------------
  // 5. Back to Top Button
  // --------------------------------------------------------------------------
  const backToTopBtn = document.getElementById('back-to-top');

  window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
      if (backToTopBtn) backToTopBtn.classList.add('show');
    } else {
      if (backToTopBtn) backToTopBtn.classList.remove('show');
    }
  });

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  // --------------------------------------------------------------------------
  // 6. Dark / Light Theme Toggle
  // --------------------------------------------------------------------------
  const themeToggleBtn = document.getElementById('theme-toggle');
  const themeIcon = themeToggleBtn ? themeToggleBtn.querySelector('i') : null;

  // Check saved theme or system preference
  const savedTheme = localStorage.getItem('sakshi-portfolio-theme') || 'dark';
  document.documentElement.setAttribute('data-theme', savedTheme);
  updateThemeIcon(savedTheme);

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      const currentTheme = document.documentElement.getAttribute('data-theme') || 'dark';
      const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', newTheme);
      localStorage.setItem('sakshi-portfolio-theme', newTheme);
      updateThemeIcon(newTheme);
      showToast(`Switched to ${newTheme} mode`, 'bi-sun-fill');
    });
  }

  function updateThemeIcon(theme) {
    if (!themeIcon) return;
    if (theme === 'light') {
      themeIcon.className = 'bi bi-moon-stars-fill';
    } else {
      themeIcon.className = 'bi bi-sun-fill';
    }
  }

  // --------------------------------------------------------------------------
  // 7. Animated Skill Bars & Stats Counters
  // --------------------------------------------------------------------------
  const skillFills = document.querySelectorAll('.skill-fill');
  const statNumbers = document.querySelectorAll('.stat-number');

  let skillsAnimated = false;
  let statsAnimated = false;

  const observerOptions = {
    threshold: 0.3
  };

  const skillsSection = document.getElementById('skills');
  if (skillsSection) {
    const skillObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !skillsAnimated) {
          skillFills.forEach(fill => {
            const targetWidth = fill.getAttribute('data-progress') || '80%';
            fill.style.width = targetWidth;
          });
          skillsAnimated = true;
        }
      });
    }, observerOptions);

    skillObserver.observe(skillsSection);
  }

  const factsSection = document.getElementById('facts');
  const factNumbers = document.querySelectorAll('.fact-number');
  let factsAnimated = false;

  if (factsSection) {
    const factsObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !factsAnimated) {
          factNumbers.forEach(stat => {
            const target = parseInt(stat.getAttribute('data-count'), 10) || 0;
            const suffix = stat.getAttribute('data-suffix') || '';
            let currentCount = 0;
            const duration = 1500;
            const stepTime = Math.abs(Math.floor(duration / (target || 1)));

            const timer = setInterval(() => {
              currentCount += 1;
              stat.textContent = currentCount + suffix;
              if (currentCount >= target) {
                stat.textContent = target + suffix;
                clearInterval(timer);
              }
            }, stepTime);
          });
          factsAnimated = true;
        }
      });
    }, observerOptions);

    factsObserver.observe(factsSection);
  }

  // --------------------------------------------------------------------------
  // 8. Project Filtering
  // --------------------------------------------------------------------------
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      projectCards.forEach(card => {
        const cardCategory = card.getAttribute('data-category');

        if (filterValue === 'all' || cardCategory === filterValue) {
          card.style.display = 'flex';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'scale(1)';
          }, 10);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'scale(0.95)';
          setTimeout(() => {
            card.style.display = 'none';
          }, 300);
        }
      });
    });
  });

  // --------------------------------------------------------------------------
  // 9. Project Modal Showcase
  // --------------------------------------------------------------------------
  const projectData = {
    'iot-health': {
      title: 'Smart IoT Healthcare Monitoring System',
      category: 'IoT & Embedded Systems',
      image: 'assets/img/project-health.jpg',
      description: 'An advanced wearable health telemetry station designed with ESP32 microcontroller and biomedical sensors to continuously record real-time pulse rate, SpO2 blood oxygen saturation, and body temperature. The data is securely streamed via MQTT protocol to a cloud dashboard for remote clinical observation.',
      highlights: [
        'Integrated MAX30102 pulse oximeter & DS18B20 digital temperature sensors.',
        'Real-time OLED display on-device and responsive cloud web interface.',
        'Automated buzzer & email alert triggers whenever vitals breach predefined safety thresholds.',
        'Low-power sleep state implementation extending battery life by 40%.'
      ],
      tags: ['ESP32', 'C/C++', 'MQTT', 'IoT Sensors', 'Node-RED', 'HTML/CSS/JS'],
      demoLink: '#',
      sourceLink: 'https://github.com/sakshishirdhonkar'
    },
    'home-auto': {
      title: 'Smart Home Automation & Energy Controller',
      category: 'IoT & Hardware',
      image: 'assets/img/project-home.jpg',
      description: 'A comprehensive home automation hub utilizing dual wireless communication (Bluetooth HC-05 & Wi-Fi ESP8266) allowing users to monitor ambient temperatures, control AC lighting appliances via isolated 4-channel relays, and track live power consumption through a custom smartphone interface.',
      highlights: [
        'Optocoupler isolated relay driver circuits for safety from high voltage AC loads.',
        'Bluetooth and Wi-Fi failover modes for offline and remote global controls.',
        'Interactive Android/Web app with voice command recognition for hands-free control.',
        'Real-time power calculation algorithm to predict monthly electricity bills.'
      ],
      tags: ['Arduino', 'ESP8266', 'Relay Modules', 'Bluetooth', 'Android App', 'C++'],
      demoLink: '#',
      sourceLink: 'https://github.com/sakshishirdhonkar'
    },
    'telecom-rf': {
      title: 'Wireless RF Telemetry & Signal Transmitter System',
      category: 'Telecom & Signal Processing',
      image: 'assets/img/project-telecom.jpg',
      description: 'A high-frequency 433MHz / 2.4GHz RF communication transceiver station paired with digital signal filtering algorithms. The project explores frequency modulation, signal-to-noise ratio (SNR) optimization, and packet loss mitigation over variable distances.',
      highlights: [
        'Constructed custom tuned whip antenna to boost reception range by over 35%.',
        'Implemented Manchester encoding & CRC checksum to achieve near-zero packet corruption.',
        'Simulated audio modulation and DSP bandpass filter responses in MATLAB/Simulink.',
        'Visualized real-time waveform spectra using laboratory digital storage oscilloscopes.'
      ],
      tags: ['RF Communication', 'MATLAB', 'Signal Processing', 'Antenna Design', 'Microcontrollers'],
      demoLink: '#',
      sourceLink: 'https://github.com/sakshishirdhonkar'
    },
    'web-portfolio': {
      title: 'Modern Responsive Personal Portfolio Web App',
      category: 'Web & Software',
      image: 'assets/img/project-web.jpg',
      description: 'A cutting-edge, glassmorphic personal portfolio website built with pure semantic HTML5, modern CSS3 custom properties, and vanilla JavaScript. Features dynamic interactive particle animation, typing effects, live scrollspy navigation, dark/light theme switching, and full mobile optimization.',
      highlights: [
        'Zero external heavy framework dependencies for ultra-fast sub-second load times.',
        'Fully responsive CSS Grid and Flexbox layouts optimized for mobile, tablet, and 4K displays.',
        'Custom interactive particle canvas & animated SVG metrics.',
        'Accessible color contrasts (WCAG AAA compliant) with full keyboard navigation support.'
      ],
      tags: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Design', 'Glassmorphism', 'SEO'],
      demoLink: '#',
      sourceLink: 'https://github.com/sakshishirdhonkar'
    },
    'agri-iot': {
      title: 'Automated Agro-Tech Soil & Weather Monitoring Station',
      category: 'IoT & Embedded Systems',
      image: 'assets/img/project-agri.jpg',
      description: 'An autonomous precision agriculture system combining multi-depth soil moisture/pH sensors, DHT22 ambient temperature/humidity monitors, and solar power harvesting to automate drip irrigation solenoid valves and provide farmers with crop health metrics on their phones.',
      highlights: [
        'Solar-powered operation with intelligent lithium battery management module.',
        'Automatic irrigation scheduling based on real-time soil resistivity & weather forecast.',
        'LoRa long-range wireless telemetry transmitting data up to 3km without cellular network.',
        'Farmer-friendly dashboard with multilingual SMS status notifications.'
      ],
      tags: ['LoRa', 'Solar Power', 'Arduino', 'Agricultural IoT', 'Soil Sensors', 'C++'],
      demoLink: '#',
      sourceLink: 'https://github.com/sakshishirdhonkar'
    }
  };

  const modalBackdrop = document.getElementById('project-modal');
  const modalCloseBtn = document.getElementById('modal-close');
  const modalImage = document.getElementById('modal-img');
  const modalCategory = document.getElementById('modal-category');
  const modalTitle = document.getElementById('modal-title');
  const modalDesc = document.getElementById('modal-desc');
  const modalHighlightsList = document.getElementById('modal-highlights');
  const modalTagsContainer = document.getElementById('modal-tags');
  const modalSourceBtn = document.getElementById('modal-source');

  function openProjectModal(projectId) {
    const data = projectData[projectId];
    if (!data || !modalBackdrop) return;

    modalImage.src = data.image;
    modalImage.alt = data.title;
    modalCategory.textContent = data.category;
    modalTitle.textContent = data.title;
    modalDesc.textContent = data.description;

    // Populate highlights
    modalHighlightsList.innerHTML = '';
    data.highlights.forEach(point => {
      const li = document.createElement('li');
      li.textContent = point;
      modalHighlightsList.appendChild(li);
    });

    // Populate tags
    modalTagsContainer.innerHTML = '';
    data.tags.forEach(tag => {
      const span = document.createElement('span');
      span.className = 'project-tag';
      span.textContent = tag;
      modalTagsContainer.appendChild(span);
    });

    if (modalSourceBtn) {
      modalSourceBtn.href = data.sourceLink;
    }

    modalBackdrop.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeProjectModal() {
    if (modalBackdrop) modalBackdrop.classList.remove('active');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('.open-modal-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const projectId = btn.getAttribute('data-project');
      openProjectModal(projectId);
    });
  });

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener('click', closeProjectModal);
  }

  if (modalBackdrop) {
    modalBackdrop.addEventListener('click', (e) => {
      if (e.target === modalBackdrop) {
        closeProjectModal();
      }
    });
  }

  // Close on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeProjectModal();
      closeSidebar();
    }
  });

  // --------------------------------------------------------------------------
  // 10. Interactive Contact Form Handler
  // --------------------------------------------------------------------------
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('form-name').value.trim();
      const email = document.getElementById('form-email').value.trim();
      const subject = document.getElementById('form-subject').value.trim();
      const message = document.getElementById('form-message').value.trim();

      if (!name || !email || !subject || !message) {
        showToast('Please fill in all required fields.', 'bi-exclamation-circle-fill');
        return;
      }

      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const originalText = submitBtn.innerHTML;
      submitBtn.innerHTML = '<i class="bi bi-hourglass-split"></i> Sending...';
      submitBtn.disabled = true;

      // Construct mailto link as fallback
      const mailtoUrl = `mailto:sakshishirdhonkar@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`)}`;

      setTimeout(() => {
        submitBtn.innerHTML = '<i class="bi bi-check2-circle"></i> Message Sent!';
        showToast('Thank you! Opening your email client to deliver message.', 'bi-envelope-check-fill');
        
        // Open user's default email client
        window.location.href = mailtoUrl;

        setTimeout(() => {
          contactForm.reset();
          submitBtn.innerHTML = originalText;
          submitBtn.disabled = false;
        }, 3000);
      }, 1000);
    });
  }

  // --------------------------------------------------------------------------
  // 11. Toast Notifications Utility
  // --------------------------------------------------------------------------
  function showToast(message, iconClass = 'bi-info-circle-fill') {
    let toastContainer = document.querySelector('.toast-container');
    if (!toastContainer) {
      toastContainer = document.createElement('div');
      toastContainer.className = 'toast-container';
      document.body.appendChild(toastContainer);
    }

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `
      <i class="bi ${iconClass} toast-icon"></i>
      <span>${message}</span>
    `;

    toastContainer.appendChild(toast);

    setTimeout(() => {
      toast.classList.add('show');
    }, 100);

    setTimeout(() => {
      toast.classList.remove('show');
      setTimeout(() => {
        toast.remove();
      }, 400);
    }, 3500);
  }
});
