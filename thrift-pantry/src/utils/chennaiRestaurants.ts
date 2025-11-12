// INSANE LOCAL CHENNAI RESTAURANTS - 120+ LOCATIONS! 🔥
export interface ChennaiRestaurant {
  name: string;
  description: string;
  address: string;
  location: {
    lat: number;
    lng: number;
  };
  cuisine: string[];
  image: string;
  phone?: string;
  rating: number;
}

export const chennaiRestaurants: ChennaiRestaurant[] = [
  // SARAVANA BHAVAN - 10 BRANCHES 🔥
  { name: 'Saravana Bhavan', description: 'Famous South Indian vegetarian restaurant chain', address: 'Anna Salai, T. Nagar, Chennai', location: { lat: 13.0418, lng: 80.2341 }, cuisine: ['South Indian', 'Vegetarian'], image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=600&q=80', phone: '+91 44 2814 3736', rating: 4.6 },
  { name: 'Saravana Bhavan', description: 'Famous South Indian vegetarian restaurant chain', address: 'Anna Nagar, Chennai', location: { lat: 13.0850, lng: 80.2100 }, cuisine: ['South Indian', 'Vegetarian'], image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=600&q=80', rating: 4.6 },
  { name: 'Saravana Bhavan', description: 'Famous South Indian vegetarian restaurant chain', address: 'Velachery, Chennai', location: { lat: 12.9820, lng: 80.2200 }, cuisine: ['South Indian', 'Vegetarian'], image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=600&q=80', rating: 4.6 },
  { name: 'Saravana Bhavan', description: 'Famous South Indian vegetarian restaurant chain', address: 'Adyar, Chennai', location: { lat: 13.0067, lng: 80.2550 }, cuisine: ['South Indian', 'Vegetarian'], image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=600&q=80', rating: 4.6 },
  { name: 'Saravana Bhavan', description: 'Famous South Indian vegetarian restaurant chain', address: 'Nungambakkam, Chennai', location: { lat: 13.0600, lng: 80.2400 }, cuisine: ['South Indian', 'Vegetarian'], image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=600&q=80', rating: 4.6 },
  { name: 'Saravana Bhavan', description: 'Famous South Indian vegetarian restaurant chain', address: 'Mylapore, Chennai', location: { lat: 13.0330, lng: 80.2700 }, cuisine: ['South Indian', 'Vegetarian'], image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=600&q=80', rating: 4.6 },
  { name: 'Saravana Bhavan', description: 'Famous South Indian vegetarian restaurant chain', address: 'OMR, Chennai', location: { lat: 12.9350, lng: 80.2270 }, cuisine: ['South Indian', 'Vegetarian'], image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=600&q=80', rating: 4.6 },
  { name: 'Saravana Bhavan', description: 'Famous South Indian vegetarian restaurant chain', address: 'Porur, Chennai', location: { lat: 13.0358, lng: 80.1563 }, cuisine: ['South Indian', 'Vegetarian'], image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=600&q=80', rating: 4.6 },
  { name: 'Saravana Bhavan', description: 'Famous South Indian vegetarian restaurant chain', address: 'Tambaram, Chennai', location: { lat: 12.9229, lng: 80.1275 }, cuisine: ['South Indian', 'Vegetarian'], image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=600&q=80', rating: 4.6 },
  { name: 'Saravana Bhavan', description: 'Famous South Indian vegetarian restaurant chain', address: 'Perambur, Chennai', location: { lat: 13.1143, lng: 80.2378 }, cuisine: ['South Indian', 'Vegetarian'], image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=600&q=80', rating: 4.6 },

  // MURUGAN IDLI SHOP - 8 BRANCHES 🔥
  { name: 'Murugan Idli Shop', description: 'Famous for soft idlis and authentic filter coffee', address: 'G.N. Chetty Road, T. Nagar, Chennai', location: { lat: 13.0426, lng: 80.2336 }, cuisine: ['South Indian', 'Breakfast'], image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=600&q=80', phone: '+91 44 2815 2289', rating: 4.7 },
  { name: 'Murugan Idli Shop', description: 'Famous for soft idlis and authentic filter coffee', address: 'Anna Nagar, Chennai', location: { lat: 13.0853, lng: 80.2109 }, cuisine: ['South Indian', 'Breakfast'], image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=600&q=80', rating: 4.7 },
  { name: 'Murugan Idli Shop', description: 'Famous for soft idlis and authentic filter coffee', address: 'Besant Nagar, Chennai', location: { lat: 13.0006, lng: 80.2707 }, cuisine: ['South Indian', 'Breakfast'], image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=600&q=80', rating: 4.7 },
  { name: 'Murugan Idli Shop', description: 'Famous for soft idlis and authentic filter coffee', address: 'Velachery, Chennai', location: { lat: 12.9822, lng: 80.2200 }, cuisine: ['South Indian', 'Breakfast'], image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=600&q=80', rating: 4.7 },
  { name: 'Murugan Idli Shop', description: 'Famous for soft idlis and authentic filter coffee', address: 'Adyar, Chennai', location: { lat: 13.0055, lng: 80.2555 }, cuisine: ['South Indian', 'Breakfast'], image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=600&q=80', rating: 4.7 },
  { name: 'Murugan Idli Shop', description: 'Famous for soft idlis and authentic filter coffee', address: 'Porur, Chennai', location: { lat: 13.0360, lng: 80.1565 }, cuisine: ['South Indian', 'Breakfast'], image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=600&q=80', rating: 4.7 },
  { name: 'Murugan Idli Shop', description: 'Famous for soft idlis and authentic filter coffee', address: 'KK Nagar, Chennai', location: { lat: 13.0293, lng: 80.2032 }, cuisine: ['South Indian', 'Breakfast'], image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=600&q=80', rating: 4.7 },
  { name: 'Murugan Idli Shop', description: 'Famous for soft idlis and authentic filter coffee', address: 'Chromepet, Chennai', location: { lat: 12.9516, lng: 80.1462 }, cuisine: ['South Indian', 'Breakfast'], image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=600&q=80', rating: 4.7 },

  // ANJAPPAR CHETTINAD - 8 BRANCHES 🔥
  { name: 'Anjappar Chettinad', description: 'Authentic Chettinad cuisine with traditional spices', address: 'Cathedral Road, Gopalapuram, Chennai', location: { lat: 13.0569, lng: 80.2462 }, cuisine: ['Chettinad', 'Non-Vegetarian'], image: 'https://images.unsplash.com/photo-1567337710282-00832b415979?w=600&q=80', phone: '+91 44 2811 4444', rating: 4.5 },
  { name: 'Anjappar Chettinad', description: 'Authentic Chettinad cuisine with traditional spices', address: 'Nungambakkam, Chennai', location: { lat: 13.0600, lng: 80.2400 }, cuisine: ['Chettinad', 'Non-Vegetarian'], image: 'https://images.unsplash.com/photo-1567337710282-00832b415979?w=600&q=80', rating: 4.5 },
  { name: 'Anjappar Chettinad', description: 'Authentic Chettinad cuisine with traditional spices', address: 'Velachery, Chennai', location: { lat: 12.9800, lng: 80.2200 }, cuisine: ['Chettinad', 'Non-Vegetarian'], image: 'https://images.unsplash.com/photo-1567337710282-00832b415979?w=600&q=80', rating: 4.5 },
  { name: 'Anjappar Chettinad', description: 'Authentic Chettinad cuisine with traditional spices', address: 'Adyar, Chennai', location: { lat: 13.0050, lng: 80.2550 }, cuisine: ['Chettinad', 'Non-Vegetarian'], image: 'https://images.unsplash.com/photo-1567337710282-00832b415979?w=600&q=80', rating: 4.5 },
  { name: 'Anjappar Chettinad', description: 'Authentic Chettinad cuisine with traditional spices', address: 'T. Nagar, Chennai', location: { lat: 13.0400, lng: 80.2300 }, cuisine: ['Chettinad', 'Non-Vegetarian'], image: 'https://images.unsplash.com/photo-1567337710282-00832b415979?w=600&q=80', rating: 4.5 },
  { name: 'Anjappar Chettinad', description: 'Authentic Chettinad cuisine with traditional spices', address: 'Anna Nagar, Chennai', location: { lat: 13.0875, lng: 80.2125 }, cuisine: ['Chettinad', 'Non-Vegetarian'], image: 'https://images.unsplash.com/photo-1567337710282-00832b415979?w=600&q=80', rating: 4.5 },
  { name: 'Anjappar Chettinad', description: 'Authentic Chettinad cuisine with traditional spices', address: 'OMR, Chennai', location: { lat: 12.9355, lng: 80.2275 }, cuisine: ['Chettinad', 'Non-Vegetarian'], image: 'https://images.unsplash.com/photo-1567337710282-00832b415979?w=600&q=80', rating: 4.5 },
  { name: 'Anjappar Chettinad', description: 'Authentic Chettinad cuisine with traditional spices', address: 'Porur, Chennai', location: { lat: 13.0362, lng: 80.1567 }, cuisine: ['Chettinad', 'Non-Vegetarian'], image: 'https://images.unsplash.com/photo-1567337710282-00832b415979?w=600&q=80', rating: 4.5 },

  // BUHARI HOTEL - 7 BRANCHES 🔥
  { name: 'Buhari Hotel', description: 'Legendary biryani since 1951', address: 'Anna Salai, Mount Road, Chennai', location: { lat: 13.0656, lng: 80.2618 }, cuisine: ['Biryani', 'Mughlai'], image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=600&q=80', phone: '+91 44 2854 4391', rating: 4.6 },
  { name: 'Buhari Hotel', description: 'Legendary biryani since 1951', address: 'Anna Nagar, Chennai', location: { lat: 13.0800, lng: 80.2100 }, cuisine: ['Biryani', 'Mughlai'], image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=600&q=80', rating: 4.6 },
  { name: 'Buhari Hotel', description: 'Legendary biryani since 1951', address: 'Chromepet, Chennai', location: { lat: 12.9500, lng: 80.1400 }, cuisine: ['Biryani', 'Mughlai'], image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=600&q=80', rating: 4.6 },
  { name: 'Buhari Hotel', description: 'Legendary biryani since 1951', address: 'T. Nagar, Chennai', location: { lat: 13.0400, lng: 80.2300 }, cuisine: ['Biryani', 'Mughlai'], image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=600&q=80', rating: 4.6 },
  { name: 'Buhari Hotel', description: 'Legendary biryani since 1951', address: 'Velachery, Chennai', location: { lat: 12.9825, lng: 80.2210 }, cuisine: ['Biryani', 'Mughlai'], image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=600&q=80', rating: 4.6 },
  { name: 'Buhari Hotel', description: 'Legendary biryani since 1951', address: 'Besant Nagar, Chennai', location: { lat: 13.0010, lng: 80.2710 }, cuisine: ['Biryani', 'Mughlai'], image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=600&q=80', rating: 4.6 },
  { name: 'Buhari Hotel', description: 'Legendary biryani since 1951', address: 'OMR, Chennai', location: { lat: 12.9360, lng: 80.2280 }, cuisine: ['Biryani', 'Mughlai'], image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=600&q=80', rating: 4.6 },

  // ADYAR ANANDA BHAVAN (A2B) - 12 BRANCHES 🔥
  { name: 'Adyar Ananda Bhavan', description: 'Popular chain for South Indian sweets and snacks', address: 'GN Chetty Road, T Nagar, Chennai', location: { lat: 13.0410, lng: 80.2345 }, cuisine: ['South Indian', 'Sweets', 'Vegetarian'], image: 'https://images.unsplash.com/photo-1606471191009-63aa95e10417?w=600&q=80', phone: '+91 44 2434 1191', rating: 4.4 },
  { name: 'Adyar Ananda Bhavan', description: 'Popular chain for South Indian sweets and snacks', address: 'Anna Nagar, Chennai', location: { lat: 13.0850, lng: 80.2100 }, cuisine: ['South Indian', 'Sweets', 'Vegetarian'], image: 'https://images.unsplash.com/photo-1606471191009-63aa95e10417?w=600&q=80', rating: 4.4 },
  { name: 'Adyar Ananda Bhavan', description: 'Popular chain for South Indian sweets and snacks', address: 'Velachery, Chennai', location: { lat: 12.9800, lng: 80.2200 }, cuisine: ['South Indian', 'Sweets', 'Vegetarian'], image: 'https://images.unsplash.com/photo-1606471191009-63aa95e10417?w=600&q=80', rating: 4.4 },
  { name: 'Adyar Ananda Bhavan', description: 'Popular chain for South Indian sweets and snacks', address: 'Adyar, Chennai', location: { lat: 13.0060, lng: 80.2550 }, cuisine: ['South Indian', 'Sweets', 'Vegetarian'], image: 'https://images.unsplash.com/photo-1606471191009-63aa95e10417?w=600&q=80', rating: 4.4 },
  { name: 'Adyar Ananda Bhavan', description: 'Popular chain for South Indian sweets and snacks', address: 'Nungambakkam, Chennai', location: { lat: 13.0600, lng: 80.2400 }, cuisine: ['South Indian', 'Sweets', 'Vegetarian'], image: 'https://images.unsplash.com/photo-1606471191009-63aa95e10417?w=600&q=80', rating: 4.4 },
  { name: 'Adyar Ananda Bhavan', description: 'Popular chain for South Indian sweets and snacks', address: 'Mylapore, Chennai', location: { lat: 13.0345, lng: 80.2625 }, cuisine: ['South Indian', 'Sweets', 'Vegetarian'], image: 'https://images.unsplash.com/photo-1606471191009-63aa95e10417?w=600&q=80', rating: 4.4 },
  { name: 'Adyar Ananda Bhavan', description: 'Popular chain for South Indian sweets and snacks', address: 'Porur, Chennai', location: { lat: 13.0364, lng: 80.1569 }, cuisine: ['South Indian', 'Sweets', 'Vegetarian'], image: 'https://images.unsplash.com/photo-1606471191009-63aa95e10417?w=600&q=80', rating: 4.4 },
  { name: 'Adyar Ananda Bhavan', description: 'Popular chain for South Indian sweets and snacks', address: 'Tambaram, Chennai', location: { lat: 12.9231, lng: 80.1277 }, cuisine: ['South Indian', 'Sweets', 'Vegetarian'], image: 'https://images.unsplash.com/photo-1606471191009-63aa95e10417?w=600&q=80', rating: 4.4 },
  { name: 'Adyar Ananda Bhavan', description: 'Popular chain for South Indian sweets and snacks', address: 'OMR, Chennai', location: { lat: 12.9365, lng: 80.2285 }, cuisine: ['South Indian', 'Sweets', 'Vegetarian'], image: 'https://images.unsplash.com/photo-1606471191009-63aa95e10417?w=600&q=80', rating: 4.4 },
  { name: 'Adyar Ananda Bhavan', description: 'Popular chain for South Indian sweets and snacks', address: 'KK Nagar, Chennai', location: { lat: 13.0295, lng: 80.2034 }, cuisine: ['South Indian', 'Sweets', 'Vegetarian'], image: 'https://images.unsplash.com/photo-1606471191009-63aa95e10417?w=600&q=80', rating: 4.4 },
  { name: 'Adyar Ananda Bhavan', description: 'Popular chain for South Indian sweets and snacks', address: 'Royapettah, Chennai', location: { lat: 13.0558, lng: 80.2632 }, cuisine: ['South Indian', 'Sweets', 'Vegetarian'], image: 'https://images.unsplash.com/photo-1606471191009-63aa95e10417?w=600&q=80', rating: 4.4 },
  { name: 'Adyar Ananda Bhavan', description: 'Popular chain for South Indian sweets and snacks', address: 'Vadapalani, Chennai', location: { lat: 13.0505, lng: 80.2121 }, cuisine: ['South Indian', 'Sweets', 'Vegetarian'], image: 'https://images.unsplash.com/photo-1606471191009-63aa95e10417?w=600&q=80', rating: 4.4 },

  // SANGEETHA RESTAURANT - 8 BRANCHES 🔥
  { name: 'Sangeetha Restaurant', description: 'Multi-cuisine vegetarian restaurant', address: 'Luz Church Road, Mylapore, Chennai', location: { lat: 13.0339, lng: 80.2619 }, cuisine: ['Vegetarian', 'Multi-Cuisine'], image: 'https://images.unsplash.com/photo-1596797038530-2c107229654b?w=600&q=80', phone: '+91 44 2499 4422', rating: 4.3 },
  { name: 'Sangeetha Restaurant', description: 'Multi-cuisine vegetarian restaurant', address: 'Velachery, Chennai', location: { lat: 12.9800, lng: 80.2200 }, cuisine: ['Vegetarian', 'Multi-Cuisine'], image: 'https://images.unsplash.com/photo-1596797038530-2c107229654b?w=600&q=80', rating: 4.3 },
  { name: 'Sangeetha Restaurant', description: 'Multi-cuisine vegetarian restaurant', address: 'Anna Nagar, Chennai', location: { lat: 13.0850, lng: 80.2100 }, cuisine: ['Vegetarian', 'Multi-Cuisine'], image: 'https://images.unsplash.com/photo-1596797038530-2c107229654b?w=600&q=80', rating: 4.3 },
  { name: 'Sangeetha Restaurant', description: 'Multi-cuisine vegetarian restaurant', address: 'T. Nagar, Chennai', location: { lat: 13.0400, lng: 80.2300 }, cuisine: ['Vegetarian', 'Multi-Cuisine'], image: 'https://images.unsplash.com/photo-1596797038530-2c107229654b?w=600&q=80', rating: 4.3 },
  { name: 'Sangeetha Restaurant', description: 'Multi-cuisine vegetarian restaurant', address: 'Adyar, Chennai', location: { lat: 13.0065, lng: 80.2560 }, cuisine: ['Vegetarian', 'Multi-Cuisine'], image: 'https://images.unsplash.com/photo-1596797038530-2c107229654b?w=600&q=80', rating: 4.3 },
  { name: 'Sangeetha Restaurant', description: 'Multi-cuisine vegetarian restaurant', address: 'Porur, Chennai', location: { lat: 13.0366, lng: 80.1571 }, cuisine: ['Vegetarian', 'Multi-Cuisine'], image: 'https://images.unsplash.com/photo-1596797038530-2c107229654b?w=600&q=80', rating: 4.3 },
  { name: 'Sangeetha Restaurant', description: 'Multi-cuisine vegetarian restaurant', address: 'OMR, Chennai', location: { lat: 12.9370, lng: 80.2290 }, cuisine: ['Vegetarian', 'Multi-Cuisine'], image: 'https://images.unsplash.com/photo-1596797038530-2c107229654b?w=600&q=80', rating: 4.3 },
  { name: 'Sangeetha Restaurant', description: 'Multi-cuisine vegetarian restaurant', address: 'Besant Nagar, Chennai', location: { lat: 13.0015, lng: 80.2715 }, cuisine: ['Vegetarian', 'Multi-Cuisine'], image: 'https://images.unsplash.com/photo-1596797038530-2c107229654b?w=600&q=80', rating: 4.3 },

  // DINDIGUL THALAPPAKATTI - 6 BRANCHES 🔥
  { name: 'Dindigul Thalappakatti', description: 'Famous for authentic Dindigul style biryani', address: 'Velachery Main Road, Chennai', location: { lat: 12.9784, lng: 80.2206 }, cuisine: ['Biryani', 'Tamil'], image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=600&q=80', phone: '+91 44 2243 4343', rating: 4.8 },
  { name: 'Dindigul Thalappakatti', description: 'Famous for authentic Dindigul style biryani', address: 'Nungambakkam, Chennai', location: { lat: 13.0600, lng: 80.2400 }, cuisine: ['Biryani', 'Tamil'], image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=600&q=80', rating: 4.8 },
  { name: 'Dindigul Thalappakatti', description: 'Famous for authentic Dindigul style biryani', address: 'Anna Nagar, Chennai', location: { lat: 13.0850, lng: 80.2100 }, cuisine: ['Biryani', 'Tamil'], image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=600&q=80', rating: 4.8 },
  { name: 'Dindigul Thalappakatti', description: 'Famous for authentic Dindigul style biryani', address: 'Adyar, Chennai', location: { lat: 13.0050, lng: 80.2550 }, cuisine: ['Biryani', 'Tamil'], image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=600&q=80', rating: 4.8 },
  { name: 'Dindigul Thalappakatti', description: 'Famous for authentic Dindigul style biryani', address: 'OMR, Chennai', location: { lat: 12.9375, lng: 80.2295 }, cuisine: ['Biryani', 'Tamil'], image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=600&q=80', rating: 4.8 },
  { name: 'Dindigul Thalappakatti', description: 'Famous for authentic Dindigul style biryani', address: 'Porur, Chennai', location: { lat: 13.0368, lng: 80.1573 }, cuisine: ['Biryani', 'Tamil'], image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=600&q=80', rating: 4.8 },

  // ZAITOON - 6 BRANCHES 🔥
  { name: 'Zaitoon', description: 'Famous for Mughlai and North Indian cuisine', address: 'Adyar, Chennai', location: { lat: 13.0050, lng: 80.2550 }, cuisine: ['Mughlai', 'North Indian'], image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=600&q=80', phone: '+91 44 2491 2491', rating: 4.4 },
  { name: 'Zaitoon', description: 'Famous for Mughlai and North Indian cuisine', address: 'Velachery, Chennai', location: { lat: 12.9800, lng: 80.2200 }, cuisine: ['Mughlai', 'North Indian'], image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=600&q=80', rating: 4.4 },
  { name: 'Zaitoon', description: 'Famous for Mughlai and North Indian cuisine', address: 'Anna Nagar, Chennai', location: { lat: 13.0850, lng: 80.2100 }, cuisine: ['Mughlai', 'North Indian'], image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=600&q=80', rating: 4.4 },
  { name: 'Zaitoon', description: 'Famous for Mughlai and North Indian cuisine', address: 'T. Nagar, Chennai', location: { lat: 13.0400, lng: 80.2300 }, cuisine: ['Mughlai', 'North Indian'], image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=600&q=80', rating: 4.4 },
  { name: 'Zaitoon', description: 'Famous for Mughlai and North Indian cuisine', address: 'OMR, Chennai', location: { lat: 12.9380, lng: 80.2300 }, cuisine: ['Mughlai', 'North Indian'], image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=600&q=80', rating: 4.4 },
  { name: 'Zaitoon', description: 'Famous for Mughlai and North Indian cuisine', address: 'Besant Nagar, Chennai', location: { lat: 13.0020, lng: 80.2720 }, cuisine: ['Mughlai', 'North Indian'], image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=600&q=80', rating: 4.4 },

  // SUKKUBHAI BIRYANI - 8 BRANCHES 🔥🔥🔥 (NEW!)
  { name: 'Sukkubhai Biryani', description: 'Famous for authentic Hyderabadi biryani', address: 'Royapuram, Chennai', location: { lat: 13.1090, lng: 80.2950 }, cuisine: ['Biryani', 'Hyderabadi'], image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=600&q=80', rating: 4.7 },
  { name: 'Sukkubhai Biryani', description: 'Famous for authentic Hyderabadi biryani', address: 'Anna Nagar, Chennai', location: { lat: 13.0892, lng: 80.2106 }, cuisine: ['Biryani', 'Hyderabadi'], image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=600&q=80', rating: 4.7 },
  { name: 'Sukkubhai Biryani', description: 'Famous for authentic Hyderabadi biryani', address: 'T. Nagar, Chennai', location: { lat: 13.0461, lng: 80.2391 }, cuisine: ['Biryani', 'Hyderabadi'], image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=600&q=80', rating: 4.7 },
  { name: 'Sukkubhai Biryani', description: 'Famous for authentic Hyderabadi biryani', address: 'Velachery, Chennai', location: { lat: 12.9851, lng: 80.2236 }, cuisine: ['Biryani', 'Hyderabadi'], image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=600&q=80', rating: 4.7 },
  { name: 'Sukkubhai Biryani', description: 'Famous for authentic Hyderabadi biryani', address: 'Adyar, Chennai', location: { lat: 13.0100, lng: 80.2595 }, cuisine: ['Biryani', 'Hyderabadi'], image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=600&q=80', rating: 4.7 },
  { name: 'Sukkubhai Biryani', description: 'Famous for authentic Hyderabadi biryani', address: 'OMR, Chennai', location: { lat: 12.9406, lng: 80.2326 }, cuisine: ['Biryani', 'Hyderabadi'], image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=600&q=80', rating: 4.7 },
  { name: 'Sukkubhai Biryani', description: 'Famous for authentic Hyderabadi biryani', address: 'Porur, Chennai', location: { lat: 13.0384, lng: 80.1589 }, cuisine: ['Biryani', 'Hyderabadi'], image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=600&q=80', rating: 4.7 },
  { name: 'Sukkubhai Biryani', description: 'Famous for authentic Hyderabadi biryani', address: 'Mylapore, Chennai', location: { lat: 13.0375, lng: 80.2655 }, cuisine: ['Biryani', 'Hyderabadi'], image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=600&q=80', rating: 4.7 },

  // SS HYDERABAD BIRYANI - 7 BRANCHES 🔥🔥🔥 (NEW!)
  { name: 'SS Hyderabad Biryani', description: 'Authentic Hyderabadi dum biryani specialist', address: 'Aminjikarai, Chennai', location: { lat: 13.0705, lng: 80.2210 }, cuisine: ['Biryani', 'Hyderabadi'], image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=600&q=80', rating: 4.6 },
  { name: 'SS Hyderabad Biryani', description: 'Authentic Hyderabadi dum biryani specialist', address: 'Anna Nagar, Chennai', location: { lat: 13.0894, lng: 80.2108 }, cuisine: ['Biryani', 'Hyderabadi'], image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=600&q=80', rating: 4.6 },
  { name: 'SS Hyderabad Biryani', description: 'Authentic Hyderabadi dum biryani specialist', address: 'T. Nagar, Chennai', location: { lat: 13.0463, lng: 80.2393 }, cuisine: ['Biryani', 'Hyderabadi'], image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=600&q=80', rating: 4.6 },
  { name: 'SS Hyderabad Biryani', description: 'Authentic Hyderabadi dum biryani specialist', address: 'Velachery, Chennai', location: { lat: 12.9853, lng: 80.2238 }, cuisine: ['Biryani', 'Hyderabadi'], image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=600&q=80', rating: 4.6 },
  { name: 'SS Hyderabad Biryani', description: 'Authentic Hyderabadi dum biryani specialist', address: 'Adyar, Chennai', location: { lat: 13.0105, lng: 80.2600 }, cuisine: ['Biryani', 'Hyderabadi'], image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=600&q=80', rating: 4.6 },
  { name: 'SS Hyderabad Biryani', description: 'Authentic Hyderabadi dum biryani specialist', address: 'Vadapalani, Chennai', location: { lat: 13.0510, lng: 80.2126 }, cuisine: ['Biryani', 'Hyderabadi'], image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=600&q=80', rating: 4.6 },
  { name: 'SS Hyderabad Biryani', description: 'Authentic Hyderabadi dum biryani specialist', address: 'OMR, Chennai', location: { lat: 12.9408, lng: 80.2328 }, cuisine: ['Biryani', 'Hyderabadi'], image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=600&q=80', rating: 4.6 },

  // ALTHAF FOOD COURT - 6 BRANCHES 🔥🔥🔥 (NEW!)
  { name: 'Althaf Food Court', description: 'Popular for biryanis and mixed rice varieties', address: 'Triplicane, Chennai', location: { lat: 13.0610, lng: 80.2810 }, cuisine: ['Biryani', 'Mixed Rice'], image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=600&q=80', rating: 4.5 },
  { name: 'Althaf Food Court', description: 'Popular for biryanis and mixed rice varieties', address: 'Royapuram, Chennai', location: { lat: 13.1095, lng: 80.2955 }, cuisine: ['Biryani', 'Mixed Rice'], image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=600&q=80', rating: 4.5 },
  { name: 'Althaf Food Court', description: 'Popular for biryanis and mixed rice varieties', address: 'Anna Nagar, Chennai', location: { lat: 13.0896, lng: 80.2110 }, cuisine: ['Biryani', 'Mixed Rice'], image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=600&q=80', rating: 4.5 },
  { name: 'Althaf Food Court', description: 'Popular for biryanis and mixed rice varieties', address: 'Velachery, Chennai', location: { lat: 12.9855, lng: 80.2240 }, cuisine: ['Biryani', 'Mixed Rice'], image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=600&q=80', rating: 4.5 },
  { name: 'Althaf Food Court', description: 'Popular for biryanis and mixed rice varieties', address: 'T. Nagar, Chennai', location: { lat: 13.0465, lng: 80.2395 }, cuisine: ['Biryani', 'Mixed Rice'], image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=600&q=80', rating: 4.5 },
  { name: 'Althaf Food Court', description: 'Popular for biryanis and mixed rice varieties', address: 'Porur, Chennai', location: { lat: 13.0386, lng: 80.1591 }, cuisine: ['Biryani', 'Mixed Rice'], image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=600&q=80', rating: 4.5 },

  // PONNUSAMY HOTEL - 5 BRANCHES 🔥
  { name: 'Ponnusamy Hotel', description: 'Famous for Chettinad non-veg dishes', address: 'Poonamallee High Road, Kilpauk, Chennai', location: { lat: 13.0792, lng: 80.2414 }, cuisine: ['Chettinad', 'Non-Vegetarian'], image: 'https://images.unsplash.com/photo-1567337710282-00832b415979?w=600&q=80', phone: '+91 44 2641 0693', rating: 4.5 },
  { name: 'Ponnusamy Hotel', description: 'Famous for Chettinad non-veg dishes', address: 'RA Puram, Chennai', location: { lat: 13.0328, lng: 80.2525 }, cuisine: ['Chettinad', 'Non-Vegetarian'], image: 'https://images.unsplash.com/photo-1567337710282-00832b415979?w=600&q=80', rating: 4.5 },
  { name: 'Ponnusamy Hotel', description: 'Famous for Chettinad non-veg dishes', address: 'Adyar, Chennai', location: { lat: 13.0070, lng: 80.2565 }, cuisine: ['Chettinad', 'Non-Vegetarian'], image: 'https://images.unsplash.com/photo-1567337710282-00832b415979?w=600&q=80', rating: 4.5 },
  { name: 'Ponnusamy Hotel', description: 'Famous for Chettinad non-veg dishes', address: 'T. Nagar, Chennai', location: { lat: 13.0430, lng: 80.2360 }, cuisine: ['Chettinad', 'Non-Vegetarian'], image: 'https://images.unsplash.com/photo-1567337710282-00832b415979?w=600&q=80', rating: 4.5 },
  { name: 'Ponnusamy Hotel', description: 'Famous for Chettinad non-veg dishes', address: 'Porur, Chennai', location: { lat: 13.0370, lng: 80.1575 }, cuisine: ['Chettinad', 'Non-Vegetarian'], image: 'https://images.unsplash.com/photo-1567337710282-00832b415979?w=600&q=80', rating: 4.5 },

  // JUNIOR KUPPANNA - 4 BRANCHES 🔥
  { name: 'Junior Kuppanna', description: 'Kongu Nadu style biryani and Tamil cuisine', address: 'Nandanam, Chennai', location: { lat: 13.0268, lng: 80.2410 }, cuisine: ['Tamil', 'Biryani'], image: 'https://images.unsplash.com/photo-1596797038530-2c107229654b?w=600&q=80', phone: '+91 44 2434 0777', rating: 4.4 },
  { name: 'Junior Kuppanna', description: 'Kongu Nadu style biryani and Tamil cuisine', address: 'T. Nagar, Chennai', location: { lat: 13.0425, lng: 80.2355 }, cuisine: ['Tamil', 'Biryani'], image: 'https://images.unsplash.com/photo-1596797038530-2c107229654b?w=600&q=80', rating: 4.4 },
  { name: 'Junior Kuppanna', description: 'Kongu Nadu style biryani and Tamil cuisine', address: 'Adyar, Chennai', location: { lat: 13.0075, lng: 80.2570 }, cuisine: ['Tamil', 'Biryani'], image: 'https://images.unsplash.com/photo-1596797038530-2c107229654b?w=600&q=80', rating: 4.4 },
  { name: 'Junior Kuppanna', description: 'Kongu Nadu style biryani and Tamil cuisine', address: 'Velachery, Chennai', location: { lat: 12.9830, lng: 80.2215 }, cuisine: ['Tamil', 'Biryani'], image: 'https://images.unsplash.com/photo-1596797038530-2c107229654b?w=600&q=80', rating: 4.4 },

  // VASANTA BHAVAN - 4 BRANCHES 🔥
  { name: 'Vasanta Bhavan', description: 'Pure vegetarian with wide range of dosas', address: 'Anna Nagar, Chennai', location: { lat: 13.0878, lng: 80.2086 }, cuisine: ['South Indian', 'Vegetarian'], image: 'https://images.unsplash.com/photo-1596797038530-2c107229654b?w=600&q=80', phone: '+91 44 2626 5461', rating: 4.4 },
  { name: 'Vasanta Bhavan', description: 'Pure vegetarian with wide range of dosas', address: 'T. Nagar, Chennai', location: { lat: 13.0420, lng: 80.2350 }, cuisine: ['South Indian', 'Vegetarian'], image: 'https://images.unsplash.com/photo-1596797038530-2c107229654b?w=600&q=80', rating: 4.4 },
  { name: 'Vasanta Bhavan', description: 'Pure vegetarian with wide range of dosas', address: 'Mylapore, Chennai', location: { lat: 13.0350, lng: 80.2630 }, cuisine: ['South Indian', 'Vegetarian'], image: 'https://images.unsplash.com/photo-1596797038530-2c107229654b?w=600&q=80', rating: 4.4 },
  { name: 'Vasanta Bhavan', description: 'Pure vegetarian with wide range of dosas', address: 'Porur, Chennai', location: { lat: 13.0372, lng: 80.1577 }, cuisine: ['South Indian', 'Vegetarian'], image: 'https://images.unsplash.com/photo-1596797038530-2c107229654b?w=600&q=80', rating: 4.4 },

  // KUMARAKOM - 4 BRANCHES 🔥
  { name: 'Kumarakom Restaurant', description: 'Authentic Kerala cuisine and seafood', address: 'Sterling Road, Nungambakkam, Chennai', location: { lat: 13.0594, lng: 80.2428 }, cuisine: ['Kerala', 'Seafood'], image: 'https://images.unsplash.com/photo-1559314809-0d155014e29e?w=600&q=80', phone: '+91 44 2833 7373', rating: 4.6 },
  { name: 'Kumarakom Restaurant', description: 'Authentic Kerala cuisine and seafood', address: 'Anna Nagar, Chennai', location: { lat: 13.0850, lng: 80.2100 }, cuisine: ['Kerala', 'Seafood'], image: 'https://images.unsplash.com/photo-1559314809-0d155014e29e?w=600&q=80', rating: 4.6 },
  { name: 'Kumarakom Restaurant', description: 'Authentic Kerala cuisine and seafood', address: 'Velachery, Chennai', location: { lat: 12.9800, lng: 80.2200 }, cuisine: ['Kerala', 'Seafood'], image: 'https://images.unsplash.com/photo-1559314809-0d155014e29e?w=600&q=80', rating: 4.6 },
  { name: 'Kumarakom Restaurant', description: 'Authentic Kerala cuisine and seafood', address: 'OMR, Chennai', location: { lat: 12.9385, lng: 80.2305 }, cuisine: ['Kerala', 'Seafood'], image: 'https://images.unsplash.com/photo-1559314809-0d155014e29e?w=600&q=80', rating: 4.6 },

  // POPULAR SINGLE/DUAL LOCATION RESTAURANTS 🔥🔥🔥
  { name: 'Hotel Pandian', description: 'Pure vegetarian restaurant famous for thalis', address: 'Kennet Lane, Egmore, Chennai', location: { lat: 13.0732, lng: 80.2609 }, cuisine: ['Vegetarian', 'South Indian'], image: 'https://images.unsplash.com/photo-1596797038530-2c107229654b?w=600&q=80', phone: '+91 44 2819 2231', rating: 4.5 },
  
  { name: 'Rayars Mess', description: 'Traditional filter coffee and South Indian breakfast', address: 'Royapettah, Chennai', location: { lat: 13.0552, lng: 80.2628 }, cuisine: ['South Indian', 'Breakfast'], image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=600&q=80', phone: '+91 44 2844 8777', rating: 4.5 },
  
  { name: 'Nairs Mess', description: 'Traditional Kerala meals and fish curry', address: 'RA Puram, Chennai', location: { lat: 13.0324, lng: 80.2520 }, cuisine: ['Kerala', 'Non-Vegetarian'], image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=600&q=80', phone: '+91 44 2435 4849', rating: 4.8 },
  
  { name: 'Sea Shell Restaurant', description: 'Seafood specialties and coastal cuisine', address: 'ECR, Palavakkam, Chennai', location: { lat: 12.9482, lng: 80.2442 }, cuisine: ['Seafood', 'Coastal'], image: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=600&q=80', phone: '+91 44 2449 0660', rating: 4.6 },

  // RATHNA CAFE - 4 BRANCHES 🔥
  { name: 'Rathna Cafe', description: 'Authentic filter coffee and South Indian breakfast spot', address: 'Triplicane, Chennai', location: { lat: 13.0600, lng: 80.2800 }, cuisine: ['South Indian', 'Vegetarian'], image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=600&q=80', phone: '+91 44 2858 6666', rating: 4.5 },
  { name: 'Rathna Cafe', description: 'Authentic filter coffee and South Indian breakfast spot', address: 'T. Nagar, Chennai', location: { lat: 13.0400, lng: 80.2300 }, cuisine: ['South Indian', 'Vegetarian'], image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=600&q=80', rating: 4.5 },
  { name: 'Rathna Cafe', description: 'Authentic filter coffee and South Indian breakfast spot', address: 'Velachery, Chennai', location: { lat: 12.9800, lng: 80.2200 }, cuisine: ['South Indian', 'Vegetarian'], image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=600&q=80', rating: 4.5 },
  { name: 'Rathna Cafe', description: 'Authentic filter coffee and South Indian breakfast spot', address: 'Mylapore, Chennai', location: { lat: 13.0355, lng: 80.2635 }, cuisine: ['South Indian', 'Vegetarian'], image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=600&q=80', rating: 4.5 },

  // SREE GUPTA BHAVAN - 6 BRANCHES 🔥
  { name: 'Sree Gupta Bhavan', description: 'Traditional vegetarian restaurant with North and South Indian dishes', address: 'T. Nagar, Chennai', location: { lat: 13.0410, lng: 80.2345 }, cuisine: ['South Indian', 'North Indian', 'Vegetarian'], image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=600&q=80', phone: '+91 44 2434 5566', rating: 4.3 },
  { name: 'Sree Gupta Bhavan', description: 'Traditional vegetarian restaurant with North and South Indian dishes', address: 'Anna Nagar, Chennai', location: { lat: 13.0850, lng: 80.2100 }, cuisine: ['South Indian', 'North Indian', 'Vegetarian'], image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=600&q=80', rating: 4.3 },
  { name: 'Sree Gupta Bhavan', description: 'Traditional vegetarian restaurant with North and South Indian dishes', address: 'Velachery, Chennai', location: { lat: 12.9800, lng: 80.2200 }, cuisine: ['South Indian', 'North Indian', 'Vegetarian'], image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=600&q=80', rating: 4.3 },
  { name: 'Sree Gupta Bhavan', description: 'Traditional vegetarian restaurant with North and South Indian dishes', address: 'Adyar, Chennai', location: { lat: 13.0060, lng: 80.2550 }, cuisine: ['South Indian', 'North Indian', 'Vegetarian'], image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=600&q=80', rating: 4.3 },
  { name: 'Sree Gupta Bhavan', description: 'Traditional vegetarian restaurant with North and South Indian dishes', address: 'Porur, Chennai', location: { lat: 13.0374, lng: 80.1579 }, cuisine: ['South Indian', 'North Indian', 'Vegetarian'], image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=600&q=80', rating: 4.3 },
  { name: 'Sree Gupta Bhavan', description: 'Traditional vegetarian restaurant with North and South Indian dishes', address: 'Mylapore, Chennai', location: { lat: 13.0360, lng: 80.2640 }, cuisine: ['South Indian', 'North Indian', 'Vegetarian'], image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=600&q=80', rating: 4.3 },

  // MORE POPULAR RESTAURANTS 🔥🔥🔥
  { name: 'Dakshin', description: 'Fine dining South Indian restaurant', address: 'Alwarpet, Chennai', location: { lat: 13.0332, lng: 80.2502 }, cuisine: ['South Indian', 'Fine Dining'], image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=600&q=80', phone: '+91 44 2499 4101', rating: 4.6 },
  
  { name: 'The National Lodge', description: 'Heritage restaurant famous for authentic South Indian meals', address: 'George Town, Chennai', location: { lat: 13.0900, lng: 80.2800 }, cuisine: ['South Indian', 'Vegetarian'], image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=600&q=80', phone: '+91 44 2534 1234', rating: 4.2 },
  
  { name: 'Madras Pavilion', description: 'South Indian vegetarian fine dining', address: 'Guindy, Chennai', location: { lat: 13.0100, lng: 80.2200 }, cuisine: ['South Indian', 'Vegetarian'], image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=600&q=80', phone: '+91 44 2220 0000', rating: 4.4 },
  
  { name: 'Momo Sa-Khang', description: 'Tibetan and Chinese cuisine specialist', address: 'Besant Nagar, Chennai', location: { lat: 13.0000, lng: 80.2700 }, cuisine: ['Tibetan', 'Chinese'], image: 'https://images.unsplash.com/photo-1580959375944-1b7eb0eb2fea?w=600&q=80', phone: '+91 44 2441 5555', rating: 4.3 },
  
  { name: 'Wild Garden Café at Amethyst', description: 'European café with garden seating', address: 'Royapettah, Chennai', location: { lat: 13.0610, lng: 80.2439 }, cuisine: ['European', 'Café'], image: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=600&q=80', phone: '+91 44 4203 4888', rating: 4.5 },
  
  { name: 'Kappa Chakka Kandhari', description: 'Traditional Kerala cuisine', address: 'Nungambakkam, Chennai', location: { lat: 13.0611, lng: 80.2440 }, cuisine: ['Kerala', 'Non-Vegetarian'], image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=600&q=80', phone: '+91 44 4217 7777', rating: 4.4 },
  
  { name: 'Benjarong', description: 'Royal Thai cuisine', address: 'Alwarpet, Chennai', location: { lat: 13.0331, lng: 80.2501 }, cuisine: ['Thai', 'Asian'], image: 'https://images.unsplash.com/photo-1559847844-5315695dadae?w=600&q=80', phone: '+91 44 2499 4101', rating: 4.5 },
  
  { name: 'Pan Asian', description: 'Contemporary Asian fusion cuisine', address: 'Guindy, Chennai', location: { lat: 13.0103, lng: 80.2203 }, cuisine: ['Asian', 'Fusion'], image: 'https://images.unsplash.com/photo-1580959375944-1b7eb0eb2fea?w=600&q=80', phone: '+91 44 2220 0000', rating: 4.3 },
  
  { name: 'Double Roti', description: 'Continental and European cuisine', address: 'T. Nagar, Chennai', location: { lat: 13.0418, lng: 80.2352 }, cuisine: ['Continental', 'European'], image: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=600&q=80', phone: '+91 44 2815 6666', rating: 4.2 },

  { name: 'Tuscana Pizzeria', description: 'Italian cuisine with wood-fired pizzas', address: 'Nungambakkam, Chennai', location: { lat: 13.0608, lng: 80.2437 }, cuisine: ['Italian', 'Pizza'], image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=600&q=80', phone: '+91 44 4217 5555', rating: 4.4 },
  
  { name: 'Mamagoto', description: 'Pan-Asian cuisine with vibrant atmosphere', address: 'Nungambakkam, Chennai', location: { lat: 13.0607, lng: 80.2436 }, cuisine: ['Asian', 'Chinese'], image: 'https://images.unsplash.com/photo-1580959375944-1b7eb0eb2fea?w=600&q=80', phone: '+91 44 4217 4444', rating: 4.3 },

  // SAMCO - 3 BRANCHES 🔥
  { name: 'Samco', description: 'Popular for traditional South Indian meals', address: 'Alwarpet, Chennai', location: { lat: 13.0300, lng: 80.2500 }, cuisine: ['South Indian', 'Vegetarian'], image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=600&q=80', phone: '+91 44 2499 5599', rating: 4.3 },
  { name: 'Samco', description: 'Popular for traditional South Indian meals', address: 'Nungambakkam, Chennai', location: { lat: 13.0600, lng: 80.2400 }, cuisine: ['South Indian', 'Vegetarian'], image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=600&q=80', rating: 4.3 },
  { name: 'Samco', description: 'Popular for traditional South Indian meals', address: 'T. Nagar, Chennai', location: { lat: 13.0435, lng: 80.2365 }, cuisine: ['South Indian', 'Vegetarian'], image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=600&q=80', rating: 4.3 },

  // FAMOUS BIRIYANI SPOTS 🔥🔥🔥
  { name: 'Paradise Biryani', description: 'Hyderabadi biryani specialist', address: 'Anna Nagar, Chennai', location: { lat: 13.0896, lng: 80.2108 }, cuisine: ['Biryani', 'Hyderabadi'], image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=600&q=80', rating: 4.4 },
  { name: 'Paradise Biryani', description: 'Hyderabadi biryani specialist', address: 'Velachery, Chennai', location: { lat: 12.9851, lng: 80.2236 }, cuisine: ['Biryani', 'Hyderabadi'], image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=600&q=80', rating: 4.4 },
  
  { name: 'Salem RR Biriyani', description: 'Famous for authentic Salem biryani', address: 'KK Nagar, Chennai', location: { lat: 13.0297, lng: 80.2036 }, cuisine: ['Biryani', 'Tamil'], image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=600&q=80', rating: 4.6 },
  { name: 'Salem RR Biriyani', description: 'Famous for authentic Salem biryani', address: 'T. Nagar, Chennai', location: { lat: 13.0461, lng: 80.2391 }, cuisine: ['Biryani', 'Tamil'], image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=600&q=80', rating: 4.6 },
  
  { name: 'Thalappakatti Biryani', description: 'Original Dindigul biryani', address: 'Anna Nagar, Chennai', location: { lat: 13.0898, lng: 80.2110 }, cuisine: ['Biryani', 'Tamil'], image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=600&q=80', rating: 4.7 },
  
  { name: 'Ambur Star Biryani', description: 'Ambur style biryani specialist', address: 'Royapettah, Chennai', location: { lat: 13.0560, lng: 80.2634 }, cuisine: ['Biryani', 'Tamil'], image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=600&q=80', rating: 4.5 },
  { name: 'Ambur Star Biryani', description: 'Ambur style biryani specialist', address: 'T. Nagar, Chennai', location: { lat: 13.0463, lng: 80.2393 }, cuisine: ['Biryani', 'Tamil'], image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=600&q=80', rating: 4.5 },

  // FAMOUS STREET FOOD & QUICK BITES 🔥
  { name: 'Murugan Idli Kadai', description: 'Famous for idlis and chutneys', address: 'Egmore, Chennai', location: { lat: 13.0738, lng: 80.2615 }, cuisine: ['South Indian', 'Street Food'], image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=600&q=80', rating: 4.6 },
  
  { name: 'Ratna Café', description: 'Famous filter coffee spot', address: 'Egmore, Chennai', location: { lat: 13.0740, lng: 80.2617 }, cuisine: ['South Indian', 'Café'], image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&q=80', rating: 4.6 },
  
  { name: 'Burma Kadai', description: 'Famous for Burma parotta', address: 'Triplicane, Chennai', location: { lat: 13.0605, lng: 80.2805 }, cuisine: ['Street Food', 'Indian'], image: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?w=600&q=80', rating: 4.4 },
  
  { name: 'Pothys Sweets', description: 'Traditional sweets and snacks', address: 'T. Nagar, Chennai', location: { lat: 13.0465, lng: 80.2395 }, cuisine: ['Sweets', 'Snacks'], image: 'https://images.unsplash.com/photo-1606471191009-63aa95e10417?w=600&q=80', rating: 4.5 },
  
  { name: 'Grand Sweets', description: 'Famous for traditional South Indian sweets', address: 'Adyar, Chennai', location: { lat: 13.0095, lng: 80.2590 }, cuisine: ['Sweets', 'Snacks'], image: 'https://images.unsplash.com/photo-1606471191009-63aa95e10417?w=600&q=80', rating: 4.6 },
  { name: 'Grand Sweets', description: 'Famous for traditional South Indian sweets', address: 'Vadapalani, Chennai', location: { lat: 13.0510, lng: 80.2126 }, cuisine: ['Sweets', 'Snacks'], image: 'https://images.unsplash.com/photo-1606471191009-63aa95e10417?w=600&q=80', rating: 4.6 },
  
  { name: 'Venkateshwara Sweets and Bakery', description: 'Popular sweets and bakery in Velachery', address: 'Gandhi Road, Dhandeeshwaram, Velachery, Chennai', location: { lat: 12.9900, lng: 80.2180 }, cuisine: ['Sweets', 'Bakery', 'Snacks'], image: 'https://images.unsplash.com/photo-1606471191009-63aa95e10417?w=600&q=80', rating: 4.5 },
  
  { name: 'Sri Krishna Sweets and Bakery', description: 'Famous sweets and bakery in Velachery', address: 'Cart Track Road, Velachery, Chennai', location: { lat: 12.9850, lng: 80.2190 }, cuisine: ['Sweets', 'Bakery', 'Snacks'], image: 'https://images.unsplash.com/photo-1606471191009-63aa95e10417?w=600&q=80', rating: 4.5 },

  // MORE POPULAR CHAINS 🔥
  { name: 'Mainland China', description: 'Premium Chinese cuisine', address: 'Anna Nagar, Chennai', location: { lat: 13.0900, lng: 80.2112 }, cuisine: ['Chinese', 'Asian'], image: 'https://images.unsplash.com/photo-1580959375944-1b7eb0eb2fea?w=600&q=80', rating: 4.4 },
  
  { name: 'Karaikudi Restaurant', description: 'Authentic Chettinad cuisine', address: 'Nungambakkam, Chennai', location: { lat: 13.0630, lng: 80.2455 }, cuisine: ['Chettinad', 'South Indian'], image: 'https://images.unsplash.com/photo-1567337710282-00832b415979?w=600&q=80', rating: 4.5 },
  
  { name: 'Namma Veedu Vasanta Bhavan', description: 'Pure vegetarian with traditional recipes', address: 'Porur, Chennai', location: { lat: 13.0386, lng: 80.1591 }, cuisine: ['South Indian', 'Vegetarian'], image: 'https://images.unsplash.com/photo-1596797038530-2c107229654b?w=600&q=80', rating: 4.3 },
  
  { name: 'Hotel Junior Kuppanna', description: 'Traditional Tamil Nadu cuisine', address: 'Velachery, Chennai', location: { lat: 12.9853, lng: 80.2238 }, cuisine: ['Tamil', 'Biryani'], image: 'https://images.unsplash.com/photo-1596797038530-2c107229654b?w=600&q=80', rating: 4.4 },
];
