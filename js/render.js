
const PROFILE_JSON_PATH = "data/profile.json";

async function getProfileData() {
  const res = await fetch(PROFILE_JSON_PATH);

  if (!res.ok) {
    throw new Error(`Failed to fetch ${PROFILE_JSON_PATH}: ${res.status}`);
  }

  return res.json();
}

function renderLogoBox(logoUrl, altText, fallbackText, isSmallBadge = false) {
  const fallbackClass = isSmallBadge
    ? "w-full h-full flex items-center justify-center text-[10px] font-bold text-black bg-gray-100 rounded"
    : "w-full h-full flex items-center justify-center text-xs font-semibold text-gray-400";

  if (!logoUrl) {
    return `<div class="${fallbackClass}">${fallbackText || "N/A"}</div>`;
  }

  return `
    <img
      src="${logoUrl}"
      alt="${altText}"
      class="w-full h-full object-contain"
      onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';"
    />
    <div class="${fallbackClass}" style="display:none;">${fallbackText || "N/A"}</div>
  `;
}

function renderCredentialCard(item, rightBadgeText) {
  return `
    <div class="bg-white/95 backdrop-blur-md p-6 sm:p-8 rounded-3xl shadow-sm border border-gray-200/60">
      <div class="flex items-start gap-4">
        <div class="w-12 h-12 rounded-2xl bg-gray-100 border border-gray-200 flex-shrink-0 flex items-center justify-center overflow-hidden p-2">
          ${renderLogoBox(item.logo, `${item.issuer} Logo`, item.fallback, !item.logo)}
        </div>

        <div class="flex-1">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-1">
            <h3 class="text-lg font-semibold text-black">${item.title}</h3>

            ${
              rightBadgeText
                ? `<span class="text-[11px] font-light text-[#777777] bg-gray-100 px-2.5 py-0.5 rounded-full w-fit">${rightBadgeText}</span>`
                : ""
            }
          </div>

          <p class="text-xs font-medium text-[#444444] mb-2">${item.issuer}</p>

          ${
            item.description
              ? `<p class="text-xs text-[#555555] font-light leading-relaxed">${item.description}</p>`
              : ""
          }

          ${
            item.skills
              ? `<p class="text-[11px] text-[#666666] font-light mt-1"><strong class="font-medium text-black">Skills:</strong> ${item.skills}</p>`
              : ""
          }
        </div>
      </div>
    </div>
  `;
}

function renderCertifications(items, containerId) {
  const el = document.getElementById(containerId);
  if (!el || !Array.isArray(items)) return;

  el.innerHTML = items.map((cert) => renderCredentialCard(cert, cert.date)).join("");
}

function renderBadges(items, containerId) {
  const el = document.getElementById(containerId);
  if (!el || !Array.isArray(items)) return;

  el.innerHTML = items.map((badge) => renderCredentialCard(badge, badge.tag)).join("");
}

function renderEducation(items, containerId) {
  const el = document.getElementById(containerId);
  if (!el || !Array.isArray(items)) return;

  el.innerHTML = items.map((edu) => {
    const courseworkHtml =
      Array.isArray(edu.coursework) && edu.coursework.length > 0
        ? `
          <div class="border-t border-gray-100 pt-4 mt-6">
            <h3 class="section-title">Key Coursework & Academic Focus Areas</h3>
            <ul class="space-y-1.5 text-sm text-[#333333] font-light pl-4 list-disc">
              ${edu.coursework.map((course) => `<li>${course}</li>`).join("")}
            </ul>
          </div>
        `
        : "";

    return `
      <div class="bg-white/95 backdrop-blur-md p-8 sm:p-10 rounded-3xl shadow-sm border border-gray-200/60">
        <div class="flex items-start gap-4">
          <div class="w-14 h-14 rounded-2xl bg-gray-100 border border-gray-200 flex-shrink-0 flex items-center justify-center overflow-hidden">
            ${
              edu.logo
                ? `<img src="${edu.logo}" alt="${edu.institution} Logo" class="w-full h-full object-cover" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';" />
                   <div class="w-full h-full hidden items-center justify-center text-xs font-semibold text-gray-400">${edu.fallback || "EDU"}</div>`
                : `<div class="w-full h-full flex items-center justify-center text-xs font-semibold text-gray-400">${edu.fallback || "EDU"}</div>`
            }
          </div>

          <div class="flex-1">
            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-1">
              <h2 class="text-xl font-semibold text-black">${edu.institution}</h2>
              <span class="text-xs font-light text-[#777777] bg-gray-100 px-3 py-1 rounded-full w-fit">${edu.period}</span>
            </div>

            <p class="text-sm font-medium text-[#444444] mb-2">${edu.degree}</p>

            ${
              edu.activities
                ? `<p class="text-xs text-[#666666] font-light mb-4"><strong class="font-medium text-black">Activities and societies:</strong> ${edu.activities}</p>`
                : ""
            }

            ${
              edu.description
                ? `<p class="text-sm text-[#555555] font-light leading-relaxed">${edu.description}</p>`
                : ""
            }

            ${courseworkHtml}
          </div>
        </div>
      </div>
    `;
  }).join("");
}

function renderAboutProfile(profile) {
  if (!profile) return;

  const setText = (id, text) => {
    const el = document.getElementById(id);
    if (el && text !== undefined) el.textContent = text;
  };

  setText("about-role", profile.role);
  setText("about-headline", profile.headline);
  setText("about-company", profile.company);
  setText("about-location", profile.location);
  setText("about-summary", profile.summary);
  setText("about-education-summary", profile.educationSummary);
  setText("about-core-expertise", profile.coreExpertise);

  const imgEl = document.getElementById("about-profile-img");

  if (imgEl && profile.profileImage) {
    imgEl.src = profile.profileImage;
    imgEl.alt = profile.name || "Profile Photo";
  }

  const wallEl = document.getElementById("about-wallpaper");

  if (wallEl && profile.wallpaperImage) {
    wallEl.style.backgroundImage = `url("${profile.wallpaperImage}")`;
  }

  const philEl = document.getElementById("about-philosophy");

  if (philEl && profile.narrative?.philosophy) {
    philEl.innerHTML = profile.narrative.philosophy
      .map((p) => `<p class="text-sm text-[#555555] leading-relaxed font-light mb-3">${p}</p>`)
      .join("");
  }

  const techEl = document.getElementById("about-technical-range");

  if (techEl && profile.narrative?.technicalRange) {
    techEl.innerHTML = profile.narrative.technicalRange
      .map((item) => `<li><strong class="text-black font-medium">${item.label}:</strong> ${item.detail}</li>`)
      .join("");
  }

  const hobbiesEl = document.getElementById("about-hobbies");

  if (hobbiesEl && profile.narrative?.hobbies) {
    hobbiesEl.innerHTML = profile.narrative.hobbies
      .map((item) => `<li><strong class="text-black font-medium">${item.label}:</strong> ${item.detail}</li>`)
      .join("");
  }

  setText("about-closing", profile.narrative?.closing);
}

function renderExperience(jobs, containerId) {
  const el = document.getElementById(containerId);

  if (!el || !Array.isArray(jobs) || jobs.length === 0) return;

  const firstJob = jobs[0];
  const headerCompany = document.getElementById("job-header-company");

  if (headerCompany && firstJob.company) {
    headerCompany.textContent = `${firstJob.company}.`;
  }

  el.innerHTML = jobs.map((job) => {
    const respItems = (job.responsibilities || [])
      .map((r) => `<li><strong class="text-black font-medium">${r.title}:</strong> ${r.detail}</li>`)
      .join("");

    const stackBadges = (job.techStack || [])
      .map((tech) => `<span class="bg-gray-100 text-black px-3 py-1 rounded-lg text-xs font-medium border border-gray-200">${tech}</span>`)
      .join("");

    return `
      <div class="bg-white/85 backdrop-blur-md p-6 sm:p-8 rounded-3xl shadow-sm border border-gray-200/60 space-y-6">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-200 pb-6">
          <div>
            ${
              job.badge
                ? `<span class="text-xs font-semibold uppercase tracking-widest text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full inline-block mb-3">${job.badge}</span>`
                : ""
            }
            <h2 class="text-2xl sm:text-3xl font-semibold text-black">${job.role}</h2>
            <p class="text-base text-[#444444] font-medium mt-1">${job.company}</p>
          </div>

          <div class="text-left sm:text-right text-xs text-[#666666] space-y-1">
            ${job.location ? `<div><strong class="text-black font-medium">Location:</strong> ${job.location}</div>` : ""}
            ${job.focus ? `<div><strong class="text-black font-medium">Focus:</strong> ${job.focus}</div>` : ""}
          </div>
        </div>

        ${
          job.overview
            ? `<div>
                <h3 class="section-title text-base font-semibold">Role Overview</h3>
                <p class="text-sm text-[#555555] leading-relaxed font-light">${job.overview}</p>
              </div>`
            : ""
        }
      </div>

      <div class="space-y-8 bg-white/90 backdrop-blur-md p-8 sm:p-12 rounded-3xl shadow-sm border border-gray-200/60">
        ${
          respItems
            ? `<section>
                <h2 class="section-title text-lg font-semibold">Core Architectural Responsibilities</h2>
                ${
                  job.responsibilitiesIntro
                    ? `<p class="text-sm text-[#555555] leading-relaxed font-light mb-3">${job.responsibilitiesIntro}</p>`
                    : ""
                }
                <ul class="list-disc list-inside text-sm text-[#555555] font-light space-y-2 pl-2">${respItems}</ul>
              </section>`
            : ""
        }

        ${
          job.impact
            ? `<section>
                <h2 class="section-title text-lg font-semibold">Impact & Engineering Standards</h2>
                <p class="text-sm text-[#555555] leading-relaxed font-light mb-3">${job.impact}</p>
              </section>`
            : ""
        }

        ${
          stackBadges
            ? `<section>
                <h2 class="section-title text-lg font-semibold">Technology Stack Utilized</h2>
                <div class="flex flex-wrap gap-2 pt-2">${stackBadges}</div>
              </section>`
            : ""
        }
      </div>
    `;
  }).join("");
}

// ============================================================
// PROJECT RENDERING WITH IMPROVED VIDEO SUPPORT
// ============================================================

function renderProjects(projects, containerId) {
  const el = document.getElementById(containerId);

  if (!el || !Array.isArray(projects)) return;

  el.innerHTML = projects.map((proj) => {
    const spanClass = proj.fullWidth ? "lg:col-span-2" : "";
    const videoBoxClass = proj.rectVideo ? "video-container-rect" : "video-container";

    const highlightsHtml =
      proj.highlights && proj.highlights.length > 0
        ? `<div class="space-y-1 mb-4 text-xs text-[#555555] font-light">
            ${proj.highlightsTitle ? `<p class="font-medium text-black mb-1">${proj.highlightsTitle}</p>` : ""}
            ${proj.highlights.map((h) => `<p>• ${h}</p>`).join("")}
          </div>`
        : "";

    const bulletsHtml =
      proj.bullets && proj.bullets.length > 0
        ? `<ul class="space-y-2 mb-4 text-xs text-[#555555] font-light">
            ${proj.bullets.map((b) => `
              <li class="flex items-start gap-2">
                <span class="text-black font-bold">•</span>
                <span>${b}</span>
              </li>
            `).join("")}
          </ul>`
        : "";

    // Video rendering
    const videoHtml = proj.video
      ? `
        <div class="${videoBoxClass}">
          <video
            autoplay
            muted
            loop
            playsinline
            controls
            preload="metadata"
            class="w-full h-full object-cover"
            onerror="console.error('Video failed to load:', this.querySelector('source')?.src)"
          >
            <source src="${proj.video}" type="video/mp4">
            Your browser does not support MP4 videos.
          </video>
        </div>
      `
      : "";

    const buttons = [];

    if (proj.liveUrl) {
      buttons.push(`
        <a href="${proj.liveUrl}" target="_blank" rel="noopener noreferrer"
          class="inline-flex items-center gap-2 bg-black text-white px-4 py-2 rounded-full text-xs font-medium hover:bg-gray-800 transition-colors">
          Live Demo &rarr;
        </a>
      `);
    }

    if (proj.githubUrl) {
      buttons.push(`
        <a href="${proj.githubUrl}" target="_blank" rel="noopener noreferrer"
          class="inline-flex items-center gap-2 bg-gray-900 text-white px-4 py-2 rounded-full text-xs font-medium hover:bg-gray-800 transition-colors">
          View on GitHub &rarr;
        </a>
      `);
    }

    if (buttons.length === 0 && proj.statusText) {
      buttons.push(`
        <span class="inline-flex items-center gap-2 bg-gray-100 text-gray-700 px-4 py-2 rounded-full text-xs font-medium">
          ${proj.statusText}
        </span>
      `);
    }

    const actionHtml = buttons.length
      ? `<div class="flex flex-wrap gap-2">${buttons.join("")}</div>`
      : "";

    return `
      <div class="bg-white/95 backdrop-blur-md p-6 sm:p-8 rounded-3xl shadow-sm border border-gray-200/60 flex flex-col justify-between ${spanClass}">

        <div>
          ${videoHtml}

          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-2">
            <h2 class="text-xl font-semibold text-black">${proj.title}</h2>

            ${
              proj.period
                ? `<span class="text-xs font-light text-[#777777] bg-gray-100 px-3 py-1 rounded-full w-fit">${proj.period}</span>`
                : ""
            }
          </div>

          ${proj.subtitle ? `<p class="text-xs font-medium text-[#444444] mb-${proj.metaLine ? "1" : "3"}">${proj.subtitle}</p>` : ""}

          ${proj.metaLine ? `<p class="text-xs font-medium text-[#666666] mb-3">${proj.metaLine}</p>` : ""}

          ${
            proj.description
              ? `<p class="text-xs text-[#555555] font-light leading-relaxed mb-4">${proj.description}</p>`
              : ""
          }

          ${highlightsHtml}
          ${bulletsHtml}

          ${
            proj.techStackLabel
              ? `<p class="text-xs text-[#666666] font-light mb-2"><strong class="font-medium text-black">Tech Stack:</strong> ${proj.techStackLabel}</p>`
              : ""
          }

          ${
            proj.skills
              ? `<p class="text-xs text-[#666666] font-light mb-4"><strong class="font-medium text-black">Skills:</strong> ${proj.skills}</p>`
              : ""
          }
        </div>

        ${actionHtml ? `<div>${actionHtml}</div>` : ""}
      </div>
    `;
  }).join("");

  // Log video loading errors to help diagnose missing videos.
  el.querySelectorAll("video").forEach((video) => {
    video.addEventListener("error", () => {
      console.error("Project video error:", video.querySelector("source")?.src);
    });
  });
}

function renderSkillsPage(skills) {
  const techContainer = document.getElementById("skills-tech-container");
  const toolsContainer = document.getElementById("skills-tools-container");

  if (!skills || (!techContainer && !toolsContainer)) return;

  if (techContainer && Array.isArray(skills.groups)) {
    techContainer.innerHTML = skills.groups.map((group) => `
      <section>
        <h2 class="section-title">${group.title}</h2>
        <div class="flex flex-wrap gap-2">
          ${(group.items || []).map((item) => `<span class="skill-badge">${item}</span>`).join("")}
        </div>
      </section>
    `).join("");
  }

  if (toolsContainer) {
    const toolsHtml = Array.isArray(skills.tools)
      ? `
        <section>
          <h2 class="section-title">Development Tools</h2>
          <div class="flex flex-wrap gap-2">
            ${skills.tools.map((tool) => `<span class="skill-badge">${tool}</span>`).join("")}
          </div>
        </section>
      `
      : "";

    const strengthsHtml = Array.isArray(skills.strengths)
      ? `
        <section class="pt-2">
          <h2 class="section-title mb-3">Core Strengths</h2>
          <ul class="space-y-2 text-sm text-[#333333] font-light pl-4 list-disc">
            ${skills.strengths.map((s) => `<li>${s}</li>`).join("")}
          </ul>
        </section>
      `
      : "";

    toolsContainer.innerHTML = toolsHtml + strengthsHtml;
  }
}

function renderDotMeter(filledCount, total = 5) {
  let html = "";

  for (let i = 1; i <= total; i++) {
    html += `<span class="dot ${i <= filledCount ? "dot-filled" : "dot-empty"}"></span>`;
  }

  return `<div class="flex gap-1">${html}</div>`;
}

function renderResumePage(data) {
  const resume = data.resume;
  const profile = data.profile || {};

  if (!resume) return;

  const imgEl = document.getElementById("resume-profile-img");

  if (imgEl && profile.profileImage) {
    imgEl.src = profile.profileImage;
    imgEl.alt = profile.name || "Harsh Dineshkumar Patel";
  }

  const greetEl = document.getElementById("resume-greeting-name");

  if (greetEl && resume.greetingName) {
    greetEl.textContent = resume.greetingName;
  }

  const bioEl = document.getElementById("resume-bio");

  if (bioEl && resume.bio) {
    bioEl.innerHTML = resume.bio.map((p) => `<p>${p}</p>`).join("");
  }

  const footerEl = document.getElementById("resume-contact-footer");

  if (footerEl) {
    const email = profile.email || "imharshpatel2002@gmail.com";

    footerEl.innerHTML = `
      <p>
        <strong class="font-medium text-black">Email:</strong>
        <a href="mailto:${email}?subject=Hello%20Harsh" class="hover:underline text-black font-normal">${email}</a>
      </p>

      ${resume.phone ? `<p><strong class="font-medium text-black">Phone:</strong> ${resume.phone}</p>` : ""}
      ${resume.github ? `<p><strong class="font-medium text-black">Links:</strong> ${resume.github}</p>` : ""}
      ${resume.linkedin ? `<p style="margin-left: 10%;">${resume.linkedin}</p>` : ""}
    `;
  }

  const eduEl = document.getElementById("resume-education");

  if (eduEl && resume.education) {
    eduEl.innerHTML = resume.education.map((edu) => `
      <div class="flex justify-between items-start text-[14px]">
        <div>
          <p class="font-medium text-black">${edu.institution}</p>
          <p class="text-[#666666] font-light text-[13px]">${edu.degree}</p>
        </div>
        <span class="text-[#777777] font-light text-[13px]">${edu.period}</span>
      </div>
    `).join("");
  }

  const expEl = document.getElementById("resume-experiences");

  if (expEl && resume.experiences) {
    expEl.innerHTML = resume.experiences.map((exp) => `
      <div class="text-[14px]">
        <div class="flex justify-between items-start">
          <p class="font-medium text-black">${exp.company}</p>
          <span class="text-[#777777] font-light text-[13px]">${exp.period}</span>
        </div>
        <p class="text-[#666666] font-light text-[13px] mb-1">${exp.role}</p>
        <p class="text-[#666666] font-light leading-snug text-[13px]">${exp.summary}</p>
      </div>
    `).join("");
  }

  const certEl = document.getElementById("resume-certificates");

  if (certEl && resume.certificates) {
    certEl.innerHTML = resume.certificates.map((c) => `
      <div class="flex justify-between text-black">
        <span class="font-normal">${c.label}</span>
        <span class="text-[#777777] font-light text-[13px]">${c.year}</span>
      </div>
    `).join("");
  }

  const langEl = document.getElementById("resume-languages");

  if (langEl && resume.languages) {
    langEl.innerHTML = resume.languages.map((l) => `
      <div class="flex items-center justify-between">
        <span class="text-black font-normal">${l.name}</span>
        <div class="flex items-center gap-2">
          <span class="text-[#777777] text-[12px]">${l.level}</span>
          ${renderDotMeter(l.dots)}
        </div>
      </div>
    `).join("");
  }

  const softEl = document.getElementById("resume-softwares");

  if (softEl && resume.softwares) {
    softEl.innerHTML = resume.softwares.map((s) => `
      <div class="flex items-center justify-between">
        <span class="text-black font-normal">${s.name}</span>
        ${renderDotMeter(s.dots)}
      </div>
    `).join("");
  }

  const anaEl = document.getElementById("resume-analogue");

  if (anaEl && resume.analogue) {
    anaEl.innerHTML = resume.analogue.map((item) => `<li>${item}</li>`).join("");
  }

  const cardsTopEl = document.getElementById("resume-cards-top");
  const cardsBottomEl = document.getElementById("resume-cards-bottom");

  if (cardsTopEl && cardsBottomEl && resume.cards) {
    const renderCard = (card) => `
      <div onclick="window.location.href='${card.href}'" class="reference-card">
        <div class="card-header-content">
          <span class="card-title-text">${card.title}</span>
        </div>
        <div class="media-viewport">
          <img src="${card.image}" alt="${card.alt || card.title}" />
        </div>
      </div>
    `;

    cardsTopEl.innerHTML = resume.cards.slice(0, 4).map(renderCard).join("");
    cardsBottomEl.innerHTML = resume.cards.slice(4).map(renderCard).join("");
  }

  const availEl = document.getElementById("resume-availability-text");

  if (availEl && resume.availabilityText) {
    availEl.textContent = resume.availabilityText;
  }
}

// ============================================================
// INITIALIZE WEBSITE
// ============================================================

document.addEventListener("DOMContentLoaded", async () => {
  try {
    const data = await getProfileData();

    renderCertifications(data.certifications || [], "certifications-list");
    renderBadges(data.badges || [], "badges-list");
    renderEducation(data.education || [], "education-list");
    renderAboutProfile(data.profile);
    renderExperience(data.jobs || [], "experience-content");
    renderProjects(data.projects || [], "projects-grid");
    renderSkillsPage(data.skills);
    renderResumePage(data);

    console.log("Portfolio data loaded successfully.");

  } catch (error) {
    console.error("Error rendering profile data:", error);
  }
});
