#!/usr/bin/env node

/**
 * Kill Process on Port Script
 * Utility to kill processes running on specific ports
 */

const { execSync } = require('child_process');
const port = process.argv[2] || '3000';

console.log(`🔍 Checking for processes on port ${port}...`);

try {
  // For Windows
  if (process.platform === 'win32') {
    const result = execSync(`netstat -ano | findstr :${port}`, { encoding: 'utf8' });
    
    if (result.trim()) {
      console.log('📋 Found processes:');
      console.log(result);
      
      // Extract PIDs and kill them
      const lines = result.split('\n').filter(line => line.trim());
      const pids = new Set();
      
      lines.forEach(line => {
        const parts = line.trim().split(/\s+/);
        const pid = parts[parts.length - 1];
        if (pid && pid !== '0' && !isNaN(pid)) {
          pids.add(pid);
        }
      });
      
      pids.forEach(pid => {
        try {
          execSync(`taskkill /PID ${pid} /F`, { stdio: 'inherit' });
          console.log(`✅ Killed process ${pid}`);
        } catch (error) {
          console.log(`⚠️  Could not kill process ${pid}`);
        }
      });
      
      console.log(`✅ Port ${port} is now free!`);
    } else {
      console.log(`✅ No processes found on port ${port}`);
    }
  } else {
    // For Unix/Linux/Mac
    try {
      const result = execSync(`lsof -ti:${port}`, { encoding: 'utf8' });
      const pids = result.trim().split('\n').filter(pid => pid);
      
      if (pids.length > 0) {
        pids.forEach(pid => {
          execSync(`kill -9 ${pid}`);
          console.log(`✅ Killed process ${pid}`);
        });
        console.log(`✅ Port ${port} is now free!`);
      } else {
        console.log(`✅ No processes found on port ${port}`);
      }
    } catch (error) {
      console.log(`✅ No processes found on port ${port}`);
    }
  }
} catch (error) {
  console.log(`✅ No processes found on port ${port}`);
}

console.log(`🚀 You can now start your server on port ${port}`);