document.querySelector(".menu-toggle")?.addEventListener("click",()=>{const nav=document.querySelector(".nav");const open=nav.classList.toggle("open");document.querySelector(".menu-toggle").setAttribute("aria-expanded",String(open));});
document.querySelectorAll(".nav a").forEach(a=>a.addEventListener("click",()=>document.querySelector(".nav").classList.remove("open")));
document.getElementById("year").textContent=new Date().getFullYear();
// Public page content is intentionally static in this starter. Connect a secure CMS/backend before enabling public publishing.
