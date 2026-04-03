export const dashboardStats = {
  totalRevenue: 2450000,
  totalOrders: 1245,
  activeSellers: 84,
  warehouseUtilization: "76%"
};

export const initialOrders = [
  { 
    id: "ORD-9201", customer: "Alice Johnson", customerAge: 29, 
    shippingAddress: "45 Palm Ave, Bengaluru, KA",
    amount: 14999, status: "Shipped", date: "2023-10-25",
    items: ["Premium Wireless Headphones (1x)"]
  },
  { 
    id: "ORD-9202", customer: "Bob Smith", customerAge: 35,
    shippingAddress: "123 Main St, Mumbai, MH",
    amount: 125000, status: "Pending", date: "2023-10-25",
    items: ["DevPro Ultra Laptop 15\" (1x)"]
  },
  { 
    id: "ORD-9203", customer: "Charlie Davis", customerAge: 42,
    shippingAddress: "77 Park Drive, Chennai, TN",
    amount: 8999, status: "Delivered", date: "2023-10-24",
    items: ["Apex Smart Watch Series X (1x)"]
  },
  { 
    id: "ORD-9204", customer: "Priya Raj", customerAge: 26,
    shippingAddress: "10B Central Road, Pune, MH",
    amount: 32000, status: "Shipped", date: "2023-10-24",
    items: ["VisionPro 27\" 4K Monitor (1x)"]
  }
];

export const initialInventory = [
  { id: 1, name: "Premium Wireless Headphones", stock: 45, price: 14999, seller: "SoundWave Audio", category: "Electronics", specs: "Bluetooth 5.1, ANC, 30hr Battery", image: "/wireless_headphones_product_1775190455593.png" },
  { id: 2, name: "Apex Smart Watch Series X", stock: 12, price: 8999, seller: "TechGadgets Inc.", category: "Wearables", specs: "OLED Display, Heart Tracking, Waterproof", image: "/smart_watch_product_1775190473226.png" },
  { id: 3, name: "DevPro Ultra Laptop 15\"", stock: 8, price: 125000, seller: "ComputeWorks", category: "Computers", specs: "16GB RAM, 1TB SSD, 10-core CPU", image: "/laptop_product_1775190490452.png" },
  { id: 4, name: "Pro Gaming Mouse RGB", stock: 120, price: 3499, seller: "TechGadgets Inc.", category: "Accessories", specs: "16000 DPI, Braided Cable", image: "/gaming_mouse_product_1775191027826.png" },
  { id: 5, name: "Mechanical Keyboard Pro", stock: 65, price: 6599, seller: "ComputeWorks", category: "Accessories", specs: "Tactile Switches, Aluminum Body", image: "/mechanical_keyboard_product_1775191043337.png" },
  { id: 6, name: "VisionPro 27\" 4K Monitor", stock: 22, price: 32000, seller: "VisionTech", category: "Monitors", specs: "HDR10, Ultra-thin bezel", image: "/4k_monitor_product_1775191063090.png" },
  { id: 7, name: "NovaPhone 14 Edge", stock: 35, price: 54999, seller: "TechGadgets Inc.", category: "Smartphones", specs: "128GB, Octa-Core, OLED", image: "/smartphone_product_1775192295572.png" },
  { id: 8, name: "Aura Tab Creator Edition", stock: 18, price: 42999, seller: "ComputeWorks", category: "Tablets", specs: "Stylus included, 11-inch 120Hz display", image: "/tablet_product_1775192310393.png" },
  { id: 9, name: "CapturePro DSLR Camera", stock: 4, price: 85000, seller: "VisionTech", category: "Photography", specs: "24MP, 4K Video, Telephoto Lens", image: "/dslr_camera_product_1775192330198.png" }
];

export const initialSellers = [
  { id: "S1", name: "Ravi Kumar", brand: "SoundWave Audio", age: 34, location: "Bangalore, KA", address: "Sector 4, HSR Layout", products: 24, rating: 4.8 },
  { id: "S2", name: "Anjali Gupta", brand: "TechGadgets Inc.", age: 29, location: "Mumbai, MH", address: "Bandra West, Link Road", products: 156, rating: 4.5 },
  { id: "S3", name: "Karan Desai", brand: "ComputeWorks", age: 41, location: "Delhi, DL", address: "Connaught Place, B-Block", products: 43, rating: 4.9 },
  { id: "S4", name: "Sneha Nair", brand: "VisionTech", age: 38, location: "Chennai, TN", address: "T-Nagar Main Road", products: 12, rating: 4.7 }
];
