/*
  FinTrack - Admin Panel Controller
*/

import { getAppState } from './data.js';
import { formatCurrency } from './dashboard.js';
import { showToast } from './app.js';

const renderAdminView = () => {
  const content = document.getElementById('main-content');
  if (!content) return;

  const state = getAppState();
  const currency = state.user.currency || 'INR';

  // Mock Admin users list
  const mockUsers = [
    { id: "U001", name: "Aastha Gulati", email: "aastha@example.com", joined: "2026-06-14", status: "Active" },
    { id: "U002", name: "Rohan Sharma", email: "rohan@example.com", joined: "2026-06-20", status: "Active" },
    { id: "U003", name: "Neha Patel", email: "neha@example.com", joined: "2026-06-25", status: "Suspended" }
  ];

  content.innerHTML = `
    <div style="display: flex; flex-direction: column; gap: var(--spacing-lg); animation: pageFadeIn 0.3s ease-out;">
      
      <!-- HEADER PANEL -->
      <div>
        <h1 class="text-h1">Admin Console</h1>
        <p class="text-secondary-color" style="margin-top: 4px;">Monitor system activities and user profiles</p>
      </div>

      <!-- SYSTEM METRICS GRID -->
      <section class="grid-4">
        <div class="card">
          <p class="text-caption text-label text-muted-color">Total System Users</p>
          <p class="text-display" style="font-weight: 700; margin-top: 4px;">1,240</p>
        </div>
        <div class="card">
          <p class="text-caption text-label text-muted-color">Processed Transactions</p>
          <p class="text-display" style="font-weight: 700; margin-top: 4px;">18,924</p>
        </div>
        <div class="card">
          <p class="text-caption text-label text-muted-color">Active Sessions Today</p>
          <p class="text-display" style="font-weight: 700; margin-top: 4px;">342</p>
        </div>
        <div class="card">
          <p class="text-caption text-label text-muted-color">Server Latency</p>
          <p class="text-display text-success" style="font-weight: 700; margin-top: 4px;">12ms</p>
        </div>
      </section>

      <!-- USERS TABLE -->
      <section class="card" style="padding: 0; overflow: hidden;">
        <div class="p-md" style="border-bottom: 1px solid var(--color-border); display: flex; justify-content: space-between; align-items: center; background-color: var(--bg-page);">
          <h3 class="text-h3" style="font-size: 14px;">User Directory</h3>
        </div>
        
        <div class="table-container">
          <table class="table">
            <thead>
              <tr>
                <th>User Profile</th>
                <th>Joined Date</th>
                <th>Status</th>
                <th style="text-align: center; width: 150px;">Actions</th>
              </tr>
            </thead>
            <tbody>
              ${mockUsers.map(u => `
                <tr>
                  <td>
                    <div>
                      <p style="font-weight: 600; color: var(--text-headings);">${u.name}</p>
                      <p class="text-sm text-secondary-color">${u.email}</p>
                    </div>
                  </td>
                  <td class="text-sm text-secondary-color">${u.joined}</td>
                  <td>
                    <span class="badge ${u.status === 'Active' ? 'badge-completed' : 'badge-failed'}">${u.status}</span>
                  </td>
                  <td style="text-align: center;">
                    <button class="btn btn-secondary admin-toggle-user" data-id="${u.id}" data-status="${u.status}" style="padding: 4px 10px; font-size: 11px;">
                      ${u.status === 'Active' ? 'Suspend' : 'Activate'}
                    </button>
                  </td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </section>

    </div>
  `;

  document.querySelectorAll('.admin-toggle-user').forEach(btn => {
    btn.onclick = () => {
      const id = btn.getAttribute('data-id');
      const status = btn.getAttribute('data-status');
      const newStatus = status === 'Active' ? 'Suspended' : 'Active';
      showToast("User Status Updated", `User ${id} has been set to ${newStatus}.`, "success");
      renderAdminView();
    };
  });

  if (window.lucide) window.lucide.createIcons();
};

window.app = window.app || {};
window.app.renderAdminView = renderAdminView;
export default renderAdminView;
