const progressBar = document.querySelector("[data-progress]");
const header = document.querySelector("[data-header]");
const navLinks = Array.from(document.querySelectorAll(".global-nav a"));
const sections = navLinks
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

function updateProgress() {
  const scrollTop = window.scrollY;
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  const ratio = maxScroll > 0 ? scrollTop / maxScroll : 0;
  progressBar.style.width = `${Math.min(100, Math.max(0, ratio * 100))}%`;
}

function updateActiveNav() {
  const offset = (header?.offsetHeight || 0) + 120;
  let currentId = sections[0]?.id;

  sections.forEach((section) => {
    if (section.getBoundingClientRect().top <= offset) {
      currentId = section.id;
    }
  });

  navLinks.forEach((link) => {
    link.classList.toggle("is-active", link.getAttribute("href") === `#${currentId}`);
  });
}

window.addEventListener("scroll", () => {
  updateProgress();
  updateActiveNav();
}, { passive: true });

window.addEventListener("resize", updateProgress);
updateProgress();
updateActiveNav();

const revealTargets = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.16 });

  revealTargets.forEach((target) => revealObserver.observe(target));
} else {
  revealTargets.forEach((target) => target.classList.add("is-visible"));
}

const ringNotes = {
  plan: {
    title: "運用の内側を固める",
    body: "年間計画、必須枠と自由枠、毎時間の出口をそろえると、活動が散らかりにくくなります。"
  },
  inquiry: {
    title: "探究を広げ、必ず絞る",
    body: "情報収集や表現で拡散し、課題設定や整理分析で収束する。思考ツールは狙う思考スキルに合わせて選びます。"
  },
  eval: {
    title: "評価で次の手立てを選ぶ",
    body: "評価と所見は活動の後始末ではなく、児童の資質能力の伸びを見取り、教科にも返すための記録です。"
  }
};

const ringButtons = document.querySelectorAll("[data-ring]");
const ringNote = document.querySelector("[data-ring-note]");

ringButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const note = ringNotes[button.dataset.ring];
    if (!note || !ringNote) return;

    ringButtons.forEach((item) => item.classList.toggle("is-active", item === button));
    ringNote.innerHTML = `<strong>${note.title}</strong><p>${note.body}</p>`;
  });
});
