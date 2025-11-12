import { createUserWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../config/firebase';
import { createUser, createRestaurant, createItem } from '../services/firestore';
import { brandsData, buhariMenuItems, saravanaBhavanMenuItems } from './brandData';

/**
 * Seed Firebase with brand, branch, and menu data
 * Run this function once to populate the database
 */
export const seedFirebaseData = async () => {
  console.log('🌱 Starting Firebase data seeding...');
  
  const results = {
    brands: 0,
    branches: 0,
    items: 0,
    users: 0,
    errors: [] as string[]
  };

  try {
    for (let i = 0; i < brandsData.length; i++) {
      const brand = brandsData[i];
      console.log(`\n📦 Processing brand: ${brand.brandName}`);
      
      // Create business user account
      let userId: string;
      try {
        const userCredential = await createUserWithEmailAndPassword(
          auth,
          brand.email,
          brand.password
        );
        userId = userCredential.user.uid;
        console.log(`✅ User created: ${brand.email}`);
        results.users++;
      } catch (error: any) {
        if (error.code === 'auth/email-already-in-use') {
          console.log(`⚠️  User already exists: ${brand.email} - Skipping brand`);
          results.errors.push(`User ${brand.email} already exists`);
          continue;
        } else {
          throw error;
        }
      }

      // Create user document in Firestore (brand info stored here)
      await createUser(userId, {
        email: brand.email,
        name: brand.brandName,
        role: 'business',
        type: 'brand'
      });
      console.log(`✅ Business user created for ${brand.brandName}`);
      results.brands++;

      // Create branches for this brand
      const branchIds: string[] = [];
      for (const branch of brand.branches) {
        const branchId = await createRestaurant({
          ...branch,
          ownerId: userId,
          brandName: brand.brandName,
          email: brand.email,
          logo: brand.logo, // Add brand logo
        });
        branchIds.push(branchId);
        console.log(`  ✅ Branch created: ${branch.name}`);
        results.branches++;
      }

      // Add menu items to each branch
      const menuItems = i === 0 ? buhariMenuItems : saravanaBhavanMenuItems;
      console.log(`📋 Adding ${menuItems.length} menu items to each branch...`);

      for (const branchId of branchIds) {
        const branchData = brand.branches[branchIds.indexOf(branchId)];
        
        for (const item of menuItems) {
          await createItem({
            ...item,
            restaurantId: branchId,
            restaurantName: branchData.name,
            availableQuantity: 5, // Start with 5 so items are immediately available
            image: item.title.toLowerCase().includes('biryani') 
              ? 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=600&q=80'
              : item.title.toLowerCase().includes('dosa') || item.title.toLowerCase().includes('idli')
              ? 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=600&q=80'
              : item.title.toLowerCase().includes('chicken')
              ? 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=600&q=80'
              : 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&q=80',
            category: item.title.toLowerCase().includes('biryani') ? 'Biryani' 
              : item.title.toLowerCase().includes('dosa') || item.title.toLowerCase().includes('idli') ? 'Tiffin'
              : 'Main Course',
            pickupTimeStart: i === 0 ? '19:00' : '18:00',
            pickupTimeEnd: i === 0 ? '21:00' : '20:00',
          });
          results.items++;
        }
        console.log(`  ✅ Added ${menuItems.length} items to ${branchData.name}`);
      }
    }

    console.log('\n✨ Seeding completed successfully!');
    console.log('📊 Summary:');
    console.log(`  - Brands created: ${results.brands}`);
    console.log(`  - Branches created: ${results.branches}`);
    console.log(`  - Menu items created: ${results.items}`);
    console.log(`  - User accounts created: ${results.users}`);
    
    if (results.errors.length > 0) {
      console.log('\n⚠️  Errors encountered:');
      results.errors.forEach(err => console.log(`  - ${err}`));
    }

    return results;
  } catch (error: any) {
    console.error('❌ Seeding failed:', error);
    throw error;
  }
};

/**
 * Helper function to check if seeding is needed
 */
export const checkSeedingStatus = async () => {
  try {
    const { getAllBusinessUsers } = await import('../services/firestore');
    const businessUsers = await getAllBusinessUsers();
    return {
      isSeeded: businessUsers.length > 0,
      brandCount: businessUsers.length
    };
  } catch (error) {
    console.error('Error checking seeding status:', error);
    return { isSeeded: false, brandCount: 0 };
  }
};

// Export for manual execution
if (typeof window !== 'undefined') {
  (window as any).seedFirebase = seedFirebaseData;
  (window as any).checkSeedingStatus = checkSeedingStatus;
  console.log('💡 Seeding functions available:');
  console.log('  - Run: window.seedFirebase()');
  console.log('  - Check: window.checkSeedingStatus()');
}
