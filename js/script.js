/* ==========================================================================
   Beleza em Fios — Interações
   Apenas o essencial: menu mobile, estado do header na rolagem,
   visibilidade do botão flutuante e ano do rodapé.
   Sem dependências, sem innerHTML, sem eval.
   ========================================================================== */
(function () {
  "use strict";

  // Sinaliza que o JS está ativo (o CSS usa .js para recolher o menu mobile).
  document.documentElement.classList.add("js");

  function init() {
    var header = document.querySelector(".site-header");
    var toggle = document.querySelector(".nav-toggle");
    var nav = document.getElementById("menu-principal");
    var toggleLabel = toggle ? toggle.querySelector(".nav-toggle__label") : null;
    var desktopQuery = window.matchMedia("(min-width: 900px)");

    /* ---------- Menu mobile ---------- */
    function setMenu(open, returnFocus) {
      if (!toggle || !nav) return;
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      nav.classList.toggle("is-open", open);
      if (toggleLabel) toggleLabel.textContent = open ? "Fechar" : "Menu";
      if (!open && returnFocus) toggle.focus();
    }

    if (toggle && nav) {
      toggle.addEventListener("click", function () {
        var isOpen = toggle.getAttribute("aria-expanded") === "true";
        setMenu(!isOpen, false);
        if (!isOpen) {
          var firstLink = nav.querySelector("a");
          if (firstLink) firstLink.focus();
        }
      });

      // Fecha ao escolher um link
      nav.addEventListener("click", function (event) {
        if (event.target.closest("a")) setMenu(false, false);
      });

      // Fecha com Esc
      document.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
          setMenu(false, true);
        }
      });

      // Fecha ao clicar fora
      document.addEventListener("click", function (event) {
        if (toggle.getAttribute("aria-expanded") !== "true") return;
        if (!nav.contains(event.target) && !toggle.contains(event.target)) setMenu(false, false);
      });

      // Ao passar para o layout desktop, garante o estado fechado
      var onBreakpoint = function (e) { if (e.matches) setMenu(false, false); };
      if (desktopQuery.addEventListener) desktopQuery.addEventListener("change", onBreakpoint);
      else if (desktopQuery.addListener) desktopQuery.addListener(onBreakpoint);
    }

    /* ---------- Header: borda sutil após rolar ---------- */
    if (header) {
      var ticking = false;
      var updateHeader = function () {
        header.classList.toggle("is-scrolled", window.scrollY > 8);
        ticking = false;
      };
      window.addEventListener("scroll", function () {
        if (!ticking) { window.requestAnimationFrame(updateHeader); ticking = true; }
      }, { passive: true });
      updateHeader();
    }

    /* ---------- Botão flutuante: some quando o CTA de agendamento ou o rodapé estão visíveis ---------- */
    var floating = document.querySelector(".floating-cta");
    var targets = [document.getElementById("agendar"), document.querySelector(".site-footer"), document.getElementById("inicio")]
      .filter(Boolean);

    if (floating && "IntersectionObserver" in window && targets.length) {
      var visible = new Set();
      var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) visible.add(entry.target);
          else visible.delete(entry.target);
        });
        var hide = visible.size > 0;
        floating.classList.toggle("is-hidden", hide);
        if (hide) { floating.setAttribute("tabindex", "-1"); floating.setAttribute("aria-hidden", "true"); }
        else { floating.removeAttribute("tabindex"); floating.removeAttribute("aria-hidden"); }
      }, { threshold: 0.15 });
      targets.forEach(function (t) { observer.observe(t); });
    }

    /* ---------- Ano atual no rodapé ---------- */
    var year = document.getElementById("ano");
    if (year) year.textContent = String(new Date().getFullYear());
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
