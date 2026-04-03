export class Router {
  constructor(routes, rootElementId = 'app-root') {
    this.routes = routes;
    this.rootElementId = rootElementId;
    this.currentView = null;
    
    window.addEventListener('hashchange', () => this.navigate(window.location.hash));
    
    window.addEventListener('storeDataChanged', () => {
      if (this.currentView && typeof this.currentView.render === 'function') {
        const root = document.getElementById(this.rootElementId);
        if (root) {
          root.innerHTML = this.currentView.render();
          if (typeof this.currentView.afterRender === 'function') {
            this.currentView.afterRender();
          }
          window.dispatchEvent(new Event('appRerendered'));
        }
      }
    });

    window.addEventListener('load', () => this.navigate(window.location.hash || '#/'));
  }

  navigate(hash) {
    const root = document.getElementById(this.rootElementId);
    if (!root) return;

    const path = hash.replace(/^#/, '') || '/';
    let viewClass = this.routes[path];
    
    if (!viewClass && this.routes['/']) viewClass = this.routes['/'];

    this.currentView = new viewClass();
    root.innerHTML = this.currentView.render();
    
    if (typeof this.currentView.afterRender === 'function') {
      this.currentView.afterRender();
    }
    
    window.dispatchEvent(new Event('appRerendered'));
    window.scrollTo(0, 0);
  }
}
