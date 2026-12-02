const themeButton = document.getElementById("themeButton")
if (themeButton) {
  themeButton.addEventListener("click", () => {
    const dark = document.body.classList.toggle("dark")
    themeButton.setAttribute("aria-pressed", String(dark))
  })
}
const menuButton = document.getElementById("menuButton")
const siteNav = document.getElementById("siteNav")
if (menuButton && siteNav) {
  menuButton.addEventListener("click", () => {
    const open = siteNav.classList.toggle("open")
    menuButton.setAttribute("aria-expanded", String(open))
  })
}
const form = document.getElementById("demoForm")
if (form) {
  form.addEventListener("submit", (event) => {
    event.preventDefault()
    const result = document.getElementById("formResult")
    result.textContent = "Форму перевірено. Це навчальний режим без надсилання."
  })
}
