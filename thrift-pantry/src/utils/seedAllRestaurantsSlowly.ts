// AUTOMATIC SEEDING FOR ALL 120+ CHENNAI RESTAURANTS - WITH RATE LIMITING
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../config/firebase';
import { createUser, createRestaurant, createItem } from '../services/firestore';
import { chennaiRestaurants } from './chennaiRestaurants';

// Import existing menu items
import { buhariMenuItems, saravanaBhavanMenuItems } from './brandData';

// Helper to delay execution
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// Generate menu items based on cuisine type
const getMenuForCuisine = (cuisines: string[]): any[] => {
  const cuisine = cuisines[0]?.toLowerCase() || '';
  
  if (cuisine.includes('south indian') || cuisine.includes('vegetarian') || cuisine.includes('breakfast')) {
    return saravanaBhavanMenuItems;
  } else if (cuisine.includes('biryani') || cuisine.includes('chettinad') || cuisine.includes('non-veg')) {
    return buhariMenuItems;
  } else {
    return [...saravanaBhavanMenuItems, ...buhariMenuItems];
  }
};

// Group restaurants by brand
const groupByBrand = () => {
  const brands = new Map<string, any[]>();
  chennaiRestaurants.forEach(r => {
    if (!brands.has(r.name)) brands.set(r.name, []);
    brands.get(r.name)!.push(r);
  });
  return brands;
};

// Generate email from brand name
const toEmail = (name: string) => 
  name.toLowerCase().replace(/[^a-z0-9]/g, '') + '@thriftpantry.com';

// Main seeding function WITH RATE LIMITING
export const seedAllRestaurantsSlowly = async () => {
  console.log('🌱 Starting SLOW seeding for ALL restaurants (with rate limiting)...\n');
  console.log('⏳ This will take 10-15 minutes to avoid Firebase rate limits\n');
  
  const results = { brands: 0, branches: 0, items: 0, users: 0, errors: [] as string[] };
  const brandGroups = groupByBrand();
  
  console.log(`📊 Found ${brandGroups.size} unique brands with ${chennaiRestaurants.length} total branches\n`);
  
  try {
    let brandIndex = 0;
    
    for (const [brandName, branches] of brandGroups) {
      brandIndex++;
      console.log(`\n[${brandIndex}/${brandGroups.size}] 🏢 Processing: ${brandName} (${branches.length} branches)`);
      
      const email = toEmail(brandName);
      const password = 'password123';
      
      // Create user account
      let userId: string;
      try {
        const userCred = await createUserWithEmailAndPassword(auth, email, password);
        userId = userCred.user.uid;
        console.log(`  ✅ User created: ${email}`);
        results.users++;
        
        // Add delay after creating user to avoid rate limits
        await delay(2000); // 2 second delay
        
      } catch (error: any) {
        if (error.code === 'auth/email-already-in-use') {
          console.log(`  ⚠️  User exists: ${email} - Skipping brand`);
          results.errors.push(`${brandName}: User already exists`);
          continue;
        } else if (error.code === 'auth/too-many-requests') {
          console.log(`\n⚠️  Rate limit hit! Waiting 60 seconds...\n`);
          await delay(60000); // Wait 1 minute
          // Retry this brand
          brandIndex--;
          continue;
        }
        throw error;
      }
      
      // Create user document (brand info stored here)
      await createUser(userId, { 
        email, 
        name: brandName, 
        role: 'business',
        type: 'brand'
      });
      console.log(`  ✅ Business user created`);
      results.brands++;
      
      // Create branches
      const fullMenuItems = getMenuForCuisine(branches[0].cuisine);
      
      for (const branch of branches) {
        // Randomly select 10-15 items for this branch
        const itemCount = Math.floor(Math.random() * 6) + 10;
        const shuffled = [...fullMenuItems].sort(() => Math.random() - 0.5);
        const selectedItems = shuffled.slice(0, itemCount);
        
        // Create restaurant data object
        const restaurantData: any = {
          name: branch.name,
          address: branch.address,
          location: branch.location,
          description: branch.description,
          cuisine: branch.cuisine,
          image: branch.image,
          ownerId: userId,
          brandName: brandName,
          email: email,
        };
        
        if (branch.phone) {
          restaurantData.phone = branch.phone;
        }
        
        const branchId = await createRestaurant(restaurantData);
        results.branches++;
        
        // Add menu items
        for (const item of selectedItems) {
          await createItem({
            ...item,
            restaurantId: branchId,
            restaurantName: branch.name,
            availableQuantity: Math.floor(Math.random() * 5) + 1,
            image: branch.image,
            category: item.title.includes('Biryani') ? 'Biryani' :
                     item.title.includes('Dosa') || item.title.includes('Idli') ? 'Tiffin' : 'Main Course',
            pickupTimeStart: '18:00',
            pickupTimeEnd: '21:00',
            isActive: true,
          });
          results.items++;
        }
        
        console.log(`    ✅ Branch: ${branch.name.split(' - ')[1] || branch.address.split(',')[0]} (${itemCount} items)`);
      }
      
      // Add delay every 5 brands to avoid rate limits
      if (brandIndex % 5 === 0) {
        console.log(`\n⏳ Pausing for 10 seconds to avoid rate limits...\n`);
        await delay(10000);
      }
    }
    
    console.log('\n\n✨ SEEDING COMPLETED SUCCESSFULLY! ✨\n');
    console.log('📊 FINAL SUMMARY:');
    console.log(`  🏢 Brands created: ${results.brands}`);
    console.log(`  🏪 Branches created: ${results.branches}`);
    console.log(`  🍽️  Menu items created: ${results.items}`);
    console.log(`  👤 User accounts created: ${results.users}`);
    
    if (results.errors.length > 0) {
      console.log(`\n⚠️  Errors (${results.errors.length}):`);
      results.errors.forEach(err => console.log(`  - ${err}`));
    }
    
    return results;
  } catch (error) {
    console.error('\n❌ SEEDING FAILED:', error);
    console.log('\n📊 Partial Results:');
    console.log(`  - Brands created: ${results.brands}`);
    console.log(`  - Branches created: ${results.branches}`);
    console.log(`  - Items created: ${results.items}`);
    throw error;
  }
};

// Expose to window for console access
if (typeof window !== 'undefined') {
  (window as any).seedAllRestaurantsSlowly = seedAllRestaurantsSlowly;
  console.log('💡 Slow seeding function available:');
  console.log('  - Run: await window.seedAllRestaurantsSlowly()');
  console.log('  - Takes 10-15 minutes but avoids rate limits');
}
