import { auth } from '../config/firebase';
import { signInWithEmailAndPassword, deleteUser } from 'firebase/auth';
import { chennaiRestaurants } from './chennaiRestaurants';

/**
 * Clear Firebase Authentication users
 * WARNING: This will delete ALL authentication accounts!
 * 
 * Note: Firebase doesn't allow listing all users from client-side.
 * This function attempts to delete known seeded accounts.
 */

// Generate email from brand name (same logic as seeding)
const toEmail = (name: string) => 
  name.toLowerCase().replace(/[^a-z0-9]/g, '') + '@thriftpantry.com';

// Get unique brand emails from restaurant data
const getUniqueBrandEmails = () => {
  const brandNames = new Set<string>();
  chennaiRestaurants.forEach(r => brandNames.add(r.name));
  return Array.from(brandNames).map(name => toEmail(name));
};

export const clearAuthUsers = async () => {
  console.log('🗑️ Starting Firebase Auth cleanup...');
  console.log('⚠️  WARNING: This will attempt to delete seeded authentication accounts');
  
  // Generate emails dynamically from restaurant data
  const knownEmails = getUniqueBrandEmails();
  
  const password = 'password123';
  let deletedCount = 0;
  let errorCount = 0;
  
  console.log(`\n📋 Attempting to delete ${knownEmails.length} known accounts...\n`);
  
  for (const email of knownEmails) {
    try {
      // Sign in as the user
      const userCred = await signInWithEmailAndPassword(auth, email, password);
      
      // Delete the user
      await deleteUser(userCred.user);
      
      console.log(`✅ Deleted: ${email}`);
      deletedCount++;
    } catch (error: any) {
      if (error.code === 'auth/user-not-found' || error.code === 'auth/invalid-credential') {
        // User doesn't exist, skip silently
      } else {
        console.log(`⚠️  Error deleting ${email}: ${error.message}`);
        errorCount++;
      }
    }
  }
  
  console.log(`\n✅ Auth cleanup completed!`);
  console.log(`📊 Summary:`);
  console.log(`  - Deleted: ${deletedCount} accounts`);
  console.log(`  - Errors: ${errorCount}`);
  console.log(`  - Not found: ${knownEmails.length - deletedCount - errorCount}`);
  
  return {
    success: true,
    deletedCount,
    errorCount,
    message: 'Auth users cleared'
  };
};

// Expose to window for console access
if (typeof window !== 'undefined') {
  (window as any).clearAuthUsers = clearAuthUsers;
  console.log('💡 Auth cleanup function available:');
  console.log('  - Run: await window.clearAuthUsers()');
}
