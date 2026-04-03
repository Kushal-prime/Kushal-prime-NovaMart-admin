# NovaAdmin Pro - Vanilla JS Frontend

This is the admin dashboard for the NovaMart platform. It is fully built with Native HTML, CSS, and Vanilla JavaScript, ensuring incredibly quick start times and minimal bundle size overhead. 

The previous React components have been decoupled, and the project is now designed as a Single Page Application (SPA) driven strictly by native ES6 modules.

## How to Start the Frontend

We retained `Vite` exclusively as a lightning-fast development server. This solves the browser's CORS restrictions and properly renders ES module-based JavaScript.

1. **Install Dependencies**
   First time only. We still need `Vite` which requires `node_modules` locally installed.
   ```bash
   npm install
   ```
2. **Start the Development Server**
   ```bash
   npm run dev
   ```
3. Look at your terminal output! Usually, it will provide you a link similar to `http://localhost:5174/` where the dashboard is now actively hosted live.

> **Note:** Do not open `index.html` manually via double click. Web browsers block `import` and `export` statements run via the local filesystem (`file://` schema) for security purposes. Always use `npm run dev`.
