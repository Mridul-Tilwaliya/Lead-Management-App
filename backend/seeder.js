const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Lead = require('./models/Lead');
const connectDB = require('./config/db');

dotenv.config();

connectDB();

const generateRandomLead = (index) => {
  const statuses = ['New', 'Contacted', 'Qualified', 'Proposal Sent', 'Closed Won', 'Closed Lost'];
  const sources = ['Website', 'Referral', 'LinkedIn', 'Cold Call', 'Ads', 'Other'];
  const priorities = ['Low', 'Medium', 'High'];
  
  const firstNames = ['James', 'Mary', 'John', 'Patricia', 'Robert', 'Jennifer', 'Michael', 'Linda', 'William', 'Elizabeth', 'David', 'Barbara', 'Richard', 'Susan', 'Joseph', 'Jessica', 'Thomas', 'Sarah', 'Charles', 'Karen'];
  const lastNames = ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis', 'Rodriguez', 'Martinez', 'Hernandez', 'Lopez', 'Gonzalez', 'Wilson', 'Anderson', 'Thomas', 'Taylor', 'Moore', 'Jackson', 'Martin'];
  const companies = ['TechCorp', 'BizSolutions', 'InnovateInc', 'GlobalTrade', 'NetSystems', 'AlphaGroup', 'OmegaHoldings', 'PioneerLabs', 'SummitServices', 'VanguardTech'];
  const domains = ['gmail.com', 'yahoo.com', 'outlook.com', 'company.com', 'biz.net'];

  const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
  const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
  const company = companies[Math.floor(Math.random() * companies.length)];
  
  return {
    name: `${firstName} ${lastName}`,
    email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}${index}@${domains[Math.floor(Math.random() * domains.length)]}`,
    phone: `555-${Math.floor(100 + Math.random() * 900)}-${Math.floor(1000 + Math.random() * 9000)}`,
    company: company,
    role: 'Decision Maker',
    status: statuses[Math.floor(Math.random() * statuses.length)],
    source: sources[Math.floor(Math.random() * sources.length)],
    priority: priorities[Math.floor(Math.random() * priorities.length)],
    notes: `Randomly generated lead #${index}`,
    tags: ['dummy', 'generated'],
    createdAt: new Date(Date.now() - Math.floor(Math.random() * 10000000000)), // Random date in past ~4 months
  };
};

const importData = async () => {
  try {
    await Lead.deleteMany(); // Clear existing data

    const leads = [];
    for (let i = 0; i < 500; i++) {
      leads.push(generateRandomLead(i));
    }

    await Lead.insertMany(leads);

    console.log('Data Imported!');
    process.exit();
  } catch (error) {
    console.error(`${error}`);
    process.exit(1);
  }
};

const destroyData = async () => {
  try {
    await Lead.deleteMany();
    console.log('Data Destroyed!');
    process.exit();
  } catch (error) {
    console.error(`${error}`);
    process.exit(1);
  }
};

if (process.argv[2] === '-d') {
  destroyData();
} else {
  importData();
}
