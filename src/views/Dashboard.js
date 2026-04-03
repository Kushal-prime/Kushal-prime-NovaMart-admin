import { store } from '../store.js';

export class Dashboard {
  render() {
    const orders = store.orders;
    const sellers = store.sellers;
    const inventory = store.inventory;

    // Custom CSS Chart implementation mapping to replace Recharts
    const salesData = [
      { name: 'Mon', revenue: 4000 },
      { name: 'Tue', revenue: 3000 },
      { name: 'Wed', revenue: 2000 },
      { name: 'Thu', revenue: 2780 },
      { name: 'Fri', revenue: 1890 },
      { name: 'Sat', revenue: 2390 },
      { name: 'Sun', revenue: 3490 },
    ];
    
    // Find max to scale height percentages relative to 100%
    const maxRev = Math.max(...salesData.map(d => d.revenue));

    const chartBarsHtml = salesData.map(data => {
      const heightPerc = (data.revenue / maxRev) * 100;
      return `
        <div style="display: flex; flex-direction: column; align-items: center; justify-content: flex-end; height: 100%; gap: 0.5rem; flex: 1;">
          <div class="chart-tooltip" style="font-size: 10px; color:transparent; transition: color 0.2s;">₹${data.revenue}</div>
          <div style="width: 80%; background-color: var(--primary-color); height: ${heightPerc}%; border-radius: 4px 4px 0 0; cursor: pointer;"
               onmouseover="this.previousElementSibling.style.color='var(--text-dark)'"
               onmouseout="this.previousElementSibling.style.color='transparent'">
          </div>
          <div style="font-size: 0.75rem; color: var(--text-muted);">${data.name}</div>
        </div>
      `;
    }).join('');

    const recentOrdersHtml = orders.slice(0, 4).map(order => `
       <div style="padding: 1rem; border-bottom: 1px solid #eee; display: flex; flex-direction: column; gap: 0.25rem;">
         <div><strong>${order.customer}</strong> placed an order</div>
         <div style="font-size: 0.875rem; color: #334155;">For: <em>${order.items[0]}</em></div>
         <div style="font-size: 0.75rem; color: var(--text-muted);">${order.date}</div>
       </div>
    `).join('');

    return `
      <div class="dashboard-content">
        <header class="topbar">
          <h2>Executive Dashboard</h2>
          <div class="user-profile">Super Admin</div>
        </header>

        <div class="stats-grid">
          <div class="stat-card card">
            <h3 style="display:flex; align-items:center; gap:0.5rem;">Total Revenue <i data-lucide="trending-up" width="16" height="16" color="var(--status-success)"></i></h3>
            <div class="value">₹${store.dashboardStats.totalRevenue.toLocaleString('en-IN')}</div>
          </div>
          <div class="stat-card card" style="border-left: 4px solid var(--accent-color);">
            <h3>Total Orders</h3>
            <div class="value">${orders.length}</div>
          </div>
          <div class="stat-card card" style="border-left: 4px solid var(--status-success);">
            <h3>Registered Sellers</h3>
            <div class="value">${sellers.length}</div>
          </div>
          <div class="stat-card card" style="border-left: 4px solid var(--status-warning);">
            <h3>Total Items in Stock</h3>
            <div class="value">${inventory.reduce((sum, item) => sum + item.stock, 0)}</div>
          </div>
        </div>

        <div class="dashboard-tables" style="grid-template-columns: 2fr 1fr; gap: 2rem;">
          <div class="table-card card" style="height: 400px; display: flex; flex-direction: column;">
            <div class="card-header">
              <h3>Weekly Sales Revenue</h3>
            </div>
            <div style="flex: 1; padding-right: 1rem; padding-bottom: 1rem;">
              <div style="display: flex; height: 100%; align-items: flex-end; gap: 10px; width: 100%;">
                 ${chartBarsHtml}
              </div>
            </div>
          </div>

          <div class="table-card card">
            <div class="card-header">
              <h3>Recent Platform Activity</h3>
            </div>
            <div style="padding: 0 1rem 1rem;">
               ${recentOrdersHtml}
            </div>
          </div>
        </div>
      </div>
    `;
  }

  afterRender() {}
}
