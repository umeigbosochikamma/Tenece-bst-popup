/* ===========================
   BACK TO TOP
=========================== */
const backToTopBtn = document.getElementById("backToTop");

window.addEventListener("scroll", () => {
  if (window.scrollY > 300) {
    backToTopBtn.classList.add("show");
  } else {
    backToTopBtn.classList.remove("show");
  }
});

backToTopBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});


/* ===========================
   INSIGHTS POPUP
=========================== */
const insightsBtn = document.querySelector(".insights-btn");
const insightsPopup = document.getElementById("insightsPopup");
const closeInsights = document.getElementById("closeInsights");

insightsBtn.addEventListener("click", () => {
  insightsPopup.style.display = "flex";
});

closeInsights.addEventListener("click", () => {
  insightsPopup.style.display = "none";
});

insightsPopup.addEventListener("click", (e) => {
  if (e.target === insightsPopup) {
    insightsPopup.style.display = "none";
  }
});
