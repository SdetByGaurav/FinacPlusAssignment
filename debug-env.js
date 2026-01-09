require('dotenv').config({ path: '.env', debug: true });

console.log('All environment variables containing USERNAME:');
Object.keys(process.env).forEach(key => {
  if (key.includes('USER') || key.includes('PASS') || key.includes('BASE')) {
    console.log(`${key}=${process.env[key]}`);
  }
});

console.log('\nDirect check:');
console.log('USERNAME:', process.env.USERNAME);
console.log('PASSWORD:', process.env.PASSWORD);
console.log('BASE_URL:', process.env.BASE_URL);
