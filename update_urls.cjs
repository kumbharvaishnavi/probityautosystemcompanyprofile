const fs = require('fs');
const path = require('path');
const file = path.join(__dirname, 'src', 'App.jsx');
let code = fs.readFileSync(file, 'utf8');

const r2Url = 'https://pub-0035a50eaf1046efa85b6e5d1631f721.r2.dev';

code = code.replace(/\"\/images\//g, '"' + r2Url + '/images/');
code = code.replace(/\'\/images\//g, "'" + r2Url + '/images/');
code = code.replace(/\`\/images\//g, '`' + r2Url + '/images/');

code = code.replace(/\"\/videos\//g, '"' + r2Url + '/videos/');
code = code.replace(/\'\/videos\//g, "'" + r2Url + '/videos/');
code = code.replace(/\`\/videos\//g, '`' + r2Url + '/videos/');

fs.writeFileSync(file, code);
console.log('App.jsx updated with Cloudflare URLs!');
