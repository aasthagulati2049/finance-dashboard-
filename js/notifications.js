/*
  FinTrack - Notifications Controller
*/

import { getAppState, saveAppState, markAllNotificationsAsRead, deleteNotification } from './data.js';
import { refreshNotifBadge, showToast } from './app.js';

const renderNotificationsView = () => {
  const content = document.getElementById('main-content');
  if (!content) return;

  const state = getAppState();

  content.innerHTML = `
    <div style="display: flex; flex-direction: column; gap: var(--spacing-lg); animation: pageFadeIn 0.3s ease-out;">
      
      <!-- HEADER PANEL -->
      <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: var(--spacing-sm);">
        <div>
          <h1 class="text-h1">Notifications</h1>
          <p class="text-secondary-color" style="margin-top: 4px;">Track alert logs, triggers, and updates</p>
        </div>
        
        <div style="display: flex; gap: var(--spacing-sm);">
          <button id="notif-read-all" class="btn btn-secondary">Mark all read</button>
        </div>
      </div>

      <!-- NOTIFICATIONS LIST -->
      <section class="card" style="padding: 0; overflow: hidden;">
        <div style="display: flex; flex-direction: column;" id="notif-list-container">
          <!-- Loaded dynamically -->
        </div>
      </section>

    </div>
  `;

  const renderList = () => {
    const container = document.getElementById('notif-list-container');
    if (!container) return;

    const notifs = state.notifications;

    if (notifs.length === 0) {
      container.innerHTML = `
        <div style="padding: 48px; text-align: center; color: var(--text-muted);">
          You're all caught up! No notifications.
        </div>
      `;
      return;
    }

    container.innerHTML = notifs.map(n => {
      let icon = "bell";
      let colorClass = "text-primary-color";
      if (n.type === 'alert') { icon = "alert-triangle"; colorClass = "text-warning"; }
      else if (n.type === 'success') { icon = "check-circle"; colorClass = "text-success"; }
      else if (n.type === 'error') { icon = "x-circle"; colorClass = "text-danger"; }

      return `
        <div style="display: flex; gap: var(--spacing-md); align-items: flex-start; padding: var(--spacing-md) var(--spacing-lg); border-bottom: 1px solid var(--color-border); background-color: ${n.read ? 'transparent' : 'rgba(59,130,246,0.02)'};">
          <div style="margin-top: 2px;" class="${colorClass}"><i data-lucide="${icon}" style="width: 18px; height: 18px;"></i></div>
          <div style="flex: 1;">
            <div style="display: flex; gap: 8px; align-items: center;">
              <h4 class="text-h4" style="font-size: 13px;">${n.title}</h4>
              ${n.read ? '' : '<span style="display: inline-block; width: 6px; height: 6px; background-color: var(--color-primary-blue); border-radius: 50%;"></span>'}
            </div>
            <p class="text-sm text-secondary-color" style="margin-top: 2px;">${n.desc}</p>
            <span class="text-caption text-muted-color" style="margin-top: 4px; display: inline-block;">${n.time}</span>
          </div>
          <button class="icon-btn notif-row-delete" data-id="${n.id}" style="width: 28px; height: 28px;">
            <i data-lucide="trash-2" style="width: 12px; height: 12px;"></i>
          </button>
        </div>
      `;
    }).join("");

    if (window.lucide) window.lucide.createIcons();

    // Bind delete clicks
    document.querySelectorAll('.notif-row-delete').forEach(btn => {
      btn.onclick = (e) => {
        e.stopPropagation();
        const id = btn.getAttribute('data-id');
        deleteNotification(id);
        refreshNotifBadge();
        renderNotificationsView();
      };
    });
  };

  document.getElementById('notif-read-all').onclick = () => {
    markAllNotificationsAsRead();
    refreshNotifBadge();
    showToast("Notifications Read", "All logs set to read.", "success");
    renderNotificationsView();
  };

  renderList();
};

// Renders inside the small Header bell absolute dropdown popover
const renderNotificationsDropdown = () => {
  const dropdown = document.getElementById('notifications-dropdown');
  if (!dropdown) return;

  const state = getAppState();
  const unreadNotifs = state.notifications.filter(n => !n.read);

  if (unreadNotifs.length === 0) {
    dropdown.innerHTML = `
      <div class="p-md" style="text-align: center; color: var(--text-muted); font-size: 12px;">
        No unread notifications.
      </div>
      <div class="dropdown-divider"></div>
      <div class="dropdown-item" style="justify-content: center; font-size: 12px; font-weight: 600;" data-tab="notifications">
        View All Notifications
      </div>
    `;
    return;
  }

  dropdown.innerHTML = `
    <div class="p-md" style="font-weight: 600; color: var(--text-headings); border-bottom: 1px solid var(--color-border); display: flex; justify-content: space-between; align-items: center;">
      <span>Alerts (${unreadNotifs.length})</span>
      <a href="#" id="dropdown-mark-read-all" style="font-size: 11px; font-weight: 500;">Mark all read</a>
    </div>
    <div style="max-height: 250px; overflow-y: auto;">
      ${unreadNotifs.map(n => `
        <div class="dropdown-item" style="align-items: flex-start; gap: var(--spacing-sm); border-bottom: 1px solid var(--color-divider); padding: var(--spacing-sm) var(--spacing-md);" data-tab="notifications">
          <div style="margin-top: 2px;"><i data-lucide="${n.type === 'alert' ? 'alert-triangle' : 'info'}" style="width: 14px; height: 14px; color: var(--color-primary-blue);"></i></div>
          <div style="flex: 1;">
            <p style="font-weight: 600; font-size: 12px; color: var(--text-headings);">${n.title}</p>
            <p class="text-sm text-secondary-color" style="font-size: 11px; line-height: 1.4; margin-top: 2px;">${n.desc}</p>
          </div>
        </div>
      `).join("")}
    </div>
    <div class="dropdown-item" style="justify-content: center; font-size: 12px; font-weight: 600; padding: 12px;" data-tab="notifications">
      View All Notifications
    </div>
  `;

  if (window.lucide) window.lucide.createIcons();

  // Mark all read links
  document.getElementById('dropdown-mark-read-all').onclick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    markAllNotificationsAsRead();
    refreshNotifBadge();
    renderNotificationsDropdown();
    showToast("Notifications Read", "All logs set to read.", "success");
  };

  // Click on "View All" redirects tab
  dropdown.querySelectorAll('.dropdown-item').forEach(item => {
    item.addEventListener('click', () => {
      window.app.navigate('notifications');
    });
  });
};

window.app = window.app || {};
window.app.renderNotificationsView = renderNotificationsView;
window.app.renderNotificationsDropdown = renderNotificationsDropdown;
export default renderNotificationsView;
