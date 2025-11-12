import { collection, getDocs, deleteDoc, doc } from 'firebase/firestore';
import { db } from '../config/firebase';

/**
 * Clear all data from Firestore database
 * WARNING: This will delete ALL data from all collections!
 */
export const clearAllData = async () => {
  console.log('🗑️ Starting database cleanup...');
  
  const collections = ['restaurants', 'items', 'users', 'customers'];
  let totalDeleted = 0;

  try {
    for (const collectionName of collections) {
      console.log(`\n📂 Clearing ${collectionName} collection...`);
      
      const collectionRef = collection(db, collectionName);
      const snapshot = await getDocs(collectionRef);
      
      console.log(`   Found ${snapshot.size} documents`);
      
      // Delete all documents in batches
      const deletePromises = snapshot.docs.map(document => 
        deleteDoc(doc(db, collectionName, document.id))
      );
      
      await Promise.all(deletePromises);
      totalDeleted += snapshot.size;
      
      console.log(`   ✅ Deleted ${snapshot.size} documents from ${collectionName}`);
    }

    // Also clear orders subcollection (nested structure)
    console.log('\n📂 Clearing orders subcollection...');
    try {
      const restaurantsSnapshot = await getDocs(collection(db, 'restaurants'));
      let ordersDeleted = 0;
      
      for (const restaurant of restaurantsSnapshot.docs) {
        const ordersRef = collection(db, 'orders', restaurant.id, 'orders');
        const ordersSnapshot = await getDocs(ordersRef);
        
        const deleteOrderPromises = ordersSnapshot.docs.map(order =>
          deleteDoc(doc(db, 'orders', restaurant.id, 'orders', order.id))
        );
        
        await Promise.all(deleteOrderPromises);
        ordersDeleted += ordersSnapshot.size;
      }
      
      console.log(`   ✅ Deleted ${ordersDeleted} orders`);
      totalDeleted += ordersDeleted;
    } catch (error) {
      console.log('   ℹ️ No orders to delete');
    }

    console.log(`\n✅ Database cleared successfully!`);
    console.log(`📊 Total documents deleted: ${totalDeleted}`);
    console.log(`\n🌱 Ready for fresh seeding!`);
    console.log(`   Run: await window.seedAllRestaurants()`);
    
    return {
      success: true,
      totalDeleted,
      message: 'Database cleared successfully'
    };
  } catch (error) {
    console.error('❌ Error clearing database:', error);
    throw error;
  }
};

// Expose to window for console access
if (typeof window !== 'undefined') {
  (window as any).clearAllData = clearAllData;
}
