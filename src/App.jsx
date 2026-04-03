import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, ShoppingBag, Package, Users, LogOut, ChevronDown, ChevronUp, Plus, TrendingUp } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { dashboardStats, initialOrders, initialInventory, initialSellers } from './mockData';
import './Dashboard.css';

const Sidebar = () => {
  const location = useLocation();
  const navLinks = [
    { path: '/', label: 'Overview', icon: LayoutDashboard },
    { path: '/orders', label: 'Orders', icon: ShoppingBag },
    { path: '/inventory', label: 'Inventory', icon: Package },
    { path: '/sellers', label: 'Sellers', icon: Users },
  ];

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <div className="brand">NovaAdmin Pro</div>
      </div>
      <nav className="sidebar-nav">
        {navLinks.map(link => {
          const Icon = link.icon;
          return (
             <Link 
               key={link.path} 
               to={link.path} 
               className={`nav-item ${location.pathname === link.path ? 'active' : ''}`}
             >
               <Icon size={20} />
               <span>{link.label}</span>
             </Link>
          );
        })}
      </nav>
      <div className="sidebar-footer">
        <button className="nav-item logout-btn">
          <LogOut size={20} />
          <span>Exit</span>
        </button>
      </div>
    </aside>
  );
};

const DashboardOverview = ({ orders, inventory, sellers }) => {
  // Mock data for the chart
  const salesData = [
    { name: 'Mon', revenue: 4000 },
    { name: 'Tue', revenue: 3000 },
    { name: 'Wed', revenue: 2000 },
    { name: 'Thu', revenue: 2780 },
    { name: 'Fri', revenue: 1890 },
    { name: 'Sat', revenue: 2390 },
    { name: 'Sun', revenue: 3490 },
  ];

  return (
    <div className="dashboard-content">
      <header className="topbar">
        <h2>Executive Dashboard</h2>
        <div className="user-profile">Super Admin</div>
      </header>

      <div className="stats-grid">
        <div className="stat-card card">
          <h3 style={{display:'flex', alignItems:'center', gap:'0.5rem'}}>Total Revenue <TrendingUp size={16} color="var(--status-success)"/></h3>
          <div className="value">₹{dashboardStats.totalRevenue.toLocaleString('en-IN')}</div>
        </div>
        <div className="stat-card card" style={{borderLeft: "4px solid var(--accent-color)"}}>
          <h3>Total Orders</h3>
          <div className="value">{orders.length}</div>
        </div>
        <div className="stat-card card" style={{borderLeft: "4px solid var(--status-success)"}}>
          <h3>Registered Sellers</h3>
          <div className="value">{sellers.length}</div>
        </div>
        <div className="stat-card card" style={{borderLeft: "4px solid var(--status-warning)"}}>
          <h3>Total Items in Stock</h3>
          <div className="value">{inventory.reduce((sum, item) => sum + item.stock, 0)}</div>
        </div>
      </div>

      <div className="dashboard-tables" style={{gridTemplateColumns: '2fr 1fr', gap: '2rem'}}>
        <div className="table-card card" style={{ height: '400px', display: 'flex', flexDirection: 'column' }}>
          <div className="card-header">
            <h3>Weekly Sales Revenue</h3>
          </div>
          <div style={{ flex: 1, paddingRight: '1rem' }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={salesData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} tickFormatter={(val) => `₹${val/1000}k`} />
                <Tooltip cursor={{fill: '#f1f5f9'}} formatter={(value) => `₹${value.toLocaleString()}`} />
                <Bar dataKey="revenue" fill="var(--primary-color)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="table-card card">
          <div className="card-header">
            <h3>Recent Platform Activity</h3>
          </div>
          <div style={{padding: '0 1rem 1rem'}}>
             {orders.slice(0, 4).map(order => (
               <div key={order.id} style={{padding: '1rem', borderBottom: '1px solid #eee', display: 'flex', flexDirection: 'column', gap: '0.25rem'}}>
                 <div><strong>{order.customer}</strong> placed an order</div>
                 <div style={{fontSize: '0.875rem', color: '#334155'}}>For: <em>{order.items[0]}</em></div>
                 <div style={{fontSize: '0.75rem', color: 'var(--text-muted)'}}>{order.date}</div>
               </div>
             ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const OrdersView = ({ orders }) => {
  const [expandedId, setExpandedId] = useState(null);

  return (
    <div className="dashboard-content">
      <header className="topbar"><h2>Order Operations</h2></header>
      <div style={{padding: '2rem'}}>
        <div className="table-card card">
            <table>
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Customer</th>
                  <th>Date</th>
                  <th>Amount</th>
                  <th>Status</th>
                  <th>Details</th>
                </tr>
              </thead>
              <tbody>
                {orders.map(order => (
                  <React.Fragment key={order.id}>
                    <tr style={{cursor: 'pointer'}} onClick={() => setExpandedId(expandedId === order.id ? null : order.id)}>
                      <td><strong>{order.id}</strong></td>
                      <td>{order.customer}</td>
                      <td>{order.date}</td>
                      <td>₹{order.amount.toLocaleString('en-IN')}</td>
                      <td>
                        <span className={`badge badge-${
                          order.status === 'Delivered' ? 'success' : order.status === 'Pending' ? 'warning' : 'primary'
                        }`}>
                          {order.status}
                        </span>
                      </td>
                      <td>{expandedId === order.id ? <ChevronUp size={20}/> : <ChevronDown size={20}/>}</td>
                    </tr>
                    {expandedId === order.id && (
                      <tr className="expanded-row" style={{backgroundColor: '#f8fafc'}}>
                        <td colSpan="6">
                          <div style={{padding: '1rem 2rem', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem'}}>
                            <div>
                              <h4>Customer Demographics</h4>
                              <p><strong>Age:</strong> {order.customerAge}</p>
                              <p><strong>Shipping Address:</strong> {order.shippingAddress}</p>
                            </div>
                            <div>
                               <h4>Order Items Metadata</h4>
                               <ul style={{paddingLeft: '1rem'}}>
                                 {order.items.map((item, idx) => <li key={idx}>{item}</li>)}
                               </ul>
                            </div>
                          </div>
                        </td>
                      </tr>
                    )}
                  </React.Fragment>
                ))}
              </tbody>
            </table>
        </div>
      </div>
    </div>
  );
};

const InventoryView = ({ inventory }) => (
  <div className="dashboard-content">
    <header className="topbar"><h2>Warehouse Inventory Control</h2></header>
    <div style={{padding: '2rem'}}>
      <div className="table-card card">
          <div className="card-header">
            <h3>All Products in Network</h3>
            <button className="btn-primary">Add Product</button>
          </div>
          <table>
            <thead>
              <tr>
                <th>Product Name</th>
                <th>Category</th>
                <th>Metadata / Specs</th>
                <th>Stock Left</th>
                <th>Brand Seller</th>
              </tr>
            </thead>
            <tbody>
              {inventory.map(item => (
                <tr key={item.id}>
                  <td>
                    <div style={{display:'flex', alignItems:'center', gap:'1rem'}}>
                      <img src={item.image} alt="" style={{width: '40px', height: '40px', objectFit:'contain', background:'#f1f5f9', borderRadius:'4px'}}/>
                      <strong>{item.name}</strong>
                    </div>
                  </td>
                  <td><span className="badge" style={{background: '#e2e8f0', color: '#334155'}}>{item.category}</span></td>
                  <td style={{color: 'var(--text-muted)', fontSize: '0.875rem'}}>{item.specs}</td>
                  <td style={{color: item.stock < 15 ? 'var(--status-danger)' : 'inherit', fontWeight: item.stock < 15 ? 'bold' : 'normal'}}>
                    {item.stock} Units
                  </td>
                  <td>{item.seller}</td>
                </tr>
              ))}
            </tbody>
          </table>
      </div>
    </div>
  </div>
);

const SellersView = ({ sellers, setSellers }) => {
  const [showForm, setShowForm] = useState(false);
  const [newSeller, setNewSeller] = useState({ name: '', brand: '', age: '', location: '', address: '' });

  const handleAdd = (e) => {
    e.preventDefault();
    setSellers(prev => [...prev, {
      id: `S${prev.length + 1}`,
      ...newSeller,
      products: 0,
      rating: 5.0
    }]);
    setNewSeller({ name: '', brand: '', age: '', location: '', address: '' });
    setShowForm(false);
  };

  return (
    <div className="dashboard-content">
      <header className="topbar">
        <h2>Registered Sellers Network</h2>
        <button className="btn-primary" onClick={() => setShowForm(!showForm)}>
          <Plus size={18}/> Add Partner
        </button>
      </header>
      
      <div style={{padding: '2rem'}}>
        {showForm && (
          <form className="card" onSubmit={handleAdd} style={{padding: '2rem', marginBottom: '2rem', display: 'flex', flexDirection: 'column', gap: '1rem'}}>
            <h3>Onboard New Seller</h3>
            <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem'}}>
              <input type="text" placeholder="Seller Name" required value={newSeller.name} onChange={e => setNewSeller({...newSeller, name: e.target.value})} />
              <input type="number" placeholder="Age" required value={newSeller.age} onChange={e => setNewSeller({...newSeller, age: e.target.value})} />
              <input type="text" placeholder="Brand / Store Name" required value={newSeller.brand} onChange={e => setNewSeller({...newSeller, brand: e.target.value})} />
              <input type="text" placeholder="City Location (e.g. Pune, MH)" required value={newSeller.location} onChange={e => setNewSeller({...newSeller, location: e.target.value})} />
            </div>
            <textarea placeholder="Full Registered Address" rows="3" required value={newSeller.address} onChange={e => setNewSeller({...newSeller, address: e.target.value})} style={{padding: '0.75rem', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)'}}></textarea>
            <div style={{alignSelf: 'flex-end', display: 'flex', gap: '1rem'}}>
               <button type="button" className="btn-secondary" onClick={() => setShowForm(false)}>Cancel</button>
               <button type="submit" className="btn-primary">Register Seller</button>
            </div>
          </form>
        )}

        <div className="table-card card">
            <table>
              <thead>
                <tr>
                  <th>Seller Rep</th>
                  <th>Brand/Store</th>
                  <th>Age Data</th>
                  <th>Metadata Address</th>
                  <th>Catalog Size</th>
                </tr>
              </thead>
              <tbody>
                {sellers.map(seller => (
                  <tr key={seller.id}>
                    <td><strong>{seller.name}</strong></td>
                    <td><span className="badge badge-warning">{seller.brand}</span></td>
                    <td>{seller.age} yrs</td>
                    <td>
                      <div>{seller.location}</div>
                      <div style={{fontSize: '0.75rem', color: 'var(--text-muted)'}}>{seller.address}</div>
                    </td>
                    <td>{seller.products} items</td>
                  </tr>
                ))}
              </tbody>
            </table>
        </div>
      </div>
    </div>
  );
};


function App() {
  const [orders] = useState(initialOrders);
  const [inventory] = useState(initialInventory);
  const [sellers, setSellers] = useState(initialSellers);

  return (
    <Router>
      <div className="admin-layout">
        <Sidebar />
        <main className="main-area">
          <Routes>
            <Route path="/" element={<DashboardOverview orders={orders} inventory={inventory} sellers={sellers} />} />
            <Route path="/orders" element={<OrdersView orders={orders} />} />
            <Route path="/inventory" element={<InventoryView inventory={inventory} />} />
            <Route path="/sellers" element={<SellersView sellers={sellers} setSellers={setSellers} />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
