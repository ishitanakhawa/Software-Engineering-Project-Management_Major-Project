/**
 * One-time script — rehashes all plain-text passwords to bcrypt.
 * Run once with: node scripts/rehashPasswords.js
 * Safe to run multiple times — skips already-hashed passwords.
 */
require("dotenv").config();
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("../models/User");

const run = async () => {
  await mongoose.connect(process.env.MONGO_URI);
  console.log("Connected to MongoDB");

  const users = await User.find();
  let updated = 0;

  for (const user of users) {
    // bcrypt hashes always start with $2b$ or $2a$
    const alreadyHashed =
      user.password.startsWith("$2b$") || user.password.startsWith("$2a$");

    if (!alreadyHashed) {
      const hashed = await bcrypt.hash(user.password, 10);
      await User.findByIdAndUpdate(user._id, { password: hashed });
      console.log(`✓ Rehashed: ${user.email} (was: "${user.password}")`);
      updated++;
    } else {
      console.log(`— Already hashed: ${user.email}`);
    }
  }

  console.log(`\nDone. ${updated} password(s) rehashed.`);
  await mongoose.disconnect();
};

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
