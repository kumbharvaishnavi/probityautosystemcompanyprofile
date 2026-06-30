const fs = require('fs');
let code = fs.readFileSync('src/App.jsx', 'utf8');

// Fix the flex-col stretching issue by adding items-start
code = code.replaceAll('className="relative flex flex-col h-full"', 'className="relative flex flex-col h-full items-start"');

// Fix the grid gap in the Strengths section
code = code.replace('className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4"', 'className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4"');

fs.writeFileSync('src/App.jsx', code);
