const path = require('path');
const dotenv = require('dotenv');
const bcrypt = require('bcrypt');
const mongoose = require('mongoose');
const connectDB = require('../config/db');
const Hub = require('../models/Hub');
const Customer = require('../models/Customer');

dotenv.config({ path: path.resolve(__dirname, '../.env') });

const HUBS_DATA = [
  {
    name: 'Ahmedabad Hub',
    city: 'Ahmedabad',
    pincode: '380001',
    isOperational: true,
  },
  {
    name: 'Vadodara Hub',
    city: 'Vadodara',
    pincode: '390001',
    isOperational: true,
  },
  {
    name: 'Surat Hub',
    city: 'Surat',
    pincode: '395003',
    isOperational: false,
  },
];

async function seedDatabase() {
  await connectDB();

  for (const hub of HUBS_DATA) {
    await Hub.updateOne(
      { name: hub.name, pincode: hub.pincode },
      { $setOnInsert: hub },
      { upsert: true }
    );
  }
  console.log('Seeded hubs idempotently (Ahmedabad Hub, Vadodara Hub, Surat Hub).');

  const agentEmail = (process.env.SEED_AGENT_EMAIL || '').trim().toLowerCase();
  const agentPassword = process.env.SEED_AGENT_PASSWORD || '';

  if (!agentEmail || !agentPassword) {
    console.warn('SEED_AGENT_EMAIL or SEED_AGENT_PASSWORD missing in .env; skipped agent creation.');
  } else {
    const existingAgent = await Customer.findOne({ email: agentEmail });
    if (!existingAgent) {
      const hashedPassword = await bcrypt.hash(agentPassword, 10);
      await Customer.create({
        name: 'SwiftParcel Agent',
        email: agentEmail,
        password: hashedPassword,
        phone: '9999999999',
        role: 'agent',
      });
      console.log(`Created demonstration agent account: ${agentEmail}`);
    } else {
      console.log(`Demonstration agent account already exists: ${agentEmail}`);
    }
  }

  await mongoose.connection.close();
  console.log('Seeding complete.');
}

seedDatabase().catch(async (error) => {
  console.error('Seed error:', error.message);
  await mongoose.connection.close();
  process.exit(1);
});
