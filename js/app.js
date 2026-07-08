/*
  FinTrack - Application Orchestrator & Router
  Manages page states, global components (sidebar, header, dropdowns, toasts, modals) and themes.
*/

import { getAppState, saveAppState } from './data.js';

// --- View Registration ---
const VIEWS = {
  landing: null,
  auth: null,
  dashboard: null,
  transactions: null,
  wallet: null,
  budget: null,
  analytics: null,
  ai: null,
  reports: null,
  profile: null,
  settings: null,
  notifications: null,
  help: null,
  admin: null
};

// Global active tab tracker
let currentTab = 'dashboard';

// --- Theme Management ---
const initTheme = () => {
  const state = getAppState();
  const themeToggle = document.getElementById('theme-toggle');
  const themeIcon = document.getElementById('theme-icon');
  
  const applyTheme = (theme) => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
      themeIcon.setAttribute('data-lucide', 'sun');
    } else {
      document.documentElement.classList.remove('dark');
      themeIcon.setAttribute('data-lucide', 'moon');
    }
    // Re-render lucide icons to display correctly
    if (window.lucide) window.lucide.createIcons();
  };

  // Check saved theme or OS preference
  let currentTheme = state.user.theme;
  if (!currentTheme) {
    currentTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  
  applyTheme(currentTheme);

  themeToggle.addEventListener('click', () => {
    const state = getAppState();
    const newTheme = document.documentElement.classList.contains('dark') ? 'light' : 'dark';
    state.user.theme = newTheme;
    saveAppState(state);
    applyTheme(newTheme);
    showToast("Theme Updated", `Switched to ${newTheme} mode.`, "info");
  });
};

// --- Sidebar Collapse Toggling ---
const initSidebar = () => {
  const sidebar = document.getElementById('app-sidebar');
  const toggleBtn = document.getElementById('sidebar-toggle');
  
  toggleBtn.addEventListener('click', () => {
    sidebar.classList.toggle('collapsed');
    // Save to localStorage state if needed
  });
};

// --- Dropdown Management (Notifications, Avatar) ---
const initDropdowns = () => {
  const triggers = [
    { buttonId: 'avatar-trigger', menuId: 'user-dropdown' },
    { buttonId: 'notification-btn', menuId: 'notifications-dropdown' }
  ];

  triggers.forEach(({ buttonId, menuId }) => {
    const btn = document.getElementById(buttonId);
    const menu = document.getElementById(menuId);
    
    if (btn && menu) {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        
        // Close others
        triggers.forEach(t => {
          if (t.menuId !== menuId) {
            document.getElementById(t.menuId).classList.remove('active');
          }
        });
        
        menu.classList.toggle('active');
        
        // Special case: Load notifications on open
        if (menuId === 'notifications-dropdown' && menu.classList.contains('active')) {
          if (window.app && window.app.renderNotificationsDropdown) {
            window.app.renderNotificationsDropdown();
          }
        }
      });
    }
  });

  // Close dropdowns on outside click
  document.addEventListener('click', () => {
    triggers.forEach(({ menuId }) => {
      const menu = document.getElementById(menuId);
      if (menu) menu.classList.remove('active');
    });
  });
};

// --- Global Search Router ---
const initGlobalSearch = () => {
  const searchInput = document.getElementById('global-search');
  searchInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      const query = searchInput.value.trim();
      navigate('transactions');
      
      // Delay to let the view render, then set the input and trigger search
      setTimeout(() => {
        const listSearchInput = document.getElementById('txn-search-input');
        if (listSearchInput) {
          listSearchInput.value = query;
          listSearchInput.dispatchEvent(new Event('input', { bubbles: true }));
        }
      }, 50);
    }
  });
};

// --- Toast Alerts Engine ---
export const showToast = (title, desc = "", type = "info") => {
  const container = document.getElementById('toast-container');
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  
  // Set matching icon
  let iconName = 'info';
  if (type === 'success') iconName = 'check-circle';
  if (type === 'error') iconName = 'x-circle';
  if (type === 'warning') iconName = 'alert-triangle';

  toast.innerHTML = `
    <div class="toast-icon"><i data-lucide="${iconName}" style="width: 18px; height: 18px;"></i></div>
    <div class="toast-content">
      <div class="toast-title">${title}</div>
      ${desc ? `<div class="toast-desc">${desc}</div>` : ''}
    </div>
    <button class="icon-btn" style="width: 20px; height: 20px; background: none; border: none; cursor: pointer; color: var(--text-muted);">
      <i data-lucide="x" style="width: 14px; height: 14px;"></i>
    </button>
  `;

  // Append toast
  container.appendChild(toast);
  if (window.lucide) window.lucide.createIcons();

  // Close click
  const closeBtn = toast.querySelector('button');
  closeBtn.addEventListener('click', () => {
    removeToast(toast);
  });

  // Auto-dismiss after 4 seconds
  setTimeout(() => {
    removeToast(toast);
  }, 4000);
};

const removeToast = (toast) => {
  if (toast.parentNode) {
    toast.classList.add('removing');
    setTimeout(() => {
      if (toast.parentNode) toast.parentNode.removeChild(toast);
    }, 200);
  }
};

// --- Dialog / Overlay Modals Control ---
export const showModal = (modalId, callbackOnConfirm = null) => {
  const overlay = document.getElementById(modalId);
  if (!overlay) return;

  overlay.classList.add('active');
  
  // Clean listeners on close triggers
  const closeElements = overlay.querySelectorAll('.modal-close-btn');
  closeElements.forEach(el => {
    el.onclick = () => hideModal(modalId);
  });

  // If confirm modal, hook up OK trigger
  if (modalId === 'confirm-modal' && callbackOnConfirm) {
    const okBtn = document.getElementById('confirm-ok-btn');
    okBtn.onclick = () => {
      callbackOnConfirm();
      hideModal(modalId);
    };
  }
};

export const hideModal = (modalId) => {
  const overlay = document.getElementById(modalId);
  if (overlay) {
    overlay.classList.remove('active');
  }
};

// --- Application Router / Navigator ---
export const navigate = (tabName) => {
  const appShell = document.getElementById('app-shell');
  const viewAuth = document.getElementById('view-auth');
  const viewLanding = document.getElementById('view-landing');

  // Verify auth session
  const isLoggedIn = sessionStorage.getItem("fintrack_logged_in") === "true";

  if (!isLoggedIn) {
    appShell.style.display = 'none';
    if (tabName === 'login' || tabName === 'signup') {
      viewLanding.style.display = 'none';
      viewAuth.style.display = 'block';
      if (window.app && window.app.renderAuthView) {
        window.app.renderAuthView(tabName);
      }
    } else {
      viewAuth.style.display = 'none';
      viewLanding.style.display = 'block';
      if (window.app && window.app.renderLandingView) {
        window.app.renderLandingView();
      }
    }
    return;
  }

  // User is logged in
  viewLanding.style.display = 'none';
  viewAuth.style.display = 'none';
  appShell.style.display = 'flex';
  
  currentTab = tabName;

  // Update navigation classes (Sidebar and Mobile bottom bar)
  const navSelectors = ['.sidebar-menu .menu-item', '.bottom-nav .bottom-nav-item', '.dropdown-item'];
  navSelectors.forEach(selector => {
    document.querySelectorAll(selector).forEach(item => {
      if (item.getAttribute('data-tab') === tabName) {
        item.classList.add('active');
      } else {
        item.classList.remove('active');
      }
    });
  });

  // Execute specific render logic for target panel
  const renderFnName = `render${tabName.charAt(0).toUpperCase() + tabName.slice(1)}View`;
  if (window.app && window.app[renderFnName]) {
    // Show skeleton loaders on content area before rendering
    renderSkeletonLoader();
    setTimeout(() => {
      window.app[renderFnName]();
      if (window.lucide) window.lucide.createIcons();
    }, 200); // Subtle delay to simulate loading feel
  } else {
    // Fallback display
    const content = document.getElementById('main-content');
    content.innerHTML = `
      <div class="card" style="text-align: center; padding: 48px;">
        <h2 class="text-h2">Coming Soon</h2>
        <p class="text-secondary-color" style="margin-top: 8px;">The ${tabName} page is currently under active development.</p>
      </div>
    `;
    if (window.lucide) window.lucide.createIcons();
  }
};

const renderSkeletonLoader = () => {
  const content = document.getElementById('main-content');
  content.innerHTML = `
    <div style="display: flex; flex-direction: column; gap: 24px; animation: pageFadeIn 0.2s;">
      <div style="display: flex; justify-content: space-between; align-items: center;">
        <div class="skeleton" style="height: 32px; width: 200px;"></div>
        <div class="skeleton" style="height: 40px; width: 120px; border-radius: var(--radius-md);"></div>
      </div>
      <div class="grid-4">
        <div class="card"><div class="skeleton" style="height: 80px; width: 100%;"></div></div>
        <div class="card"><div class="skeleton" style="height: 80px; width: 100%;"></div></div>
        <div class="card"><div class="skeleton" style="height: 80px; width: 100%;"></div></div>
        <div class="card"><div class="skeleton" style="height: 80px; width: 100%;"></div></div>
      </div>
      <div class="grid-cols-2-1">
        <div class="card"><div class="skeleton" style="height: 250px; width: 100%;"></div></div>
        <div class="card"><div class="skeleton" style="height: 250px; width: 100%;"></div></div>
      </div>
    </div>
  `;
};

// --- Notification Badge Helper ---
export const refreshNotifBadge = () => {
  const state = getAppState();
  const unreadCount = state.notifications.filter(n => !n.read).length;
  const badge = document.getElementById('notification-badge');
  if (badge) {
    if (unreadCount > 0) {
      badge.textContent = unreadCount;
      badge.style.display = 'flex';
    } else {
      badge.style.display = 'none';
    }
  }
};

// --- Initialization Block ---
document.addEventListener('DOMContentLoaded', () => {
  // Init core UI controllers
  initTheme();
  initSidebar();
  initDropdowns();
  initGlobalSearch();
  refreshNotifBadge();

  // Global window handle for routing and alerts
  window.app = window.app || {};
  window.app.showToast = showToast;
  window.app.showModal = showModal;
  window.app.hideModal = hideModal;
  window.app.navigate = navigate;
  window.app.refreshNotifBadge = refreshNotifBadge;

  // Bind Navigation Tabs Actions (Sidebar and bottom-nav)
  const navElements = [
    ...document.querySelectorAll('.sidebar-menu .menu-item'),
    ...document.querySelectorAll('.bottom-nav .bottom-nav-item'),
    ...document.querySelectorAll('.dropdown-item'),
    document.getElementById('header-settings-btn')
  ];

  navElements.forEach(el => {
    if (el) {
      el.addEventListener('click', (e) => {
        const tab = el.getAttribute('data-tab');
        if (tab) {
          e.preventDefault();
          navigate(tab);
        }
      });
    }
  });

  // Logout button
  const logoutBtn = document.getElementById('logout-btn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', (e) => {
      e.preventDefault();
      sessionStorage.removeItem("fintrack_logged_in");
      showToast("Logged Out", "You have successfully signed out.", "success");
      navigate('landing');
    });
  }

  // Load correct entry route
  const isLoggedIn = sessionStorage.getItem("fintrack_logged_in") === "true";
  if (isLoggedIn) {
    // Populate header profile data
    const state = getAppState();
    const nameDropdown = document.getElementById('user-dropdown-name');
    const emailDropdown = document.getElementById('user-dropdown-email');
    const initialsDropdown = document.getElementById('avatar-initials');
    
    if (nameDropdown) nameDropdown.textContent = state.user.fullName;
    if (emailDropdown) emailDropdown.textContent = state.user.email;
    if (initialsDropdown) initialsDropdown.textContent = state.user.fullName.split(" ").map(w => w[0]).join("");
    
    // Check if user is admin (email comparison)
    const isAdmin = state.user.email === 'admin@fintrack.com' || state.user.isAdmin;
    const adminItem = document.getElementById('admin-dropdown-item');
    if (adminItem) adminItem.style.display = isAdmin ? 'flex' : 'none';

    navigate('dashboard');
  } else {
    navigate('landing');
  }
});

// Import dynamically all page scripts
import './landing.js';
import './auth.js';
import './dashboard.js';
import './transactions.js';
import './wallet.js';
import './budget.js';
import './analytics.js';
import './ai.js';
import './reports.js';
import './profile.js';
import './settings.js';
import './notifications.js';
import './help.js';
import './admin.js';
import './charts.js';
