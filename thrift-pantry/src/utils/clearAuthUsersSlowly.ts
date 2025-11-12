import { auth } from '../config/firebase';
import { signInWithEmailAndPassword, deleteUser } from 'firebase/auth';
import { chennaiRestaurants } from './chennaiRestaurants';

/**
 * Clear Firebase Authentication users with rate limiting
 * Adds delays to avoid Firebase rate limits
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

// Helper to delay execution
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const clearAuthUsersSlowly = async () => {
  console.log('🗑️ Starting Firebase Auth cleanup (with rate limiting)...');
  console.log('⚠️  This will take a few minutes to avoid rate limits\n');
  
  const knownEmails = getUniqueBrandEmails();
  const password = 'password123';
  let deletedCount = 0;
  let errorCount = 0;
  let notFoundCount = 0;
  
  console.log(`📋 Attempting to delete ${knownEmails.length} accounts...\n`);
  
  for (let i = 0; i < knownEmails.length; i++) {
    const email = knownEmails[i];
    
    try {
      // Sign in as the user
      const userCred = await signInWithEmailAndPassword(auth, email, password);
      
      // Delete the user
      await deleteUser(userCred.user);
      
      console.log(`✅ [${i + 1}/${knownEmails.length}] Deleted: ${email}`);
      deletedCount++;
      
      // Add delay every 5 deletions to avoid rate limits
      if ((i + 1) % 5 === 0) {
        console.log(`   ⏳ Pausing for 3 seconds to avoid rate limits...`);
        await delay(3000);
      }
    } catch (error: any) {
      if (error.code === 'auth/user-not-found' || error.code === 'auth/invalid-credential') {
        notFoundCount++;
      } else if (error.code === 'auth/too-many-requests') {
        console.log(`\n⚠️  Rate limit hit! Waiting 30 seconds...\n`);
        await delay(30000);
        // Retry this email
        i--;
        continue;
      } else {
        console.log(`⚠️  [${i + 1}/${knownEmails.length}] Error with ${email}: ${error.code}`);
        errorCount++;
      }
    }
    
    // Small delay between each operation
    await delay(500);
  }
  
  console.log(`\n✅ Auth cleanup completed!`);
  console.log(`📊 Summary:`);
  console.log(`  - Deleted: ${deletedCount} accounts`);
  console.log(`  - Not found: ${notFoundCount}`);
  console.log(`  - Errors: ${errorCount}\n`);
  
  return {
    success: true,
    deletedCount,
    notFoundCount,
    errorCount,
    message: 'Auth users cleared (with rate limiting)'
  };
};

// Expose to window for console access
if (typeof window !== 'undefined') {
  (window as any).clearAuthUsersSlowly = clearAuthUsersSlowly;
  console.log('💡 Slow auth cleanup function available:');
  console.log('  - Run: await window.clearAuthUsersSlowly()');
  console.log('  - Takes ~5 minutes but avoids rate limits');
}
