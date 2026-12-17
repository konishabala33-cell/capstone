import 'dotenv/config';
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import User from './models/User.js';
import Resource from './models/Resource.js';
const r = (title, category, description, contactNumber = '', websiteLink = '') => ({ title, category, description, contactNumber, websiteLink });
const data = [
  r('Protection from Domestic Violence Act, 2005', 'Rights', 'Civil protection against physical, emotional, sexual and economic abuse at home, including protection and residence orders.', '181'),
  r('Sexual Harassment at Workplace (POSH) Act, 2013', 'Rights', 'Protects women from sexual harassment at work and provides for complaint committees.', '', 'https://shebox.wcd.gov.in'),
  r('Beti Bachao Beti Padhao', 'Scheme', 'Government scheme to protect the girl child and support her education.', '', 'https://wcd.gov.in'),
  r('Pradhan Mantri Matru Vandana Yojana', 'Scheme', 'Cash benefit for eligible pregnant women and lactating mothers.', '', 'https://pmmvy.wcd.gov.in'),
  r('Women Helpline', 'Helpline', 'Round the clock helpline for women who need support or are facing violence.', '181'),
  r('Emergency Response Support System', 'Helpline', 'Single emergency number for police and other urgent help across India.', '112'),
  r('National Commission for Women', 'Organization', 'Statutory body that takes up complaints about violations of women’s rights.', '14490', 'http://ncw.nic.in'),
  r('One Stop Centre (Sakhi)', 'Organization', 'Medical, legal, police and counselling support for women affected by violence, in one place.', '181', 'https://wcd.gov.in')
];
await mongoose.connect(process.env.MONGO_URI);
const { ADMIN_NAME, ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;
if (!(await User.findOne({ email: ADMIN_EMAIL.toLowerCase() })))
  await User.create({ name: ADMIN_NAME, email: ADMIN_EMAIL, password: await bcrypt.hash(ADMIN_PASSWORD, 10) });
if (!(await Resource.countDocuments())) await Resource.insertMany(data);
console.log('Seed complete');
await mongoose.disconnect();
