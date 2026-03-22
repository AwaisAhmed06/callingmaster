import fs from 'fs';
import path from 'path';

const DB_PATH = path.join(process.cwd(), 'database.json');

const defaultData = {
  agents: [
    { id: 1, name: 'Sales Assistant', desc: 'Outbound B2B SaaS sales', voice: 'Alloy', lang: 'English', status: 'active', calls: 342 },
    { id: 2, name: 'Dental Receptionist', desc: 'Schedules patient appointments', voice: 'Nova', lang: 'English (UK)', status: 'paused', calls: 104 },
  ],
  campaigns: [
    { id: 1, name: 'Q4 SaaS Outreach', agent: 'Sales Assistant', status: 'active', contacts: 1450, completed: 890, conversion: 12.5 },
    { id: 2, name: 'Dental Reactivation', agent: 'Dental Receptionist', status: 'paused', contacts: 500, completed: 500, conversion: 24.1 },
  ]
};

export function readDB() {
  try {
    if (!fs.existsSync(DB_PATH)) {
      writeDB(defaultData);
      return defaultData;
    }
    const data = fs.readFileSync(DB_PATH, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    console.error('Failed to read db:', error);
    return defaultData;
  }
}

export function writeDB(data) {
  try {
    fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2), 'utf8');
  } catch (error) {
    console.error('Failed to write db:', error);
  }
}
