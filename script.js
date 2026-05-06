const currentPage = window.location.pathname.split("/").pop() || "index.html";

document.querySelectorAll(".main-nav a").forEach((link) => {
  const linkPage = link.getAttribute("href");
  if (linkPage === currentPage) {
    link.classList.add("is-active");
    link.setAttribute("aria-current", "page");
  }
});

document.querySelectorAll("img[data-fallback]").forEach((image) => {
  image.addEventListener("error", () => {
    const label = image.dataset.fallback || image.alt || "이미지";
    const fallback = document.createElement("div");
    fallback.className = "image-fallback";
    fallback.textContent = `${label} 파일을 assets 폴더에 추가해 주세요.`;
    image.replaceWith(fallback);
  }, { once: true });
});
