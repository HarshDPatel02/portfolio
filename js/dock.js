document.addEventListener("DOMContentLoaded", async () => {
  const dockHost = document.getElementById("command-dock");
  if (!dockHost) return;

  const activeLabel = dockHost.dataset.active || "";
  let email = dockHost.dataset.email || "imharshpatel2002@gmail.com";

  if (!dockHost.dataset.email) {
    try {
      const res = await fetch("profile.json");
      if (res.ok) {
        const data = await res.json();
        if (data?.profile?.email) {
          email = data.profile.email;
        }
      }
    } catch (_) {
      // Keep default fallback email
    }
  }

  const navItems = [
    { label: "Main", href: "resume.html" },
    { label: "About", href: "about_me.html" },
    { label: "Experience", href: "job.html" },
    { label: "Projects", href: "project.html" },
    { label: "Skills", href: "skills.html" },
    { label: "Education", href: "education.html" },
    { label: "Certificates", href: "certification.html" },
    { label: "Contact", href: "contact.html" }
  ];

  const linksHtml = navItems
    .map((item, idx) => {
      const isActive = item.label.toLowerCase() === activeLabel.toLowerCase();
      const cls = isActive
        ? "px-2 py-1 rounded-full bg-white/20 text-white font-semibold"
        : "px-2 py-1 rounded-full hover:bg-white/10 text-gray-300 hover:text-white transition-colors";
      const divider = idx < navItems.length - 1 ? `<span class="text-gray-600 text-[10px]">/</span>` : "";
      return `<a href="${item.href}" class="${cls}">${item.label}</a>${divider}`;
    })
    .join("");

  const mailtoHref = `mailto:${encodeURIComponent(email)}?subject=${encodeURIComponent(
    "Inquiry Regarding Your Availability"
  )}&body=${encodeURIComponent(
    "Hi Harsh,\n\nI came across your resume and would like to discuss an opportunity with you.\n\nBest regards,"
  )}`;

  dockHost.innerHTML = `
    <div class="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 bg-black/95 text-white px-4 sm:px-5 py-2.5 sm:py-3 rounded-full shadow-2xl flex flex-col sm:flex-row items-center gap-2 sm:gap-3 border border-gray-800 backdrop-blur-md max-w-4xl w-[95%] sm:w-auto">
      <nav aria-label="Portfolio navigation" class="flex flex-wrap sm:flex-nowrap items-center justify-center gap-0.5 sm:gap-1 text-[11px] sm:text-xs font-medium whitespace-nowrap">
        ${linksHtml}
      </nav>
      <div class="hidden sm:block w-[1px] h-4 bg-gray-700 flex-shrink-0"></div>
      <a href="${mailtoHref}" class="bg-white text-black px-3.5 py-1.5 rounded-full text-xs font-medium hover:bg-gray-200 transition-colors flex items-center gap-2 flex-shrink-0 w-full sm:w-auto justify-center">
        <span class="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
        Hire Harsh
      </a>
    </div>
  `;
});