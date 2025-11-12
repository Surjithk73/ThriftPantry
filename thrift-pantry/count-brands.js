// Quick script to count unique brands
const { chennaiRestaurants } = require('./src/utils/chennaiRestaurants.ts');

const brandNames = new Set();
chennaiRestaurants.forEach(restaurant => {
  brandNames.add(restaurant.name);
});

console.log('\n📊 BRAND COUNT ANALYSIS\n');
console.log('Total unique brands:', brandNames.size);
console.log('\nAll brand names:');
Array.from(brandNames).sort().forEach((name, index) => {
  const count = chennaiRestaurants.filter(r => r.name === name).length;
  console.log(`${index + 1}. ${name} - ${count} branch${count > 1 ? 'es' : ''}`);
});
