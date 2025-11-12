import { clearAllData } from './clearDatabase';
import { clearAuthUsers } from './clearAuthUsers';

/**
 * Complete database reset - clears both Firestore AND Firebase Authentication
 * This ensures a clean slate for fresh seeding
 */
export const completeReset = async () => {
  console.log('🔄 Starting COMPLETE database reset...\n');
  console.log('This will clear:');
  console.log('  1. All Firestore collections');
  console.log('  2. All Firebase Authentication accounts\n');
  
  try {
    // Step 1: Clear Firestore
    console.log('📂 Step 1: Clearing Firestore...');
    await clearAllData();
    
    console.log('\n');
    
    // Step 2: Clear Firebase Auth
    console.log('🔐 Step 2: Clearing Firebase Authentication...');
    await clearAuthUsers();
    
    console.log('\n\n✨ COMPLETE RESET SUCCESSFUL! ✨\n');
    console.log('🌱 Ready for fresh seeding!');
    console.log('   Run: await window.seedAllRestaurants()\n');
    
    return {
      success: true,
      message: 'Complete reset successful'
    };
  } catch (error) {
    console.error('❌ Error during complete reset:', error);
    throw error;
  }
};

// Expose to window for console access
if (typeof window !== 'undefined') {
  (window as any).completeReset = completeReset;
  console.log('💡 Complete reset function available:');
  console.log('  - Run: await window.completeReset()');
  console.log('  - This clears BOTH Firestore AND Firebase Auth');
}
