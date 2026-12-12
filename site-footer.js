(function () {
  const footerMarkup = `
    <a class="site-footer__brand" href="/">DELQUANT</a>
    <nav aria-label="Footer navigation">
      <a href="/#intelligence">Platform</a>
      <a href="/#solutions">Solutions</a>
      <a href="/methodology/">Methodology</a>
      <a href="/developers/">Developers</a>
      <a href="/#contact">Contact</a>
    </nav>
    <span class="site-footer__tagline">NBA INTELLIGENCE FOR A BRIGHTER EDGE.</span>
    <p class="site-footer__credit">DelQuant by <a href="https://www.randbalgolabs.com">R&amp;B AlgoLabs</a></p>
  `;

  const style = document.createElement("style");
  style.textContent = `
    .site-footer {
      min-height: 80px;
      display: flex;
      align-items: center;
      gap: 40px;
      padding: 25px clamp(24px, 4vw, 72px) 52px;
      position: relative;
      color: #bfc7cc;
      border-top: 1px solid rgba(190, 211, 220, .16);
    }
    .site-footer__brand {
      color: inherit;
      font: 800 15px/1 Georgia, "Times New Roman", serif;
      letter-spacing: .16em;
      text-decoration: none;
    }
    .site-footer nav {
      display: flex;
      gap: 25px;
      margin: auto;
      font-size: 11px;
    }
    .site-footer a:hover {
      color: #eafb68;
    }
    .site-footer__tagline {
      color: #a6afb6;
      font-size: 9px;
      letter-spacing: .16em;
      white-space: nowrap;
    }
    .site-footer__credit {
      position: absolute;
      bottom: 16px;
      left: 50%;
      transform: translateX(-50%);
      width: max-content;
      margin: 0;
      color: #a6afb6;
      font-size: 10px;
      text-align: center;
    }
    .site-footer__credit a {
      color: #eafb68;
    }
    @media (max-width: 800px) {
      .site-footer {
        flex-wrap: wrap;
        gap: 20px;
      }
      .site-footer nav {
        order: 3;
        width: 100%;
        margin: 0;
        gap: 15px;
        flex-wrap: wrap;
      }
      .site-footer__tagline {
        font-size: 8px;
      }
    }
  `;
  document.head.appendChild(style);

  let footer = document.querySelector("footer");
  if (!footer) {
    footer = document.createElement("footer");
    document.body.appendChild(footer);
  }
  footer.className = "site-footer";
  footer.innerHTML = footerMarkup;
})();
