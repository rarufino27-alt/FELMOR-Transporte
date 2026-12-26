/* FELMOR — tema automático pelo horário local
   Claro: 05:30 até antes de 17:30 | Escuro: 17:30 até antes de 05:30
*/
(() => {
  const root = document.documentElement;
  const meta = document.getElementById("themeColorMeta");
  const apply = () => {
    const now = new Date();
    const minutes = now.getHours()*60 + now.getMinutes();
    const isDay = minutes >= 330 && minutes < 1050;
    root.setAttribute("data-theme", isDay ? "light" : "dark");
    if (meta) meta.setAttribute("content", isDay ? "#F3F6FA" : "#0B111B");
  };
  apply();
  window.setInterval(apply,30000);
  document.addEventListener("visibilitychange",()=>{if(!document.hidden)apply();});
  window.addEventListener("focus",apply);
})();
