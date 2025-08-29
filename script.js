// Smooth scroll highlight for navbar
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {
  let current = "";

  sections.forEach(section => {
    const sectionTop = section.offsetTop - 60;
    if (pageYOffset >= sectionTop) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach(link => {
    link.classList.remove("active");
    if (link.getAttribute("href").includes(current)) {
      link.classList.add("active");
    }
  });
});

// Typing effect for roles
const roles = [
  "I am a Student",
  "Full Stack Developer",
  "Guitarist",
  "Drummer",
  "Tech Enthusiast"
];
const typedText = document.querySelector('.typed-text');
const cursor = document.querySelector('.typed-cursor');
let roleIndex = 0;
let charIndex = 0;
let typing = true;

function typeRole() {
  if (!typedText) return;
  if (typing) {
    if (charIndex < roles[roleIndex].length) {
      typedText.textContent += roles[roleIndex][charIndex];
      charIndex++;
      setTimeout(typeRole, 80);
    } else {
      typing = false;
      setTimeout(typeRole, 1200);
    }
  } else {
    if (charIndex > 0) {
      typedText.textContent = roles[roleIndex].substring(0, charIndex - 1);
      charIndex--;
      setTimeout(typeRole, 40);
    } else {
      typing = true;
      roleIndex = (roleIndex + 1) % roles.length;
      setTimeout(typeRole, 400);
    }
  }
}

// Multi-language "Hello" typing effect
const helloLanguages = [
  "नमस्ते,",      // Hindi
  "নমস্কার,",      // Bengali
  "Hello,",       // English
  "Hola,",        // Spanish
  "سلام,",        // Urdu
  "こんにちは、"   // Japanese
];
const helloElem = document.getElementById('hello-multilang');
let helloIndex = 0;
let helloChar = 0;
let helloTyping = true;

function typeHello() {
  if (!helloElem) return;
  if (helloTyping) {
    if (helloChar < helloLanguages[helloIndex].length) {
      helloElem.textContent += helloLanguages[helloIndex][helloChar];
      helloChar++;
      setTimeout(typeHello, 100);
    } else {
      helloTyping = false;
      setTimeout(typeHello, 1200);
    }
  } else {
    if (helloChar > 0) {
      helloElem.textContent = helloLanguages[helloIndex].substring(0, helloChar - 1);
      helloChar--;
      setTimeout(typeHello, 40);
    } else {
      helloTyping = true;
      helloIndex = (helloIndex + 1) % helloLanguages.length;
      setTimeout(typeHello, 400);
    }
  }
}

// Fast typewriter effect for About Me paragraph
const aboutText = `Prasit Kumar Chakraborty is a passionate and motivated Information Technology student at Techno International New Town, specializing in the Department of Information Technology. With a strong academic foundation and curiosity for problem-solving, Prasit thrives on exploring how technology can be applied to solve real-world challenges. His journey in IT is guided by a continuous desire to learn, adapt, and innovate.

He has developed practical skills across multiple domains, including C/C++, Java, Python, HTML, CSS, JavaScript, SQL, and Git/GitHub, which form the backbone of his projects and personal explorations. From building web applications like expense trackers and portfolio websites to contributing to impactful ideas such as Women Safety Analytics, Prasit blends technical knowledge with creativity to design solutions that are not only functional but also user-friendly.

Beyond technical expertise, Prasit values collaboration, leadership, and effective communication. He enjoys working in team environments—whether it’s during hackathons, coding competitions, or academic projects—where ideas are shared, challenges are tackled collectively, and innovation comes to life. His interest extends toward emerging fields like artificial intelligence, machine learning, data analytics, and cybersecurity, where he aspires to grow his expertise further.

Prasit’s vision is to establish himself as a versatile IT professional capable of contributing to multinational companies (MNCs) and large-scale projects, while continuously enhancing his skills and knowledge. He is driven by the belief that technology, when used responsibly, has the power to bring meaningful change to society.

Outside academics, Prasit enjoys exploring new technologies, participating in coding challenges, and collaborating with peers on creative ideas. His combination of technical know-how, curiosity, and determination makes him an aspiring technologist ready to take on challenges and shape his career in the ever-evolving IT industry.`;

const aboutTypeElem = document.getElementById('about-type');
let aboutChar = 0;

function typeAbout() {
  if (!aboutTypeElem) return;
  if (aboutChar < aboutText.length) {
    aboutTypeElem.textContent += aboutText[aboutChar];
    aboutChar++;
    setTimeout(typeAbout, 12); // Fast typing speed
  }
}

window.addEventListener('DOMContentLoaded', () => {
  document.body.style.opacity = '1';
  typeHello();
  typeRole();
  typeAbout();
});

// About section transition on scroll
function revealAboutSection() {
  const aboutText = document.querySelector('.about-text');
  const aboutPhoto = document.querySelector('.about-photo');
  const aboutSection = document.querySelector('.about-section');
  if (!aboutText || !aboutPhoto || !aboutSection) return;

  const rect = aboutSection.getBoundingClientRect();
  const windowHeight = window.innerHeight || document.documentElement.clientHeight;

  if (rect.top < windowHeight - 100) {
    aboutText.classList.add('visible');
    aboutPhoto.classList.add('visible');
    window.removeEventListener('scroll', revealAboutSection);
  }
}

window.addEventListener('scroll', revealAboutSection);
window.addEventListener('DOMContentLoaded', revealAboutSection);

// Education section transition on scroll
function revealEducationSection() {
  const educationSection = document.querySelector('#education');
  const educationCards = document.querySelectorAll('.education-card');

  if (!educationSection || educationCards.length === 0) return;

  const rect = educationSection.getBoundingClientRect();
  const windowHeight = window.innerHeight || document.documentElement.clientHeight;

  if (rect.top < windowHeight - 150) { // Adjust offset as needed
    educationCards.forEach((card, index) => {
      setTimeout(() => {
        card.style.opacity = '1';
        card.style.transform = 'translateY(0)';
      }, index * 100); // Stagger animation
    });
    window.removeEventListener('scroll', revealEducationSection);
  }
}

window.addEventListener('scroll', revealEducationSection);
window.addEventListener('DOMContentLoaded', revealEducationSection);

// Skill progress circle animation on scroll
function animateSkillProgress() {
  const skillsSection = document.querySelector('#skills');
  const skillBoxes = document.querySelectorAll('.skill-box[data-progress]');

  if (!skillsSection || skillBoxes.length === 0) return;

  const rect = skillsSection.getBoundingClientRect();
  const windowHeight = window.innerHeight || document.documentElement.clientHeight;

  if (rect.top < windowHeight - 150) { // Trigger animation when section is in view
    skillBoxes.forEach(skillBox => {
      let percent = parseInt(skillBox.getAttribute("data-progress"));
      let progressCircle = skillBox.querySelector(".progress");
      let percentText = skillBox.querySelector(".percent");
      let radius = progressCircle.r.baseVal.value;
      let circumference = 2 * Math.PI * radius;

      progressCircle.style.strokeDasharray = circumference;
      progressCircle.style.strokeDashoffset = circumference;
      
      // Animate progress
      setTimeout(() => {
        progressCircle.style.strokeDashoffset = circumference - (percent / 100) * circumference;
      }, 300); // Small delay for visual effect

      // Animate percentage text
      let currentPercent = 0;
      const updatePercentText = setInterval(() => {
        if (currentPercent === percent) {
          clearInterval(updatePercentText);
        } else {
          currentPercent++;
          percentText.textContent = `${currentPercent}%`;
        }
      }, 20); // Adjust speed of text animation
    });
    window.removeEventListener('scroll', animateSkillProgress);
  }
}

window.addEventListener('scroll', animateSkillProgress);
window.addEventListener('DOMContentLoaded', animateSkillProgress);

// Hide loading overlay after page load
window.addEventListener('load', () => {
  const loadingOverlay = document.getElementById('loading-overlay');
  if (loadingOverlay) {
    loadingOverlay.style.opacity = '0';
    setTimeout(() => {
      loadingOverlay.style.display = 'none';
    }, 500); // Match CSS transition duration
  }
});

document.querySelectorAll(".progress-circle").forEach(circle => {
  let percent = circle.getAttribute("data-progress");
  let progressCircle = circle.querySelector(".progress");
  let radius = progressCircle.r.baseVal.value;
  let circumference = 2 * Math.PI * radius;

  progressCircle.style.strokeDasharray = circumference;
  progressCircle.style.strokeDashoffset = circumference;
  

  // Animate progress
  setTimeout(() => {
    progressCircle.style.strokeDashoffset = circumference - (percent / 100) * circumference;
  }, 300);
});

