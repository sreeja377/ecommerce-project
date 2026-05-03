const mongoose = require("mongoose");
const Product = require("./models/Product");

mongoose.connect("mongodb://127.0.0.1:27017/ecommerce");

const products = [

  // 💻 Laptops
  { name: "Laptop 1", price: 50000, image: "/images/laptop1.jpeg" },
  { name: "Laptop 2", price: 52000, image: "/images/laptop2.png" },
  { name: "Laptop 3", price: 48000, image: "/images/laptop3.jpeg" },
  { name: "Laptop 4", price: 55000, image: "/images/laptop4.jpeg" },
  { name: "Laptop 5", price: 60000, image: "/images/laptop5.jpeg" },

  // 📱 Mobiles
  { name: "Mobile 1", price: 15000, image: "/images/mobile1.jpeg" },
  { name: "Mobile 2", price: 18000, image: "/images/mobile2.png" },
  { name: "Mobile 3", price: 20000, image: "/images/mobile3.jpeg" },
  { name: "Mobile 4", price: 22000, image: "/images/mobile4.jpg" },
  { name: "Mobile 5", price: 25000, image: "/images/mobile5.webp" },

  // 🎧 Headphones
  { name: "Headphones 1", price: 2000, image: "/images/head1.jpeg" },
  { name: "Headphones 2", price: 2500, image: "/images/head2.jpg" },
  { name: "Headphones 3", price: 3000, image: "/images/head3.jpg" },
  { name: "Headphones 4", price: 3500, image: "/images/head4.jpeg" },
  { name: "Headphones 5", price: 4000, image: "/images/head5.jpg" },

  // 🖥 Monitors
  { name: "Monitor 1", price: 12000, image: "/images/moni1.jpeg" },
  { name: "Monitor 2", price: 14000, image: "/images/moni2.jpg" },
  { name: "Monitor 3", price: 16000, image: "/images/moni3.jpg" },
  { name: "Monitor 4", price: 18000, image: "/images/moni4.webp" },
  { name: "Monitor 5", price: 20000, image: "/images/moni5.webp" },

  // ⌚ Watches
  { name: "Watch 1", price: 3000, image: "/images/watch1.jpeg" },
  { name: "Watch 2", price: 3500, image: "/images/watch2.jpg" },
  { name: "Watch 3", price: 4000, image: "/images/watch3.webp" },
  { name: "Watch 4", price: 4500, image: "/images/watch4.jpeg" },
  { name: "Watch 5", price: 5000, image: "/images/watch5.jpg" },

  // 📷 Cameras
  { name: "Camera 1", price: 25000, image: "/images/camera1.jpeg" },
  { name: "Camera 2", price: 30000, image: "/images/camera2.jpeg" },
  { name: "Camera 3", price: 35000, image: "/images/camera3.png" },
  { name: "Camera 4", price: 40000, image: "/images/camera4.webp" },
  { name: "Camera 5", price: 45000, image: "/images/camera5.webp" },

  // 🖱 Mouse
  { name: "Mouse 1", price: 500, image: "/images/mouse1.jpeg" },
  { name: "Mouse 2", price: 700, image: "/images/mouse2.jpeg" },
  { name: "Mouse 3", price: 900, image: "/images/mouse3.jpg" },
  { name: "Mouse 4", price: 1100, image: "/images/mouse4.jpg" },
  { name: "Mouse 5", price: 1300, image: "/images/mouse5.webp" },

  // ⌨ Keyboard
  { name: "Keyboard 1", price: 1000, image: "/images/key1.jpg" },
  { name: "Keyboard 2", price: 1200, image: "/images/key2.jpeg" },
  { name: "Keyboard 3", price: 1400, image: "/images/key3.jpeg" },
  { name: "Keyboard 4", price: 1600, image: "/images/key4.jpeg" },
  { name: "Keyboard 5", price: 1800, image: "/images/key5.jpeg" },

  // 📱 Tablets
  { name: "Tablet 1", price: 15000, image: "/images/tab1.jpeg" },
  { name: "Tablet 2", price: 17000, image: "/images/tab2.webp" },
  { name: "Tablet 3", price: 19000, image: "/images/tab3.jpeg" },
  { name: "Tablet 4", price: 21000, image: "/images/tab4.jpeg" },
  { name: "Tablet 5", price: 23000, image: "/images/tab5.jpeg" },

  // 🔊 Speakers
  { name: "Speaker 1", price: 2000, image: "/images/speak1.jpeg" },
  { name: "Speaker 2", price: 2500, image: "/images/speak2.jpeg" },
  { name: "Speaker 3", price: 3000, image: "/images/speak3.webp" },
  { name: "Speaker 4", price: 3500, image: "/images/speak4.jpeg" },
  { name: "Speaker 5", price: 4000, image: "/images/speak5.jpeg" }

];

async function seedData() {
  await Product.deleteMany(); // optional (clears old data)
  await Product.insertMany(products);
  console.log("✅ All products inserted!");
  mongoose.connection.close();
}

seedData();