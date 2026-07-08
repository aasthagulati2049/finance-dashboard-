/*
  FinTrack - Help Center Controller
*/

import { getFaqs } from './data.js';

const renderHelpView = () => {
  const content = document.getElementById('main-content');
  if (!content) return;

  content.innerHTML = `
    <div style="display: flex; flex-direction: column; gap: var(--spacing-lg); animation: pageFadeIn 0.3s ease-out;">
      
      <!-- HEADER PANEL -->
      <div style="text-align: center; max-width: 600px; margin: 0 auto; display: flex; flex-direction: column; gap: var(--spacing-sm); padding: var(--spacing-lg) 0;">
        <h1 class="text-h1">Help Center</h1>
        <p class="text-secondary-color">Find answers to frequently asked questions or contact support</p>
        
        <div style="position: relative; width: 100%; margin-top: var(--spacing-md);">
          <i data-lucide="search" style="position: absolute; left: 12px; top: 10px; color: var(--text-muted); width: 18px; height: 18px;"></i>
          <input type="text" id="faq-search-input" class="form-control" placeholder="Search help articles..." style="padding-left: var(--spacing-2xl);">
        </div>
      </div>

      <!-- FAQ ACCORDION -->
      <section class="card" style="max-width: 800px; margin: 0 auto; width: 100%; padding: var(--spacing-lg);">
        <h3 class="text-h3" style="margin-bottom: var(--spacing-md);">Frequently Asked Questions</h3>
        <div class="accordion" id="faq-accordion-box">
          <!-- Loaded dynamically -->
        </div>
      </section>

      <!-- CONTACT CARDS -->
      <section class="grid-2" style="max-width: 800px; margin: var(--spacing-md) auto 0; width: 100%;">
        <div class="card" style="text-align: center; display: flex; flex-direction: column; align-items: center; gap: var(--spacing-sm);">
          <i data-lucide="mail" class="text-primary-color" style="width: 28px; height: 28px;"></i>
          <h4 class="text-h4">Email Support</h4>
          <p class="text-sm text-secondary-color">Get in touch with our team for account investigations.</p>
          <a href="mailto:support@fintrack.com" class="btn btn-secondary" style="margin-top: 8px;">Email Support</a>
        </div>
        
        <div class="card" style="text-align: center; display: flex; flex-direction: column; align-items: center; gap: var(--spacing-sm);">
          <i data-lucide="message-square" class="text-success" style="width: 28px; height: 28px;"></i>
          <h4 class="text-h4">Live Chat</h4>
          <p class="text-sm text-secondary-color">Discuss budgeting and savings tips directly with AI assistant.</p>
          <button id="help-chat-redirect" class="btn btn-primary" style="margin-top: 8px;">Open AI Assistant</button>
        </div>
      </section>

    </div>
  `;

  const searchInput = document.getElementById('faq-search-input');
  const accordionBox = document.getElementById('faq-accordion-box');

  const renderFaqsList = (query = "") => {
    const faqs = getFaqs(query);

    if (faqs.length === 0) {
      accordionBox.innerHTML = `
        <div style="padding: var(--spacing-lg); text-align: center; color: var(--text-muted);">
          No FAQ articles match your search.
        </div>
      `;
      return;
    }

    accordionBox.innerHTML = faqs.map((f, idx) => `
      <div class="accordion-item" id="faq-item-${idx}">
        <button class="accordion-trigger">
          <span>${f.title}</span>
          <i data-lucide="chevron-down" style="width: 16px; height: 16px;"></i>
        </button>
        <div class="accordion-content">
          <p style="font-size: 13px; line-height: 1.5;">${f.content}</p>
        </div>
      </div>
    `).join("");

    if (window.lucide) window.lucide.createIcons();

    // Bind Accordion clicks
    document.querySelectorAll('.accordion-trigger').forEach(btn => {
      btn.onclick = () => {
        const item = btn.closest('.accordion-item');
        const isActive = item.classList.contains('active');
        
        // Close all
        document.querySelectorAll('.accordion-item').forEach(i => i.classList.remove('active'));
        
        if (!isActive) {
          item.classList.add('active');
        }
      };
    });
  };

  searchInput.oninput = () => {
    renderFaqsList(searchInput.value.trim());
  };

  renderFaqsList();

  // Redirect link
  document.getElementById('help-chat-redirect').onclick = () => {
    window.app.navigate('ai');
  };
};

window.app = window.app || {};
window.app.renderHelpView = renderHelpView;
export default renderHelpView;
