class CustomFooter extends HTMLElement {
  connectedCallback() {
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `
      <style>
        footer {
          background: linear-gradient(135deg, #1e293b 0%, #334155 100%);
          color: white;
          padding: 3rem 2rem 2rem;
          margin-top: auto;
        }
        
        .footer-content {
          max-width: 1400px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 2rem;
          margin-bottom: 2rem;
        }
        
        .footer-section h3 {
          font-size: 1.25rem;
          font-weight: bold;
          margin-bottom: 1rem;
          color: #60a5fa;
        }
        
        .footer-section ul {
          list-style: none;
          padding: 0;
          margin: 0;
        }
        
        .footer-section li {
          margin-bottom: 0.5rem;
        }
        
        .footer-section a {
          color: #cbd5e1;
          text-decoration: none;
          transition: color 0.3s ease;
        }
        
        .footer-section a:hover {
          color: #60a5fa;
        }
        
        .social-links {
          display: flex;
          gap: 1rem;
          margin-top: 1rem;
        }
        
        .social-links a {
          color: #cbd5e1;
          transition: color 0.3s ease;
        }
        
        .social-links a:hover {
          color: #60a5fa;
        }
        
        .footer-bottom {
          max-width: 1400px;
          margin: 0 auto;
          padding-top: 2rem;
          border-top: 1px solid #475569;
          text-align: center;
          color: #94a3b8;
        }
        
        @media (max-width: 768px) {
          footer {
            padding: 2rem 1rem;
          }
          
          .footer-content {
            grid-template-columns: 1fr;
            text-align: center;
          }
        }
      </style>
      
      <footer>
        <div class="footer-content">
          <div class="footer-section">
            <h3>MK Global Venture</h3>
            <p>Your trusted partner for global education and career opportunities across 15+ countries.</p>
            <div class="social-links">
              <a href="https://www.facebook.com/share/1BUL4k2sLY/"><i data-feather="facebook"></i></a>
              <a href="#"><i data-feather="twitter"></i></a>
              <a href="https://bd.linkedin.com/in/gazy-kasem-b430b0180"><i data-feather="linkedin"></i></a>
              <a href="#"><i data-feather="instagram"></i></a>
            </div>
          </div>
          
          <div class="footer-section">
            <h3>Quick Links</h3>
            <ul>
              <li><a href="index.html">Home</a></li>
              <li><a href="index.html#services">Services</a></li>
              <li><a href="index.html#countries">Countries</a></li>
              <li><a href="malta.html">Malta Program</a></li>
            </ul>
          </div>
          
          <div class="footer-section">
            <h3>Contact Info</h3>
            <ul>
              <li><i data-feather="mail"></i> info@gazykasem.com</li>
              <li><i data-feather="phone"></i> +8801836652009</li>
              <li><i data-feather="map-pin"></i> Global Headquarters</li>
            </ul>
          </div>
          
          <div class="footer-section">
            <h3>Newsletter</h3>
            <p>Subscribe for updates on new opportunities</p>
            <div style="display: flex; gap: 0.5rem; margin-top: 1rem;">
              <input type="email" placeholder="Your email" style="flex: 1; padding: 0.5rem; border: none; border-radius: 0.25rem;">
              <button style="background: #60a5fa; color: white; border: none; padding: 0.5rem 1rem; border-radius: 0.25rem; cursor: pointer;">Subscribe</button>
            </div>
          </div>
        </div>
        
        <div class="footer-bottom">
          <p>&copy; 2024 MK Global Venture. All rights reserved. | Designed with ❤️ for global education</p>
        </div>
      </footer>
    `;

    // Update feather icons
    setTimeout(() => feather.replace(), 100);
  }
}

customElements.define('custom-footer', CustomFooter);