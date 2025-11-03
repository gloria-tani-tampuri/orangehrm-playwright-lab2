import dotenv from 'dotenv';
dotenv.config();

export const users = {
  admin: { username: process.env.ADMIN_USERNAME || 'Admin', password: process.env.ADMIN_PASSWORD || 'admin123' },
  manager: { username: process.env.MANAGER_USERNAME || 'manager1', password: process.env.MANAGER_PASSWORD || 'Password1' },
  ess: { username: process.env.ESS_USERNAME || 'ess_user', password: process.env.ESS_PASSWORD || 'Password1' }
};
