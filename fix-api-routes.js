const fs = require('fs');
const path = require('path');

// Function to recursively find all route.ts files
function findRouteFiles(dir, fileList = []) {
  const files = fs.readdirSync(dir);
  
  files.forEach(file => {
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);
    
    if (stat.isDirectory()) {
      findRouteFiles(filePath, fileList);
    } else if (file === 'route.ts') {
      fileList.push(filePath);
    }
  });
  
  return fileList;
}

// Function to fix API route return types
function fixApiRoute(filePath) {
  let content = fs.readFileSync(filePath, 'utf8');
  let modified = false;
  
  // Fix function signatures without Promise<NextResponse>
  const patterns = [
    {
      regex: /export async function (GET|POST|PUT|DELETE|PATCH)\s*\(\s*request:\s*NextRequest\s*\)\s*\{/g,
      replacement: 'export async function $1(request: NextRequest): Promise<NextResponse> {'
    },
    {
      regex: /export async function (GET|POST|PUT|DELETE|PATCH)\s*\(\s*request:\s*NextRequest,\s*\{[^}]+\}\s*:\s*\{[^}]+\}\s*\)\s*\{/g,
      replacement: (match) => match.replace(') {', '): Promise<NextResponse> {')
    },
    {
      regex: /export async function (GET|POST|PUT|DELETE|PATCH)\s*\(\s*request:\s*NextRequest,\s*context:\s*\{[^}]+\}\s*\)\s*\{/g,
      replacement: (match) => match.replace(') {', '): Promise<NextResponse> {')
    }
  ];
  
  patterns.forEach(pattern => {
    const newContent = content.replace(pattern.regex, pattern.replacement);
    if (newContent !== content) {
      content = newContent;
      modified = true;
    }
  });
  
  if (modified) {
    fs.writeFileSync(filePath, content, 'utf8');
    console.log(`Fixed: ${filePath}`);
  }
}

// Main execution
const apiDir = path.join(__dirname, 'src', 'app', 'api');
const routeFiles = findRouteFiles(apiDir);

console.log(`Found ${routeFiles.length} API route files`);

routeFiles.forEach(filePath => {
  try {
    fixApiRoute(filePath);
  } catch (error) {
    console.error(`Error fixing ${filePath}:`, error.message);
  }
});

console.log('API route fixing completed!');