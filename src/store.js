import { dashboardStats, initialOrders, initialInventory, initialSellers } from './mockData.js';

class Store {
  constructor() {
    this.dashboardStats = dashboardStats;
    this.orders = JSON.parse(localStorage.getItem('admin_orders')) || initialOrders;
    this.inventory = JSON.parse(localStorage.getItem('admin_inventory')) || initialInventory;
    this.sellers = JSON.parse(localStorage.getItem('admin_sellers')) || initialSellers;
  }

  save() {
    localStorage.setItem('admin_orders', JSON.stringify(this.orders));
    localStorage.setItem('admin_inventory', JSON.stringify(this.inventory));
    localStorage.setItem('admin_sellers', JSON.stringify(this.sellers));
    window.dispatchEvent(new Event('storeDataChanged'));
  }
}

export const store = new Store();
