/*
  FinTrack - Landing Page Renderer
  Marketing copy, feature grids, step lists, and onboarding redirects.
*/

import { navigate, showToast } from './app.js';

const renderLandingView = () => {
  const container = document.getElementById('view-landing');
  if (!container) return;

  container.innerHTML = `
    <!-- LANDING HEADER -->
    <header class="header" style="position: relative; max-width: 1200px; margin: 0 auto; background: none; border-bottom: 1px solid var(--color-border); z-index: 10;">
      <div style="display: flex; align-items: center; gap: var(--spacing-sm);">
        <div class="logo-icon">F</div>
        <span class="logo-text" style="font-size: 22px;">FinTrack</span>
      </div>
      <div style="display: flex; gap: var(--spacing-md); align-items: center;">
        <button id="landing-login-btn" class="btn btn-ghost">Sign In</button>
        <button id="landing-signup-btn" class="btn btn-primary" style="padding: 8px 16px;">Get Started</button>
      </div>
    </header>

    <div class="content-area" style="max-width: 1200px; margin: 0 auto; padding-top: var(--spacing-xl);">
      
      <!-- HERO SECTION -->
      <section class="landing-hero">
        <h1 class="text-display" style="max-width: 700px; line-height: 1.15; color: var(--text-headings);">
          Take Control of Your <span style="color: var(--color-primary-blue);">Finances</span>
        </h1>
        <p class="text-lg text-secondary-color" style="max-width: 600px; margin-top: var(--spacing-sm);">
          Track income, expenses, savings and budgets — all in one gorgeous, unified dashboard.
        </p>
        <div style="display: flex; gap: var(--spacing-md); margin-top: var(--spacing-lg);">
          <button id="hero-get-started" class="btn btn-primary btn-lg">Get Started</button>
          <button id="hero-see-demo" class="btn btn-secondary btn-lg">See Live Demo</button>
        </div>
        
        <!-- Dashboard Preview Mockup -->
        <div class="landing-preview-mock">
          <div style="padding: var(--spacing-lg); width: 100%; height: 100%; display: flex; flex-direction: column; gap: var(--spacing-md); background-color: var(--bg-page);">
            <!-- Mock Header -->
            <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid var(--color-border); padding-bottom: var(--spacing-sm);">
              <div style="display: flex; gap: 8px; align-items: center;">
                <div class="skeleton-circle skeleton" style="width: 24px; height: 24px;"></div>
                <div class="skeleton" style="width: 80px; height: 14px;"></div>
              </div>
              <div class="skeleton" style="width: 120px; height: 28px; border-radius: var(--radius-md);"></div>
            </div>
            <!-- Mock Body -->
            <div class="grid-3" style="margin-top: 8px;">
              <div class="card" style="padding: var(--spacing-md);"><div class="skeleton" style="height: 60px; width: 100%;"></div></div>
              <div class="card" style="padding: var(--spacing-md);"><div class="skeleton" style="height: 60px; width: 100%;"></div></div>
              <div class="card" style="padding: var(--spacing-md);"><div class="skeleton" style="height: 60px; width: 100%;"></div></div>
            </div>
            <div class="grid-cols-2-1" style="flex: 1;">
              <div class="card" style="padding: var(--spacing-md); display: flex; flex-direction: column; justify-content: space-between;">
                <div class="skeleton" style="width: 40%; height: 16px;"></div>
                <div style="display: flex; align-items: flex-end; gap: 12px; height: 120px;">
                  <div class="skeleton" style="width: 14%; height: 80%; border-radius: 4px 4px 0 0;"></div>
                  <div class="skeleton" style="width: 14%; height: 40%; border-radius: 4px 4px 0 0;"></div>
                  <div class="skeleton" style="width: 14%; height: 95%; border-radius: 4px 4px 0 0;"></div>
                  <div class="skeleton" style="width: 14%; height: 60%; border-radius: 4px 4px 0 0;"></div>
                  <div class="skeleton" style="width: 14%; height: 75%; border-radius: 4px 4px 0 0;"></div>
                  <div class="skeleton" style="width: 14%; height: 50%; border-radius: 4px 4px 0 0;"></div>
                </div>
              </div>
              <div class="card" style="padding: var(--spacing-md); display: flex; flex-direction: column; gap: var(--spacing-sm);">
                <div class="skeleton" style="width: 60%; height: 16px;"></div>
                <div style="display: flex; justify-content: center; align-items: center; flex: 1;">
                  <div class="skeleton-circle skeleton" style="width: 100px; height: 100px;"></div>
                </div>
              </div>
            </div>
          </div>
          <div class="landing-preview-overlay"></div>
        </div>
      </section>

      <!-- FEATURES SECTION -->
      <section style="margin-top: var(--spacing-3xl); text-align: center;">
        <h2 class="text-h2">Supercharged Features</h2>
        <p class="text-secondary-color" style="margin-top: var(--spacing-xs); max-width: 500px; margin-left: auto; margin-right: auto;">
          Everything you need to monitor savings, cards, and budgets with professional clarity.
        </p>
        
        <div class="landing-grid">
          <div class="card landing-feature-card">
            <div class="icon-btn" style="background-color: rgba(59, 130, 246, 0.1); color: var(--color-primary-blue); cursor: default;">
              <i data-lucide="arrow-left-right"></i>
            </div>
            <h3 class="text-h4" style="margin-top: 8px;">Expense Tracking</h3>
            <p class="text-sm text-secondary-color">Record income & expenses instantly. Search, filter, and sort your transactions log with zero friction.</p>
          </div>
          <div class="card landing-feature-card">
            <div class="icon-btn" style="background-color: rgba(16, 185, 129, 0.1); color: var(--color-success-green); cursor: default;">
              <i data-lucide="pie-chart"></i>
            </div>
            <h3 class="text-h4" style="margin-top: 8px;">Budget Management</h3>
            <p class="text-sm text-secondary-color">Set monthly ceilings per category. Get alert badges when you cross 80% thresholds.</p>
          </div>
          <div class="card landing-feature-card">
            <div class="icon-btn" style="background-color: rgba(245, 158, 11, 0.1); color: var(--color-warning-orange); cursor: default;">
              <i data-lucide="trending-up"></i>
            </div>
            <h3 class="text-h4" style="margin-top: 8px;">Analytics & Charts</h3>
            <p class="text-sm text-secondary-color">Visualize data via line, bar, and donut charts. Review month-over-month finance trend indicators.</p>
          </div>
          <div class="card landing-feature-card">
            <div class="icon-btn" style="background-color: rgba(139, 92, 246, 0.1); color: #8B5CF6; cursor: default;">
              <i data-lucide="wallet"></i>
            </div>
            <h3 class="text-h4" style="margin-top: 8px;">Card Management</h3>
            <p class="text-sm text-secondary-color">Pre-save credit cards and verify numbers via Luhn validation algorithms. Link bank balances.</p>
          </div>
          <div class="card landing-feature-card">
            <div class="icon-btn" style="background-color: rgba(236, 72, 153, 0.1); color: #EC4899; cursor: default;">
              <i data-lucide="bot"></i>
            </div>
            <h3 class="text-h4" style="margin-top: 8px;">AI Assistant Insights</h3>
            <p class="text-sm text-secondary-color">Chat with our finance bot to fetch balances, get savings recommendations, or audit your spending categories.</p>
          </div>
          <div class="card landing-feature-card">
            <div class="icon-btn" style="background-color: rgba(20, 184, 166, 0.1); color: #14B8A6; cursor: default;">
              <i data-lucide="file-text"></i>
            </div>
            <h3 class="text-h4" style="margin-top: 8px;">Professional Reports</h3>
            <p class="text-sm text-secondary-color">Generate monthly tax breakdowns and summaries. Export data files directly in PDF or CSV formats.</p>
          </div>
        </div>
      </section>

      <!-- HOW IT WORKS -->
      <section style="margin-top: var(--spacing-3xl); text-align: center; border-top: 1px solid var(--color-border); padding-top: var(--spacing-3xl);">
        <h2 class="text-h2">Simple 3-Step Process</h2>
        <p class="text-secondary-color" style="margin-top: var(--spacing-xs);">Start tracking and growing your net worth in minutes.</p>
        
        <div class="grid-3" style="margin-top: var(--spacing-2xl);">
          <div style="display: flex; flex-direction: column; align-items: center; gap: var(--spacing-sm);">
            <div class="landing-step-icon">1</div>
            <h3 class="text-h4" style="margin-top: 8px;">Sign Up</h3>
            <p class="text-sm text-secondary-color" style="max-width: 250px;">Create a secure account on FinTrack with your email and password.</p>
          </div>
          <div style="display: flex; flex-direction: column; align-items: center; gap: var(--spacing-sm);">
            <div class="landing-step-icon">2</div>
            <h3 class="text-h4" style="margin-top: 8px;">Connect Data</h3>
            <p class="text-sm text-secondary-color" style="max-width: 250px;">Link mock bank savings and register payment cards to structure balances.</p>
          </div>
          <div style="display: flex; flex-direction: column; align-items: center; gap: var(--spacing-sm);">
            <div class="landing-step-icon">3</div>
            <h3 class="text-h4" style="margin-top: 8px;">Track & Grow</h3>
            <p class="text-sm text-secondary-color" style="max-width: 250px;">Review automated AI insights and watch your financial metrics grow.</p>
          </div>
        </div>
      </section>

      <!-- FOOTER -->
      <footer style="margin-top: var(--spacing-3xl); border-top: 1px solid var(--color-border); padding: var(--spacing-xl) 0; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: var(--spacing-md);">
        <div style="display: flex; align-items: center; gap: var(--spacing-xs);">
          <div class="logo-icon" style="width: 24px; height: 24px; font-size: 14px;">F</div>
          <span class="logo-text" style="font-size: 16px;">FinTrack</span>
        </div>
        <div style="display: flex; gap: var(--spacing-lg); font-size: 13px; color: var(--text-secondary);">
          <a href="#" class="footer-link">Privacy Policy</a>
          <a href="#" class="footer-link">Terms of Service</a>
          <a href="#" id="landing-help-link" class="footer-link">Help Center</a>
        </div>
        <div style="display: flex; gap: var(--spacing-md); color: var(--text-muted);">
          <i data-lucide="twitter" style="width: 18px; height: 18px; cursor: pointer;"></i>
          <i data-lucide="facebook" style="width: 18px; height: 18px; cursor: pointer;"></i>
          <i data-lucide="instagram" style="width: 18px; height: 18px; cursor: pointer;"></i>
        </div>
      </footer>

    </div>
  `;

  // Bind Event Listeners
  document.getElementById('landing-login-btn').onclick = () => navigate('login');
  document.getElementById('landing-signup-btn').onclick = () => navigate('signup');
  document.getElementById('hero-get-started').onclick = () => navigate('signup');
  
  // See Live Demo button (bypass login screens directly using default session)
  document.getElementById('hero-see-demo').onclick = () => {
    sessionStorage.setItem("fintrack_logged_in", "true");
    
    // Set headers
    const nameDropdown = document.getElementById('user-dropdown-name');
    const emailDropdown = document.getElementById('user-dropdown-email');
    const initialsDropdown = document.getElementById('avatar-initials');
    if (nameDropdown) nameDropdown.textContent = "Aastha Gulati";
    if (emailDropdown) emailDropdown.textContent = "aastha@example.com";
    if (initialsDropdown) initialsDropdown.textContent = "AG";

    showToast("Demo Active", "Logged in automatically with mock session details.", "success");
    navigate('dashboard');
  };

  document.getElementById('landing-help-link').onclick = (e) => {
    e.preventDefault();
    sessionStorage.setItem("fintrack_logged_in", "true");
    navigate('help');
  };

  if (window.lucide) window.lucide.createIcons();
};

// Bind to window app handle
window.app = window.app || {};
window.app.renderLandingView = renderLandingView;
export default renderLandingView;
