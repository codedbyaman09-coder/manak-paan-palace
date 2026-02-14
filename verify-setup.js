/**
 * Project setup verification script
 * Run this to verify all required files and configurations are in place
 */

const fs = require('fs');
const path = require('path');

const projectRoot = __dirname;

const requiredFiles = [
  'package.json',
  'tsconfig.json',
  'next.config.js',
  'tailwind.config.js',
  'postcss.config.js',
  '.env.example',
  '.prettierrc',
  '.eslintrc.json',
  'src/app/layout.tsx',
  'src/app/page.tsx',
  'src/app/globals.css',
  'src/middleware.ts',
];

const requiredDirs = [
  'src',
  'src/app',
  'src/app/api',
  'src/components',
  'src/lib',
  'src/models',
  'src/types',
  'src/utils',
  'src/constants',
  'src/scripts',
  'public',
];

console.log('\n🔍 Verifying Project Setup...\n');

let allGood = true;

// Check files
console.log('📄 Checking required files:');
requiredFiles.forEach((file) => {
  const filePath = path.join(projectRoot, file);
  const exists = fs.existsSync(filePath);
  const status = exists ? '✅' : '❌';
  console.log(`  ${status} ${file}`);
  if (!exists) allGood = false;
});

// Check directories
console.log('\n📁 Checking required directories:');
requiredDirs.forEach((dir) => {
  const dirPath = path.join(projectRoot, dir);
  const exists = fs.existsSync(dirPath);
  const status = exists ? '✅' : '❌';
  console.log(`  ${status} ${dir}/`);
  if (!exists) allGood = false;
});

// Check environment setup
console.log('\n🔐 Checking environment setup:');
const envLocalExists = fs.existsSync(path.join(projectRoot, '.env.local'));
const envExampleExists = fs.existsSync(path.join(projectRoot, '.env.example'));

console.log(`  ${envLocalExists ? '✅' : '❌'} .env.local (local configuration)`);
console.log(`  ${envExampleExists ? '✅' : '❌'} .env.example (template)`);

if (!envLocalExists) {
  console.log('\n  ⚠️  .env.local not found. Copy .env.example and configure it:');
  console.log('  cp .env.example .env.local');
}

// Check dependencies
console.log('\n📦 Checking Node modules:');
const nodeModulesExists = fs.existsSync(path.join(projectRoot, 'node_modules'));
console.log(`  ${nodeModulesExists ? '✅' : '❌'} node_modules (run: npm install)`);

if (allGood && nodeModulesExists && envLocalExists) {
  console.log('\n✨ Project setup looks good! You can now run:');
  console.log('   npm run dev');
} else {
  console.log('\n⚠️  Some issues found. Please address the following:');
  if (!nodeModulesExists) console.log('   1. Run: npm install');
  if (!envLocalExists) console.log('   2. Run: cp .env.example .env.local && edit .env.local');
  if (!allGood) console.log('   3. Create missing files/directories listed above');
}

console.log('\n');
