// AUTOMATIC SEEDING FOR ALL 120+ CHENNAI RESTAURANTS
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../config/firebase';
import { createUser, createRestaurant, createItem } from '../services/firestore';
import { chennaiRestaurants } from './chennaiRestaurants';

// Import existing menu items
import { buhariMenuItems, saravanaBhavanMenuItems } from './brandData';

// Generate menu items based on cuisine type
const getMenuForCuisine = (cuisines: string[]): any[] => {
  const cuisine = cuisines[0]?.toLowerCase() || '';
  
  if (cuisine.includes('south indian') || cuisine.includes('vegetarian') || cuisine.includes('breakfast')) {
    return saravanaBhavanMenuItems;
  }
  
  if (cuisine.includes('biryani') || cuisine.includes('mughlai') || cuisine.includes('hyderabadi')) {
    return buhariMenuItems;
  }
  
  if (cuisine.includes('chettinad')) {
    return buhariMenuItems; // Similar non-veg items
  }
  
  if (cuisine.includes('kerala') || cuisine.includes('seafood')) {
    return saravanaBhavanMenuItems.slice(0, 15).concat(buhariMenuItems.slice(0, 5));
  }
  
  if (cuisine.includes('sweets') || cuisine.includes('snacks')) {
    return saravanaBhavanMenuItems.slice(10);
  }
  
  if (cuisine.includes('chinese') || cuisine.includes('asian')) {
    return buhariMenuItems.slice(5, 20).concat(saravanaBhavanMenuItems.slice(0, 5));
  }
  
  // Default: mix of both
  return saravanaBhavanMenuItems.slice(0, 10).concat(buhariMenuItems.slice(0, 10));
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

// Main seeding function
export const seedAllRestaurants = async () => {
  console.log('🌱 Starting COMPLETE seeding for ALL 120+ restaurants...\n');
  
  const results = { brands: 0, branches: 0, items: 0, users: 0, errors: [] as string[] };
  const brandGroups = groupByBrand();
  
  console.log(`📊 Found ${brandGroups.size} unique brands with ${chennaiRestaurants.length} total branches\n`);
  
  try {
    let brandIndex = 0;
    for (const [brandName, branches] of brandGroups) {
      brandIndex++;
      console.log(`\n[${brandIndex}/${brandGroups.size}] 📦 Processing: ${brandName} (${branches.length} branches)`);
      
      const email = toEmail(brandName);
      const password = 'password123';
      
      // Create user account
      let userId: string;
      try {
        const userCred = await createUserWithEmailAndPassword(auth, email, password);
        userId = userCred.user.uid;
        console.log(`  ✅ User created: ${email}`);
        results.users++;
      } catch (error: any) {
        if (error.code === 'auth/email-already-in-use') {
          console.log(`  ⚠️  User exists: ${email} - Skipping brand`);
          results.errors.push(`${brandName}: User already exists`);
          continue;
        }
        throw error;
      }
      
      // Create user document (brand info stored here)
      await createUser(userId, { 
        email, 
        name: brandName, 
        role: 'business',
        type: 'brand' // Mark as brand account
      });
      console.log(`  ✅ Business user created`);
      results.brands++;
      
      // Create branches
      const fullMenuItems = getMenuForCuisine(branches[0].cuisine);
      
      for (const branch of branches) {
        // Randomly select 10-15 items for this branch
        const itemCount = Math.floor(Math.random() * 6) + 10; // Random number between 10-15
        const shuffled = [...fullMenuItems].sort(() => Math.random() - 0.5);
        const selectedItems = shuffled.slice(0, itemCount);
        
        // Create restaurant data object, filtering out undefined values
        const restaurantData: any = {
          name: branch.name,
          address: branch.address,
          location: branch.location,
          description: branch.description,
          cuisine: branch.cuisine,
          image: branch.image,
          ownerId: userId,
          brandName: brandName, // Store brand name instead of brandId
          email: email,
        };
        
        // Only add phone if it exists
        if (branch.phone) {
          restaurantData.phone = branch.phone;
        }
        
        const branchId = await createRestaurant(restaurantData);
        
        results.branches++;
        
        // Add randomly selected menu items to branch
        for (const item of selectedItems) {
          await createItem({
            ...item,
            restaurantId: branchId,
            restaurantName: branch.name,
            availableQuantity: Math.floor(Math.random() * 5) + 1, // 1-5 items available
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
    }
    
    console.log('\n\n✨ SEEDING COMPLETED SUCCESSFULLY! ✨\n');
    console.log('📊 FINAL SUMMARY:');
    console.log(`  🏢 Brands created: ${results.brands}`);
    console.log(`  🏪 Branches created: ${results.branches}`);
    console.log(`  🍽️  Menu items created: ${results.items}`);
    console.log(`  👤 User accounts created: ${results.users}`);
    
    if (results.errors.length > 0) {
      console.log('\n⚠️  ERRORS:');
      results.errors.forEach(err => console.log(`  - ${err}`));
    }
    
    console.log('\n🎉 You now have a MASSIVE restaurant database!');
    console.log('🔑 All accounts use password: password123');
    console.log('📧 Email format: brandname@thriftpantry.com');
    console.log('\n💡 TIP: Login with any brand email to manage their branches!');
    
    return results;
  } catch (error: any) {
    console.error('\n❌ SEEDING FAILED:', error.message);
    throw error;
  }
};

// Export for window access
if (typeof window !== 'undefined') {
  (window as any).seedAllRestaurants = seedAllRestaurants;
  console.log('💡 Run: await window.seedAllRestaurants()');
}
