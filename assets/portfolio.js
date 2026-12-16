const filters = document.querySelector(".filter");
const entries = Array.from(document.querySelectorAll(".entry"));
filters.hidden = false;
filters.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-group]");
  if (!button) return;
  for (const option of filters.querySelectorAll("button")) {
    option.setAttribute("aria-pressed", String(option === button));
  }
  const group = button.dataset.group;
  for (const entry of entries) {
    entry.hidden = group !== "전체" && entry.dataset.category !== group;
  }
  const count = entries.filter(entry => !entry.hidden).length;
  document.getElementById("status").textContent = group + " 활동 " + count + "개";
});

// The same case pages work as direct links, offline files and modal content.
if (window.bootstrap && ["https:", "http:"].includes(location.protocol)) {
  const element = document.getElementById("case-modal");
  const body = document.getElementById("case-body");
  const modal = bootstrap.Modal.getOrCreateInstance(element);
  let opener;
  let requestId = 0;

  element.addEventListener("hidden.bs.modal", () => opener?.focus());
  document.addEventListener("click", async (event) => {
    const link = event.target.closest("a.case-link");
    if (!link || event.defaultPrevented || event.button !== 0 ||
        event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const id = ++requestId;
    try {
      const response = await fetch(link.href);
      if (!response.ok) throw new Error("Case page unavailable");
      const page = new DOMParser().parseFromString(await response.text(), "text/html");
      const content = page.querySelector("main article");
      if (!content) throw new Error("Missing case content");
      if (id !== requestId) return;
      for (const image of content.querySelectorAll("img[src]")) {
        image.src = new URL(image.getAttribute("src"), response.url).href;
      }
      body.replaceChildren(content);
      opener = link;
      modal.show(link);
    } catch {
      if (id === requestId) location.assign(link.href);
    }
  });
}
