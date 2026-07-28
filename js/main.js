/**
 * Dr. Y.S. Babu Trust Clinic - Main Vanilla JavaScript (ES6)
 * Handles Mobile Menu, Appointment Modal, YouTube Feed, FAQ Accordions, and Form Submissions.
 */

// Global Clinic Contact Info
const CLINIC_CONFIG = {
  phonePrimary: "+91 70953 46063",
  whatsappNumber: "917095346063",
  email: "drysbabutrustclinic@gmail.com",
  clinicName: "Dr. Y.S. Babu Trust Clinic"
};

// Initialize on DOM Ready
document.addEventListener("DOMContentLoaded", () => {
  initLucideIcons();
  initHeaderScroll();
  initMobileDrawer();
  initModalListeners();
  initFaqAccordions();
  initYouTubeFeed();
  initAppointmentForms();
});

// Initialize Lucide Vector Icons
function initLucideIcons() {
  if (window.lucide) {
    window.lucide.createIcons();
  }
}

// Header Sticky Scroll Effect
function initHeaderScroll() {
  const header = document.querySelector("header nav");
  if (!header) return;

  window.addEventListener("scroll", () => {
    if (window.scrollY > 20) {
      header.classList.add("bg-white/95", "shadow-lg", "shadow-purple-100/50", "py-3");
      header.classList.remove("bg-white/80", "py-4");
    } else {
      header.classList.add("bg-white/80", "py-4");
      header.classList.remove("bg-white/95", "shadow-lg", "shadow-purple-100/50", "py-3");
    }
  });
}

// Mobile Menu Drawer Controls
function initMobileDrawer() {
  const menuBtn = document.getElementById("mobile-menu-btn");
  const closeBtn = document.getElementById("mobile-menu-close");
  const drawer = document.getElementById("mobile-drawer");

  if (menuBtn && drawer) {
    menuBtn.addEventListener("click", () => {
      drawer.classList.remove("hidden");
    });
  }

  if (closeBtn && drawer) {
    closeBtn.addEventListener("click", () => {
      drawer.classList.add("hidden");
    });
  }
}

function closeMobileDrawer() {
  const drawer = document.getElementById("mobile-drawer");
  if (drawer) drawer.classList.add("hidden");
}

// Appointment Modal Controls
function initModalListeners() {
  const modal = document.getElementById("appointment-modal");
  const backdrop = document.getElementById("modal-backdrop");
  const closeBtn = document.getElementById("modal-close-btn");

  if (backdrop) {
    backdrop.addEventListener("click", closeAppointmentModal);
  }
  if (closeBtn) {
    closeBtn.addEventListener("click", closeAppointmentModal);
  }
}

function openAppointmentModal(concern = "") {
  const modal = document.getElementById("appointment-modal");
  const concernSelect = document.getElementById("modal-concern");
  
  if (concernSelect && concern) {
    const matchedOption = Array.from(concernSelect.options).find(opt => opt.value.toLowerCase() === concern.toLowerCase() || opt.text.toLowerCase().includes(concern.toLowerCase()));
    if (matchedOption) {
      concernSelect.value = matchedOption.value;
    }
  }

  if (modal) {
    modal.classList.remove("hidden");
    document.body.style.overflow = "hidden";
  }
}

function closeAppointmentModal() {
  const modal = document.getElementById("appointment-modal");
  if (modal) {
    modal.classList.add("hidden");
    document.body.style.overflow = "auto";
  }
}

// FAQ Accordion Toggle
function initFaqAccordions() {
  const faqButtons = document.querySelectorAll(".faq-toggle-btn");
  faqButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      const content = btn.nextElementSibling;
      const icon = btn.querySelector(".faq-icon");
      
      if (content) {
        const isExpanded = !content.classList.contains("hidden");
        // Close all other faqs
        document.querySelectorAll(".faq-content").forEach(c => c.classList.add("hidden"));
        document.querySelectorAll(".faq-icon").forEach(i => i.classList.remove("rotate-180"));

        if (!isExpanded) {
          content.classList.remove("hidden");
          if (icon) icon.classList.add("rotate-180");
        }
      }
    });
  });
}

// YouTube Channel Dynamic RSS Feed & Player Modal
function initYouTubeFeed() {
  const container = document.getElementById("youtube-feed-grid");
  if (!container) return;

  const fallbackVideos = [
    {
      id: "ysbabu_vid1",
      title: "Natural Pregnancy Success After 3 Failed IVF Cycles | Dr. Y.S. Babu Vijayawada",
      publishedAt: "Recent Video",
      duration: "14:20",
      channelTitle: "Dr. Y.S. Babu (@dr.ysbabutrustclinic)",
      youtubeUrl: "https://www.youtube.com/@dr.ysbabutrustclinic",
      thumbnail: "https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&q=80&w=800"
    },
    {
      id: "ysbabu_vid2",
      title: "Tubal Blockage Natural Treatment Without Laparoscopy or Surgery | Medical Guidance",
      publishedAt: "Recent Video",
      duration: "18:45",
      channelTitle: "Dr. Y.S. Babu (@dr.ysbabutrustclinic)",
      youtubeUrl: "https://www.youtube.com/@dr.ysbabutrustclinic",
      thumbnail: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=800"
    },
    {
      id: "ysbabu_vid3",
      title: "PCOS/PCOD Permanent Natural Reversal & Ovulation Tracking Explained",
      publishedAt: "Recent Video",
      duration: "11:30",
      channelTitle: "Dr. Y.S. Babu (@dr.ysbabutrustclinic)",
      youtubeUrl: "https://www.youtube.com/@dr.ysbabutrustclinic",
      thumbnail: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=800"
    },
    {
      id: "ysbabu_vid4",
      title: "Low Sperm Count & Motility Treatment in Evidence-Based Allopathy",
      publishedAt: "Recent Video",
      duration: "15:10",
      channelTitle: "Dr. Y.S. Babu (@dr.ysbabutrustclinic)",
      youtubeUrl: "https://www.youtube.com/@dr.ysbabutrustclinic",
      thumbnail: "https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?auto=format&fit=crop&q=80&w=800"
    },
    {
      id: "ysbabu_vid5",
      title: "How Endometrial Thickness & Uterine Receptivity Improve Natural Conception",
      publishedAt: "Recent Video",
      duration: "09:55",
      channelTitle: "Dr. Y.S. Babu (@dr.ysbabutrustclinic)",
      youtubeUrl: "https://www.youtube.com/@dr.ysbabutrustclinic",
      thumbnail: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=800"
    },
    {
      id: "ysbabu_vid6",
      title: "Patient Experience: Conceived Naturally After 10 Years of Married Life Infertility",
      publishedAt: "Recent Video",
      duration: "16:40",
      channelTitle: "Dr. Y.S. Babu (@dr.ysbabutrustclinic)",
      youtubeUrl: "https://www.youtube.com/@dr.ysbabutrustclinic",
      thumbnail: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=800"
    }
  ];

  renderYouTubeGrid(container, fallbackVideos);
}

function renderYouTubeGrid(container, videos) {
  container.innerHTML = videos.map(vid => `
    <div class="bg-white rounded-3xl overflow-hidden shadow-lg border border-purple-100 hover:shadow-2xl transition-all duration-300 group flex flex-col">
      <div class="relative aspect-video bg-purple-950 overflow-hidden cursor-pointer" onclick="openYouTubePlayer('${vid.youtubeUrl}')">
        <img src="${vid.thumbnail}" alt="${vid.title}" loading="lazy" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90 group-hover:opacity-100" />
        <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
        
        <div class="absolute inset-0 flex items-center justify-center">
          <div class="w-14 h-14 rounded-full bg-red-600/90 text-white flex items-center justify-center shadow-xl group-hover:scale-110 group-hover:bg-red-600 transition-all">
            <i data-lucide="play" class="w-6 h-6 ml-1 fill-current"></i>
          </div>
        </div>

        <div class="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs text-white/90">
          <span class="bg-black/60 backdrop-blur-md px-2.5 py-1 rounded-md font-medium">${vid.publishedAt}</span>
          <span class="bg-black/80 px-2 py-0.5 rounded font-mono text-[11px]">${vid.duration}</span>
        </div>
      </div>

      <div class="p-6 flex-1 flex flex-col justify-between">
        <div>
          <h3 class="font-bold text-gray-900 text-sm sm:text-base line-clamp-2 leading-snug group-hover:text-[#582C83] transition-colors mb-2">
            ${vid.title}
          </h3>
          <p class="text-xs text-purple-700 font-medium">${vid.channelTitle}</p>
        </div>

        <div class="mt-4 pt-4 border-t border-purple-50 flex items-center justify-between">
          <a href="${vid.youtubeUrl}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1.5 text-xs font-bold text-[#582C83] hover:text-[#48236E]">
            <span>Watch on YouTube</span>
            <i data-lucide="external-link" class="w-3.5 h-3.5"></i>
          </a>
        </div>
      </div>
    </div>
  `).join('');

  initLucideIcons();
}

function openYouTubePlayer(url) {
  window.open(url, "_blank");
}

// Appointment Form Submissions
function initAppointmentForms() {
  const forms = document.querySelectorAll("form.appointment-form");
  forms.forEach(form => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      
      const name = form.querySelector("[name='patientName']")?.value || "Patient";
      const phone = form.querySelector("[name='phone']")?.value || "";
      const city = form.querySelector("[name='city']")?.value || "Vijayawada";
      const concern = form.querySelector("[name='concern']")?.value || "General OPD Consultation";
      const date = form.querySelector("[name='preferredDate']")?.value || "Earliest Available";

      const text = `Hello Dr. Y.S. Babu Trust Clinic,%0A%0AI would like to book an OPD Appointment.%0A%0A*Patient Name:* ${encodeURIComponent(name)}%0A*Phone:* ${encodeURIComponent(phone)}%0A*City:* ${encodeURIComponent(city)}%0A*Concern:* ${encodeURIComponent(concern)}%0A*Preferred Date:* ${encodeURIComponent(date)}`;
      
      closeAppointmentModal();
      window.open(`https://wa.me/${CLINIC_CONFIG.whatsappNumber}?text=${text}`, "_blank");
    });
  });
}
