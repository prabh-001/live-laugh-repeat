const body = document.body;
const menuToggle = document.querySelector("[data-menu-toggle]");
const nav = document.querySelector("[data-nav]");
const filterButtons = document.querySelectorAll("[data-filter]");
const productCards = document.querySelectorAll("[data-category]");
const goalForm = document.querySelector("[data-goal-form]");
const goalResult = document.querySelector("[data-goal-result]");
const revealItems = document.querySelectorAll(".reveal");

if (menuToggle && nav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = body.classList.toggle("menu-open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  nav.addEventListener("click", (event) => {
    if (event.target.tagName === "A") {
      body.classList.remove("menu-open");
      menuToggle.setAttribute("aria-expanded", "false");
    }
  });
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;

    filterButtons.forEach((item) => {
      item.classList.remove("active");
      item.setAttribute("aria-selected", "false");
    });
    button.classList.add("active");
    button.setAttribute("aria-selected", "true");

    productCards.forEach((card) => {
      const shouldShow = filter === "all" || card.dataset.category === filter;
      card.classList.toggle("is-hidden", !shouldShow);
    });
  });
});

const suggestions = {
  muscle: {
    low: "Start with a protein-rich food plan first. Add whey only if your daily protein target is still not complete.",
    mid: "Use a muscle-gain diet plan with enough calories, whey for protein gaps, and creatine if training is consistent.",
    high: "Build a full plan: calorie surplus, quality whey, creatine, and progress tracking every week.",
  },
  fatloss: {
    low: "Focus on a calorie-controlled diet plan, high-protein meals, steps, and consistent workouts before buying extras.",
    mid: "Use a fat-loss diet plan with whey as a convenient protein option when meals are missed.",
    high: "Go for a structured diet plan, whey for protein control, and regular check-ins to adjust calories.",
  },
  strength: {
    low: "Prioritize training consistency, sleep, and simple high-protein meals. Creatine can be added when budget allows.",
    mid: "Creatine is usually the first strength-focused supplement to consider, along with a strong diet base.",
    high: "Pair creatine with a performance diet plan and enough protein for recovery between hard sessions.",
  },
  beginner: {
    low: "Start simple: home-style meals, enough water, sleep, and a basic workout routine. Avoid buying too many products.",
    mid: "Begin with a practical diet plan and add whey only if your regular food is not enough.",
    high: "Use a beginner plan with diet, whey guidance, creatine education, and monthly progress review.",
  },
};

if (goalForm && goalResult) {
  goalForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const goal = goalForm.querySelector("#goal").value;
    const budget = goalForm.querySelector("#budget").value;
    goalResult.textContent = suggestions[goal][budget];
  });
}

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("visible"));
}

document.querySelectorAll("details").forEach((detail) => {
  detail.addEventListener("toggle", () => {
    if (!detail.open) return;

    document.querySelectorAll("details").forEach((otherDetail) => {
      if (otherDetail !== detail) otherDetail.open = false;
    });
  });
});
