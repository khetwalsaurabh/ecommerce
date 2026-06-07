const UserRegisterModel = require('../model/userRegister');
const bcrypt = require('bcrypt');
require('dotenv').config();

const seedAdminUser = async () => {
  try {
    const { ADMIN_EMAIL, ADMIN_PASS } = process.env;
    const existingAdmin = await UserRegisterModel.findOne({ email: ADMIN_EMAIL });

    if (existingAdmin) {
      console.log('⚠️ Admin user already exists');
      return;
    }

    const hashedPassword = await bcrypt.hash(ADMIN_PASS, 10);

    const admin = new UserRegisterModel({
      username: 'admin',  // match your schema field
      email: ADMIN_EMAIL,
      password: hashedPassword,
      role: 'admin',
      isVerified: true,
    });

    await admin.save();
    console.log('✅ Admin user created');
  } catch (err) {
    console.error('❌ Admin seeding error:', err.message);
  }
};

module.exports = seedAdminUser;
