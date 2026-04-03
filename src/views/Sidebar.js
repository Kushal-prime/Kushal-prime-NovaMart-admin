export class Sidebar {
  constructor(containerId = 'sidebar-root') {
    this.container = document.getElementById(containerId);
    
    window.addEventListener('hashchange', () => this.render());
  }

  render() {
    if (!this.container) return;
    
    const path = (window.location.hash.replace(/^#/, '') || '/');

    const links = [
      { path: '/', label: 'Overview', icon: 'layout-dashboard' }
    ];

    const linksHtml = links.map(link => `
      <a href="#${link.path}" class="nav-item ${path === link.path ? 'active' : ''}">
        <i data-lucide="${link.icon}" width="20" height="20"></i>
        <span>${link.label}</span>
      </a>
    `).join('');

    this.container.innerHTML = `
      <aside class="sidebar" style="height: 100vh;">
        <div class="sidebar-header">
          <div class="brand">NovaAdmin Pro</div>
        </div>
        <nav class="sidebar-nav">
          ${linksHtml}
          <div style="padding: 1rem; color: #64748b; font-size: 0.8rem; text-align: center;">
             Other pages disabled per instructions
          </div>
        </nav>
        <div class="sidebar-footer">
          <button class="nav-item logout-btn">
            <i data-lucide="log-out" width="20" height="20"></i>
            <span>Exit</span>
          </button>
        </div>
      </aside>
    `;
    
    if (window.lucide) window.lucide.createIcons();
  }
}
