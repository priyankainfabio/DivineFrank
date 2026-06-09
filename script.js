const header = document.querySelector(".site-header");
const menuToggle = document.querySelector(".menu-toggle");
const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

function setHeaderState() {
  if (!header) return;
  header.classList.toggle("is-scrolled", window.scrollY > 18);
}

setHeaderState();
window.addEventListener("scroll", setHeaderState, { passive: true });

if (menuToggle) {
  menuToggle.addEventListener("click", () => {
    document.body.classList.toggle("nav-open");
    menuToggle.setAttribute("aria-expanded", document.body.classList.contains("nav-open"));
  });
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    filterButtons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    projectCards.forEach((card) => {
      const show = filter === "all" || card.dataset.category === filter;
      card.style.display = show ? "" : "none";
    });
  });
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.16 }
);

document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

const counters = document.querySelectorAll("[data-count]");
const countObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const counter = entry.target;
      const target = Number(counter.dataset.count || 0);
      const suffix = counter.dataset.suffix || "";
      const duration = 1400;
      const start = performance.now();

      function tick(now) {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        counter.textContent = `${Math.round(target * eased)}${suffix}`;
        if (progress < 1) requestAnimationFrame(tick);
      }

      requestAnimationFrame(tick);
      countObserver.unobserve(counter);
    });
  },
  { threshold: 0.35 }
);

counters.forEach((counter) => countObserver.observe(counter));

const testimonialCards = document.querySelectorAll(".testimonial-card");
const testimonialButtons = document.querySelectorAll(".testimonial-arrow");
const testimonialDots = document.querySelectorAll(".testimonial-dots span");
const testimonialReviews = [
  {
    quote: "Divine Frank Realty helped us secure a beautiful farmhouse in Chattarpur that was never listed anywhere. Their knowledge, network and approach are second to none.",
    initials: "RM",
    name: "Rohit Malhotra",
    location: "Gurgaon",
  },
  {
    quote: "From shortlisting to legal verification and final possession, Aman and his team handled everything seamlessly. Highly professional and extremely trustworthy.",
    initials: "NM",
    name: "Neha & Arjun Mehta",
    location: "South Delhi",
  },
  {
    quote: "We were looking for a peaceful weekend home for our family, and Divine Frank Realty found us the perfect estate. The entire experience was exceptional.",
    initials: "VS",
    name: "Vikram Singh",
    location: "Noida",
  },
  {
    quote: "Their understanding of the South Delhi farm belt saved us months of searching. Every option shown to us was relevant, verified and thoughtfully curated.",
    initials: "AK",
    name: "Ananya Khanna",
    location: "New Delhi",
  },
  {
    quote: "The team gave us clear advice, realistic pricing and complete confidence during documentation. It felt like working with advisors, not brokers.",
    initials: "RS",
    name: "Raghav Sharma",
    location: "Chattarpur",
  },
  {
    quote: "Divine Frank Realty handled our farmhouse sale with discretion and precision. Their buyer network and negotiation support made all the difference.",
    initials: "MG",
    name: "Meera Gupta",
    location: "South Delhi",
  },
];

let testimonialIndex = 0;

function renderTestimonials() {
  if (!testimonialCards.length) return;
  testimonialCards.forEach((card, offset) => {
    const review = testimonialReviews[(testimonialIndex + offset) % testimonialReviews.length];
    card.innerHTML = `
      <span class="quote-mark">"</span>
      <p>${review.quote}</p>
      <div class="client"><span>${review.initials}</span><div><strong>${review.name}</strong><small>${review.location}</small></div></div>
    `;
  });

  testimonialDots.forEach((dot, index) => {
    dot.classList.toggle("active", index === Math.floor(testimonialIndex / 3) % testimonialDots.length);
  });
}

testimonialButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const isPrevious = button.getAttribute("aria-label")?.toLowerCase().includes("previous");
    testimonialIndex = (testimonialIndex + (isPrevious ? -3 : 3) + testimonialReviews.length) % testimonialReviews.length;
    renderTestimonials();
  });
});

renderTestimonials();

document.querySelectorAll("form").forEach((form) => {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const status = form.querySelector("[data-form-status]");
    if (status) status.textContent = "Thank you. Divine Frank Realty will contact you shortly.";
    form.reset();
  });
});
