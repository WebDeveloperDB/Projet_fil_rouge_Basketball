// router.js
import Route from "./Route.js";
import { allRoutes, websiteName } from "./allRoutes.js";
const route404 = new Route("404", "Page introuvable", "/pages/404.html", []);
const getRouteByUrl = (url) => {
  let currentRoute = null;
  allRoutes.forEach((r) => { if (r.url === url) currentRoute = r; });
  return currentRoute || route404;
};
const LoadContentPage = async () => {
  const path = window.location.pathname;
  const actualRoute = getRouteByUrl(path);
  // Sécurise si authorize est vide/absent
  const allRolesArray = actualRoute.authorize || [];
  if (allRolesArray.length > 0) {
    // ces fonctions doivent exister si tu utilises l’auth
    if (allRolesArray.includes("disconnected")) {
      if (typeof isConnected === "function" && isConnected()) window.location.replace("/");
    } else {
      const roleUser = typeof getRole === "function" ? getRole() : null;
      if (!allRolesArray.includes(roleUser)) window.location.replace("/");
    }
  }
  // charge le fragment HTML
  const html = await fetch(actualRoute.pathHtml).then((r) => r.text());
  document.getElementById("main-page").innerHTML = html;
  // charge un JS spécifique à la page si fourni
  if (actualRoute.pathJS) {
    const scriptTag = document.createElement("script");
    scriptTag.type = "text/javascript";
    scriptTag.src = actualRoute.pathJS;
    document.body.appendChild(scriptTag);
  }
  document.title = `${actualRoute.title} - ${websiteName}`;
  if (typeof showAndHideElementsForRoles === "function") showAndHideElementsForRoles();
};
// Navigation SPA: intercepte tous les clics <a>
document.addEventListener("click", (e) => {
  const link = e.target.closest("a[href]");
  if (!link) return;
  const url = new URL(link.getAttribute("href"), window.location.origin);
  // mêmes origine + lien sans target/_blank => SPA
  if (url.origin === window.location.origin && !link.hasAttribute("data-no-spa")) {
    e.preventDefault();
    window.history.pushState({}, "", url.pathname);
    LoadContentPage();
  }
});
window.onpopstate = LoadContentPage;
LoadContentPage();
// dans router.js, juste avant .text()
const res = await fetch(actualRoute.pathHtml);
if (!res.ok) {
  console.error("Fetch failed:", res.status, res.url);
}
const html = await res.text();