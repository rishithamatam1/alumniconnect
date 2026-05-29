const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const dns = require('dns');
dotenv.config();
dns.setDefaultResultOrder('ipv4first');
const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/auth', require('./src/routes/auth.routes'));
app.use('/profile', require('./src/routes/profile.routes'));
app.use('/users', require('./src/routes/search.routes'));
app.use('/mentorship', require('./src/routes/mentorship.routes'));
app.use('/guidance', require('./src/routes/guidance.routes'));
app.use('/announcements', require('./src/routes/announcement.routes'));
app.use('/notifications', require('./src/routes/notification.routes'));
app.use('/admin', require('./src/routes/admin.routes'));
app.use('/ai', require('./src/routes/ai.routes'));

// Test route
app.get('/', (req, res) => {
  res.json({ message: 'AlumniConnect Backend is Running! 🎓' });
});

// TEMPORARY - Admin Setup Route (delete after use)
const bcrypt = require('bcryptjs');
app.get('/setup-admin', async (req, res) => {
  try {
    const User = require('./src/models/User');
    const Profile = require('./src/models/Profile');
    const existing = await User.findOne({ identifier: 'admin001' });
    if (existing) return res.json({ message: 'Admin already exists!' });
    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash('Admin123', salt);
    const user = await User.create({
      identifier: 'admin001',
      role: 'admin',
      passwordHash,
      email: 'admin@alumniconnect.com',
      isFirstLogin: false,
      isActive: true,
    });
    await Profile.create({ userId: user._id, name: 'Admin' });
    res.json({ message: '✅ Admin created! ID: admin001, Password: Admin123' });
  } catch (err) {
    res.json({ error: err.message });
  }
});
// Database Connection
mongoose.connect(process.env.MONGO_URI, {
  serverSelectionTimeoutMS: 30000,
  socketTimeoutMS: 45000,
  family: 4,
})
  .then(() => {
    console.log('✅ MongoDB Connected Successfully');
  })
  .catch((err) => {
    console.log('❌ MongoDB Connection Failed:', err.message);
  });
  // Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});