import { collection, getDocs, updateDoc, doc } from 'firebase/firestore';
import { db } from '../config/firebase';

/**
 * Update existing restaurants with brand logos
 * Run this once to add logos to existing data
 */
export const updateRestaurantLogos = async () => {
  console.log('🎨 Starting logo update...');
  
  const brandLogos: { [key: string]: string } = {
    'Buhari Hotel': 'https://content.jdmagicbox.com/comp/chennai/q8/044pxx44.xx44.100429182353.m4q8/catalogue/buhari-hotel-restaurant-anna-nagar-west-chennai-restaurants-5ynfnbw.jpg',
    'Saravana Bhavan': 'https://upload.wikimedia.org/wikipedia/en/thumb/5/51/Saravana_Bhavan_logo.svg/1200px-Saravana_Bhavan_logo.svg.png',
    'Zaitoon': 'https://b.zmtcdn.com/data/pictures/chains/0/50960/d0e7c27d3d950d344e5284bdfa0498d0.jpg',
    'Althaf Food Court': 'https://content.jdmagicbox.com/comp/chennai/v6/044pxx44.xx44.180731125007.q7v6/catalogue/althaf-food-court-porur-chennai-biryani-restaurants-1ztfj5nnzv.jpg',
    'Grand Sweets': 'https://content.jdmagicbox.com/comp/chennai/s8/044pxx44.xx44.120217165427.l3s8/catalogue/grand-sweets-and-snacks-adyar-chennai-sweet-shops-2wn3rvd.jpg',
  };

  try {
    const restaurantsRef = collection(db, 'restaurants');
    const snapshot = await getDocs(restaurantsRef);
    
    let updated = 0;
    let skipped = 0;

    for (const docSnapshot of snapshot.docs) {
      const restaurant = docSnapshot.data();
      const brandName = restaurant.brandName || restaurant.name;
      
      // Check if brand has a logo mapping
      const logoUrl = brandLogos[brandName];
      
      if (logoUrl) {
        // Update the restaurant document with logo
        await updateDoc(doc(db, 'restaurants', docSnapshot.id), {
          logo: logoUrl
        });
        console.log(`✅ Updated logo for: ${restaurant.name}`);
        updated++;
      } else {
        console.log(`⚠️ No logo mapping for: ${brandName}`);
        skipped++;
      }
    }

    console.log(`\n🎉 Logo update complete!`);
    console.log(`✅ Updated: ${updated} restaurants`);
    console.log(`⚠️ Skipped: ${skipped} restaurants`);
    
    return { updated, skipped };
  } catch (error) {
    console.error('❌ Error updating logos:', error);
    throw error;
  }
};
