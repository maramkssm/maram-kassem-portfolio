/**
 * Maram Kassem — Luxury Editorial AI Portfolio
 * TypeScript native DOM interactions, modal controllers, and navigation logic
 */

import './index.css';

interface ProjectDetail {
  id: string;
  number: string;
  kicker: string;
  title: string;
  image: string;
  repoUrl: string;
  description: string;
  context: string;
  methodology: string[];
  technologies: string[];
  keyOutcomes: string;
}

const projectsData: Record<string, ProjectDetail> = {
  ecobuild: {
    id: 'ecobuild',
    number: '01',
    kicker: 'Computer Vision · YOLO11n & FastAPI',
    title: 'EcoBuild AI',
    image: '/src/assets/images/project_ecobuild_ai_1793297889218.jpg',
    repoUrl: 'https://github.com/maramkssm/Ecobuild-IA',
    description: 'Functional prototype (V0) for construction and demolition waste identification and valorization decision support, combining an Ultralytics YOLO11n object-detection model with a rule-based recommendation module in a browser dashboard.',
    context: 'Developed on GitHub (maramkssm/Ecobuild-IA) to explore how computer vision and explicit decision rules can support construction-waste sorting, reuse, and recovery workflows.',
    methodology: [
      'Image upload and visual detection of construction-waste categories with bounding boxes, predicted classes, and confidence scores.',
      'Ultralytics YOLO11n inference served via a Python FastAPI backend to an interactive JavaScript/HTML/CSS browser dashboard.',
      'Manual class review, false-positive marking, and user-entered material assessments for transparent conditional reuse and recycling suggestions.',
      'Browser-persisted analysis history with filtering, comparison, and dashboard visualizations.'
    ],
    technologies: ['Python', 'YOLO11n', 'FastAPI', 'JavaScript', 'HTML', 'CSS'],
    keyOutcomes: 'Demonstrates an end-to-end computer vision and decision-support prototype helping distinguish reusable structural waste from aggregate recycling streams.'
  },
  glowmetrics: {
    id: 'glowmetrics',
    number: '02',
    kicker: 'Exploratory Data Analysis · Streamlit & Plotly',
    title: 'GlowMetrics — Sephora Dataset Analysis',
    image: '/src/assets/images/project_glowmetrics_1796926635161.jpg',
    repoUrl: 'https://github.com/maramkssm/Glow-Metrics-Data-Analysis',
    description: 'Interactive exploratory data analysis project built around the Sephora product dataset, comparing Skincare and Makeup catalogs across pricing, brands, ratings, ingredients, and product attributes.',
    context: 'Published on GitHub (maramkssm/Glow-Metrics-Data-Analysis) combining Jupyter Notebook exploration with a structured 9-tab Streamlit and Plotly analytics dashboard.',
    methodology: [
      'Exploratory analysis of price distributions, outlier detection, brand representation, and subcategory breakdowns.',
      'Correlation matrices and interactive scatter plots inspecting relationships between price, ratings, review counts, and user favorites.',
      'Ingredient frequency comparisons across Skincare and Makeup categories with interactive ingredient search.',
      'Shared category, brand, and USD price-range filters across seven analytical dashboard views.'
    ],
    technologies: ['Python', 'Jupyter Notebook', 'Streamlit', 'Pandas', 'NumPy', 'Plotly'],
    keyOutcomes: 'Delivered a reproducible data analysis workflow and multi-view interactive dashboard translating complex catalog attributes into clear visual insights.'
  },
  namib: {
    id: 'namib',
    number: '03',
    kicker: 'Nuit de l\'Info 2026 · Progressive Web App',
    title: 'Namib — Field Companion',
    image: '/src/assets/images/project_namib_1796926636061.jpg',
    repoUrl: 'https://github.com/maramkssm/Nuit-de-l-info-2026',
    description: 'Mobile-first digital field companion built for the Nuit de l\'Info 2026 challenge to prepare and monitor expeditions in isolated environments.',
    context: 'Published on GitHub (maramkssm/Nuit-de-l-info-2026) integrating mission preparation, orientation, hydration tracking, GPS monitoring, weather views, and offline capabilities in a responsive web simulation.',
    methodology: [
      'Responsive mobile-first interface built with semantic HTML, custom styling, and native browser APIs.',
      'Offline-ready Progressive Web App setup using a web app manifest and custom Service Worker.',
      'Modular interactive views covering vigilance cockpit, compass & camp return, GPS route tracking, weather forecasts, and SOS preparedness.',
      'Lightweight Node.js server setup (server.mjs) for local and cross-device preview.'
    ],
    technologies: ['HTML', 'CSS', 'JavaScript', 'PWA', 'Service Worker', 'Node.js'],
    keyOutcomes: 'Delivered a cohesive, resilient multi-module web application designed for both desktop and mobile screens with offline support.'
  }
};

document.addEventListener('DOMContentLoaded', () => {
  // Mobile drawer controls
  const menuBtn = document.getElementById('mobile-menu-toggle');
  const drawer = document.getElementById('mobile-drawer');
  const drawerLinks = document.querySelectorAll('.mobile-drawer-link');

  if (menuBtn && drawer) {
    menuBtn.addEventListener('click', () => {
      const isOpen = drawer.classList.contains('open');
      if (isOpen) {
        drawer.classList.remove('open');
        menuBtn.setAttribute('aria-expanded', 'false');
      } else {
        drawer.classList.add('open');
        menuBtn.setAttribute('aria-expanded', 'true');
      }
    });

    drawerLinks.forEach(link => {
      link.addEventListener('click', () => {
        drawer.classList.remove('open');
        menuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Active section indicator in navigation
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll<HTMLAnchorElement>('.nav-link');

  const observerOptions: IntersectionObserverInit = {
    root: null,
    rootMargin: '-20% 0px -70% 0px',
    threshold: 0
  };

  const navObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          } else {
            link.classList.remove('active');
          }
        });
      }
    });
  }, observerOptions);

  sections.forEach(section => navObserver.observe(section));

  // Modal Dialog Controller
  const modalBackdrop = document.getElementById('project-modal');
  const modalCloseBtn = document.getElementById('modal-close-button');
  const modalNumber = document.getElementById('modal-project-number');
  const modalKicker = document.getElementById('modal-project-kicker');
  const modalTitle = document.getElementById('modal-project-title');
  const modalImage = document.getElementById('modal-project-image') as HTMLImageElement | null;
  const modalDesc = document.getElementById('modal-project-desc');
  const modalContext = document.getElementById('modal-project-context');
  const modalMethodology = document.getElementById('modal-project-methodology');
  const modalOutcomes = document.getElementById('modal-project-outcomes');
  const modalTags = document.getElementById('modal-project-tags');
  const modalGithub = document.getElementById('modal-project-github') as HTMLAnchorElement | null;

  function openProjectModal(projectId: string) {
    const data = projectsData[projectId];
    if (!data || !modalBackdrop) return;

    if (modalNumber) modalNumber.textContent = `${data.number} · CASE STUDY`;
    if (modalKicker) modalKicker.textContent = data.kicker;
    if (modalTitle) modalTitle.textContent = data.title;
    if (modalImage) {
      modalImage.src = data.image;
      modalImage.alt = `${data.title} preview illustration`;
    }
    if (modalDesc) modalDesc.textContent = data.description;
    if (modalContext) modalContext.textContent = data.context;

    if (modalMethodology) {
      modalMethodology.innerHTML = '';
      data.methodology.forEach(step => {
        const li = document.createElement('li');
        li.textContent = step;
        li.style.marginBottom = '0.4rem';
        modalMethodology.appendChild(li);
      });
    }

    if (modalOutcomes) modalOutcomes.textContent = data.keyOutcomes;

    if (modalTags) {
      modalTags.innerHTML = '';
      data.technologies.forEach(tech => {
        const tag = document.createElement('span');
        tag.className = 'modal-tag';
        tag.textContent = tech;
        modalTags.appendChild(tag);
      });
    }

    if (modalGithub) {
      modalGithub.href = data.repoUrl;
    }

    modalBackdrop.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeProjectModal() {
    if (!modalBackdrop) return;
    modalBackdrop.classList.remove('active');
    document.body.style.overflow = '';
  }

  // Bind project cards
  const projectCards = document.querySelectorAll<HTMLElement>('.project-card');
  projectCards.forEach(card => {
    card.addEventListener('click', (e) => {
      // Don't trigger if clicked directly on an external anchor
      const target = e.target as HTMLElement;
      if (target.closest('a[target="_blank"]')) return;

      const projectId = card.dataset.project;
      if (projectId) {
        openProjectModal(projectId);
      }
    });

    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        const projectId = card.dataset.project;
        if (projectId) {
          openProjectModal(projectId);
        }
      }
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

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalBackdrop?.classList.contains('active')) {
      closeProjectModal();
    }
  });

  // Copy email affordance
  const copyEmailBtn = document.getElementById('copy-email-button');
  const toast = document.getElementById('editorial-toast');

  if (copyEmailBtn && toast) {
    copyEmailBtn.addEventListener('click', async (e) => {
      e.preventDefault();
      const email = 'kassem.maram@outlook.com';
      try {
        await navigator.clipboard.writeText(email);
        toast.textContent = 'Email address copied to clipboard';
        toast.classList.add('show');
        setTimeout(() => {
          toast.classList.remove('show');
        }, 3200);
      } catch (err) {
        // Fallback for browsers with restricted clipboard
        window.location.href = `mailto:${email}`;
      }
    });
  }

  // Back to top button
  const backToTopBtn = document.getElementById('back-to-top');
  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }
});
