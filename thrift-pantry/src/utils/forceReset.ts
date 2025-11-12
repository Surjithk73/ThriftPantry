import { collection, getDocs, deleteDoc, doc } from 'firebase/firestore';
import { db, auth } from '../config/firebase';
import { signInWithEmailAndPassword, deleteUser } from 'firebase/auth';

/**
 * Force reset - Clears Firestore first, then attempts to clean Auth
 * This is more reliable than trying to delete Auth users that may not exist
 */
export const forceReset = async () => {
  console.log('🔄 Starting FORCE RESET...\n');
  console.log('This will:');
  console.log('  1. Clear ALL Firestore collections');
  console.log('  2. Attempt to clean Firebase Auth (best effort)\n');
  
  let totalDeleted = 0;
  
  try {
    // Step 1: Clear Firestore completely
    console.log('📂 Step 1: Clearing Firestore...\n');
    
    const collections = ['users', 'customers', 'restaurants', 'items', 'orders'];
    
    for (const collectionName of collections) {
      console.log(`   Clearing ${collectionName}...`);
      
      const collectionRef = collection(db, collectionName);
      const snapshot = await getDocs(collectionRef);
      
      if (snapshot.size > 0) {
        const deletePromises = snapshot.docs.map(document => 
          deleteDoc(doc(db, collectionName, document.id))
        );
        
        await Promise.all(deletePromises);
        totalDeleted += snapshot.size;
        console.log(`   ✅ Deleted ${snapshot.size} documents from ${collectionName}`);
      } else {
        console.log(`   ℹ️  ${collectionName} is already empty`);
      }
    }
    
    console.log(`\n✅ Firestore cleared! Total: ${totalDeleted} documents\n`);
    
    // Step 2: Get user emails from Firestore users collection before it was cleared
    // Since we just cleared it, we'll try to delete auth users by attempting common patterns
    console.log('🔐 Step 2: Cleaning Firebase Authentication...\n');
    console.log('   Note: This is best-effort. Some accounts may remain.');
    console.log('   You can manually delete them from Firebase Console → Authentication\n');
    
    // We can't list all auth users from client-side
    // So we just inform the user
    console.log('   ⚠️  To completely clear Firebase Auth:');
    console.log('   1. Go to Firebase Console');
    console.log('   2. Navigate to Authentication → Users');
    console.log('   3. Select all users and delete them');
    console.log('   4. Or use the clearAuthUsers() function if you know the emails\n');
    
    console.log('✨ FORCE RESET COMPLETED! ✨\n');
    console.log('📊 Summary:');
    console.log(`  - Firestore documents deleted: ${totalDeleted}`);
    console.log(`  - Firebase Auth: Manual cleanup recommended\n`);
    console.log('🌱 Ready for fresh seeding!');
    console.log('   Run: await window.seedAllRestaurants()\n');
    
    return {
      success: true,
      totalDeleted,
      message: 'Force reset completed - Firestore cleared'
    };
  } catch (error) {
    console.error('❌ Error during force reset:', error);
    throw error;
  }
};

/**
 * Alternative: Try to delete auth users if we have the email list
 */
export const cleanupAuthWithEmails = async (emails: string[]) => {
  console.log(`🗑️ Attempting to delete ${emails.length} auth accounts...\n`);
  
  const password = 'password123';
  let deletedCount = 0;
  let notFoundCount = 0;
  let errorCount = 0;
  
  for (const email of emails) {
    try {
      const userCred = await signInWithEmailAndPassword(auth, email, password);
      await deleteUser(userCred.user);
      console.log(`✅ Deleted: ${email}`);
      deletedCount++;
    } catch (error: any) {
      if (error.code === 'auth/user-not-found' || error.code === 'auth/invalid-credential') {
        notFoundCount++;
      } else if (error.code === 'auth/invalid-email') {
        console.log(`⚠️  Invalid email format: ${email}`);
        errorCount++;
      } else {
        console.log(`⚠️  Error with ${email}: ${error.code}`);
        errorCount++;
      }
    }
  }
  
  console.log(`\n📊 Auth cleanup summary:`);
  console.log(`  - Deleted: ${deletedCount}`);
  console.log(`  - Not found: ${notFoundCount}`);
  console.log(`  - Errors: ${errorCount}\n`);
  
  return { deletedCount, notFoundCount, errorCount };
};

// Expose to window
if (typeof window !== 'undefined') {
  (window as any).forceReset = forceReset;
  (window as any).cleanupAuthWithEmails = cleanupAuthWithEmails;
  console.log('💡 Force reset functions available:');
  console.log('  - Run: await window.forceReset()');
}
