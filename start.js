const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');

const configDir = path.join(process.env.HOME || process.env.USERPROFILE, '.remoat');
const configFile = path.join(configDir, 'config.json');

// 1. Create .remoat directory if it doesn't exist
if (!fs.existsSync(configDir)) {
  fs.mkdirSync(configDir, { recursive: true });
}

// 2. Generate config.json from environment variables
const config = {
  telegram: {
    token: process.env.REMOAT_TOKEN,
    allowedUserIds: process.env.REMOAT_ALLOWED_USER_IDS.split(',').map(id => id.trim())
  },
  workspace: {
    baseDir: '/app/projects'
  }
};

fs.writeFileSync(configFile, JSON.stringify(config, null, 2));
console.log('✅ Remoat configuration generated at:', configFile);

// 3. Start Remoat
console.log('🚀 Starting Remoat service...');
const remoat = spawn('npx', ['remoat', 'start'], { stdio: 'inherit' });

remoat.on('close', (code) => {
  console.log(`Remoat process exited with code ${code}`);
  process.exit(code);
});
