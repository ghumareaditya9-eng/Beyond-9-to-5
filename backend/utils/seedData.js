const User = require('../models/User');
const Trek = require('../models/Trek');
const Testimonial = require('../models/Testimonial');
const Gallery = require('../models/Gallery');
const Booking = require('../models/Booking');

const seedDatabase = async () => {
  try {
    // Check if any non-Maharashtra treks exist, or if we need to enforce clean Maharashtra seed
    const nonMaharashtraCount = await Trek.countDocuments({ state: { $ne: 'Maharashtra' } });
    const totalTrekCount = await Trek.countDocuments();

    if (totalTrekCount > 0 && nonMaharashtraCount === 0) {
      console.log('[Seed] Maharashtra treks are already populated. Skipping re-seed.');
      return;
    }

    console.log('[Seed] Purging old non-Maharashtra data and seeding authentic BEYOND 9 TO 5 Maharashtra adventures...');

    // 1. Clean existing non-Maharashtra treks
    await Trek.deleteMany({});
    await Booking.deleteMany({});
    await Gallery.deleteMany({});
    await Testimonial.deleteMany({});

    // 2. Seed Admin & Test Users
    let adminUser = await User.findOne({ email: 'admin@beyond9to5.com' });
    if (!adminUser) {
      adminUser = await User.create({
        name: 'Aditya (Beyond 9 to 5 Admin)',
        email: 'admin@beyond9to5.com',
        password: 'AdminPassword123!',
        role: 'admin',
        phone: '+91 98765 43210',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80'
      });
    }

    let demoUser = await User.findOne({ email: 'rohan@example.com' });
    if (!demoUser) {
      demoUser = await User.create({
        name: 'Rohan Sharma',
        email: 'rohan@example.com',
        password: 'UserPassword123!',
        role: 'user',
        phone: '+91 98123 45678',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
        emergencyContact: {
          name: 'Sunita Sharma',
          phone: '+91 98123 45679',
          relation: 'Mother'
        }
      });
    }

    // 3. Authentic BEYOND 9 TO 5 Maharashtra Trekking & Adventure Plans
    const maharashtraTreks = [
      {
        title: 'Harishchandragad & Kokankada Cliff Trek',
        slug: 'harishchandragad-kokankada-cliff-trek',
        tagline: 'Stand on the edge of the concave Kokankada cliff and witness the iconic Sahyadri sunset.',
        destination: 'Ahmednagar Region, Maharashtra',
        state: 'Maharashtra',
        difficulty: 'Moderate',
        durationDays: 2,
        durationNights: 1,
        price: 2199,
        originalPrice: 2899,
        altitude: '4,670 ft / 1,424 m',
        trekDistance: '16 km',
        bestSeason: 'June to February',
        maxGroupSize: 25,
        ageLimit: '12 - 50 years',
        pickupDropLocation: 'Pune: FC Road (10:00 PM) | Mumbai: Dadar / Thane (9:30 PM)',
        images: [
          'https://images.unsplash.com/photo-1626014303757-6466336e890a?auto=format&fit=crop&w=1200&q=80',
          'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80',
          'https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&w=1200&q=80'
        ],
        overview: 'Harishchandragad is the crown jewel of Maharashtra fort treks. Famed for its prehistoric caves, the ancient Shiva linga standing inside waist-deep icy mountain water at Kedareshwar Cave, and the breathtaking semicircular concave cliff of Kokankada. Perfect for weekend corporate warriors seeking raw Sahyadri cliff sunsets and rustic village meals.',
        highlights: [
          'The jaw-dropping 1,800 ft vertical drop and concave overhang of Kokankada cliff',
          'Ancient Kedareshwar Cave with its massive Shiva Lingam submerged in glacial spring water',
          'Warm campsite bonfire under thousands of Sahyadri stars atop the plateau',
          'Authentic local Maharashtrian Pithla Bhakri and hot Thecha cooked by local villagers'
        ],
        itinerary: [
          {
            day: 1,
            title: 'Friday Night Departure from Pune & Mumbai',
            description: 'Board our private sanitized bus from designated pickup points in Pune (FC Road, Wakad) and Mumbai (Dadar, Thane, Kalyan). Overnight journey to base village Khireshwar/Pachnai with travel games and icebreakers.',
            distance: '160 km bus journey',
            altitude: '2,100 ft Base',
            stay: 'Non-AC Private Mini-Bus',
            meals: 'Snack box'
          },
          {
            day: 2,
            title: 'Ascend to Plateau, Caves & Sunset at Kokankada',
            description: 'Arrive at base village early morning. Refresh, enjoy hot Poha and chai. Begin ascent through the scenic Pachnai trail. Reach Harishchandreshwar temple complex by afternoon. Evening hike to Kokankada for a breathtaking sunset.',
            distance: '8 km trek (4-5 hrs)',
            altitude: '4,670 ft Top',
            stay: 'Dome Tents on Kokankada Plateau',
            meals: 'Breakfast, Village Lunch, Evening Tea, Traditional Dinner'
          },
          {
            day: 3,
            title: 'Taramati Peak Sunrise & Descent to Base',
            description: 'Early morning hike to Taramati Peak (highest point of the fort) for sunrise over the Sahyadri ranges. Descend to base village for a hearty local lunch and board the return bus to Pune and Mumbai, arriving by 8:00 PM Sunday.',
            distance: '8 km descent (3 hrs)',
            altitude: '4,670 ft -> 2,100 ft',
            stay: 'N/A',
            meals: 'Breakfast, Maharashtrian Lunch'
          }
        ],
        inclusions: [
          'Travel from Pune / Mumbai and back in private chartered bus',
          'Tent stay on twin/triple sharing on the plateau',
          'All meals (2 Breakfasts, 2 Lunches, 1 Dinner, Evening Tea)',
          'First aid medical kit and certified Beyond 9 to 5 trek leaders',
          'Forest department entry charges and local guide expertise'
        ],
        exclusions: [
          'Personal water bottles and personal snack purchases',
          'Any emergency evacuation or personal porter charges'
        ],
        thingsToCarry: [
          {
            category: 'Footwear & Clothes',
            items: ['Trekking shoes with solid grip', '2 sets of quick-dry trekking t-shirts and track pants', 'Light jacket / fleece for cool plateau breeze', 'Extra socks and rain poncho']
          },
          {
            category: 'Accessories & Essentials',
            items: ['Torch / Headlamp with extra batteries (mandatory)', '2 Liters refillable water bottle', 'Electrolytes / Glucon-D & energy bars', 'Personal medication kit']
          }
        ],
        importantInstructions: [
          'Strictly no alcohol or smoking allowed during the trek or at the campsite',
          'Follow the instructions of the Beyond 9 to 5 trek leaders on the cliff edge'
        ],
        cancellationPolicy: '100% refund up to 72 hours before the departure time. 50% refund within 24-72 hours. No refund within 24 hours.',
        batches: [
          { batchId: 'HCG-MH-DEC-01', startDate: new Date('2026-12-12'), endDate: new Date('2026-12-13'), totalSlots: 25, bookedSlots: 18, status: 'filling_fast' },
          { batchId: 'HCG-MH-DEC-02', startDate: new Date('2026-12-19'), endDate: new Date('2026-12-20'), totalSlots: 25, bookedSlots: 21, status: 'filling_fast' },
          { batchId: 'HCG-MH-DEC-03', startDate: new Date('2026-12-26'), endDate: new Date('2026-12-27'), totalSlots: 25, bookedSlots: 25, status: 'sold_out' },
          { batchId: 'HCG-MH-JAN-01', startDate: new Date('2027-01-09'), endDate: new Date('2027-01-10'), totalSlots: 25, bookedSlots: 9, status: 'available' }
        ],
        isFeatured: true,
        isPopular: true,
        rating: 4.95,
        totalReviews: 124
      },
      {
        title: 'Kalsubai Peak – Highest Peak of Maharashtra',
        slug: 'kalsubai-peak-highest-point-maharashtra',
        tagline: 'Conquer the Everest of Maharashtra at 5,400 ft on an exhilarating sunrise night trek.',
        destination: 'Igatpuri / Nashik Region, Maharashtra',
        state: 'Maharashtra',
        difficulty: 'Moderate',
        durationDays: 1,
        durationNights: 1,
        price: 1399,
        originalPrice: 1899,
        altitude: '5,400 ft / 1,646 m',
        trekDistance: '12 km',
        bestSeason: 'All Year Round (Night Treks in Winter / Summer)',
        maxGroupSize: 30,
        ageLimit: '10 - 55 years',
        pickupDropLocation: 'Mumbai: Dadar, Thane, Kalyan | Pune: FC Road, Nashik Phata',
        images: [
          'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80',
          'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80',
          'https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&w=1200&q=80'
        ],
        overview: 'Standing tall at 5,400 feet, Kalsubai is the undisputed highest peak in Maharashtra. Our weekend sunrise night trek allows working professionals to leave the city on Saturday night, trek under a blanket of stars with well-secured steel ladder sections, and stand atop the pinnacle of Maharashtra as the crimson sun rises over the Bhandardara reservoir.',
        highlights: [
          'Standing on the highest geographical point in Maharashtra (5,400 ft)',
          'Magical golden hour sunrise over Arthur Lake and surrounding Sahyadri peaks',
          'Exciting iron ladder sections bolted into vertical rock faces for safe climbing',
          'The tiny temple of Kalsubai Devi situated on the topmost summit ridge'
        ],
        itinerary: [
          {
            day: 1,
            title: 'Saturday Night Pickup & Midnight Basecamp Arrival',
            description: 'Board the Beyond 9 to 5 private bus from Mumbai and Pune. Reach Bari village by 2:30 AM. Welcome briefing, gear inspection, distribution of energy bars, and commencement of the night trek.',
            distance: '150 km drive',
            altitude: '2,400 ft Base (Bari Village)',
            stay: 'Night Trek under stars',
            meals: 'Snack pack'
          },
          {
            day: 2,
            title: 'Ladder Sections, Summit Sunrise & Sunday Afternoon Return',
            description: 'Navigate the four sturdy ladder sections. Reach the temple peak by 5:45 AM. Witness the awe-inspiring sunrise. Descend to Bari village for an unlimited authentic Maharashtrian breakfast and lunch. Return to Pune and Mumbai by 6:00 PM Sunday.',
            distance: '12 km round-trip hike (6 hrs)',
            altitude: '5,400 ft Summit -> Base',
            stay: 'N/A',
            meals: 'Morning Tea, Hot Breakfast, Traditional Village Lunch'
          }
        ],
        inclusions: [
          'Round-trip travel from Mumbai / Pune in comfortable private bus',
          'Morning hot breakfast and traditional Maharashtrian lunch at base village',
          'Certified Beyond 9 to 5 trek leaders & first-aid responders',
          'Forest permits and local village coordination'
        ],
        exclusions: ['Personal expenses and packaged water'],
        thingsToCarry: [
          { category: 'Trek Essentials', items: ['Sturdy shoes with good rubber traction', 'Torch / Headlamp with extra batteries', '2 liters of drinking water', 'Warm jacket for chilly summit wind'] }
        ],
        importantInstructions: ['Climb ladder sections one person at a time with three points of contact'],
        cancellationPolicy: 'Free date reschedule or 100% refund up to 48 hours prior to departure.',
        batches: [
          { batchId: 'KAL-MH-DEC-01', startDate: new Date('2026-12-13'), endDate: new Date('2026-12-14'), totalSlots: 30, bookedSlots: 24, status: 'filling_fast' },
          { batchId: 'KAL-MH-DEC-02', startDate: new Date('2026-12-20'), endDate: new Date('2026-12-21'), totalSlots: 30, bookedSlots: 28, status: 'filling_fast' },
          { batchId: 'KAL-MH-DEC-03', startDate: new Date('2026-12-27'), endDate: new Date('2026-12-28'), totalSlots: 30, bookedSlots: 30, status: 'sold_out' },
          { batchId: 'KAL-MH-JAN-01', startDate: new Date('2027-01-03'), endDate: new Date('2027-01-04'), totalSlots: 30, bookedSlots: 11, status: 'available' }
        ],
        isFeatured: true,
        isPopular: true,
        rating: 4.96,
        totalReviews: 148
      },
      {
        title: 'Devkund Secret Waterfall Trail Trek',
        slug: 'devkund-secret-waterfall-trail-trek',
        tagline: 'Deep jungle trail leading to the mystical turquoise plunge pool hidden inside Tamhini Ghat.',
        destination: 'Raigad Region, Maharashtra',
        state: 'Maharashtra',
        difficulty: 'Easy',
        durationDays: 1,
        durationNights: 0,
        price: 1299,
        originalPrice: 1699,
        altitude: '2,100 ft',
        trekDistance: '10 km',
        bestSeason: 'July to February',
        maxGroupSize: 25,
        ageLimit: '8 - 50 years',
        pickupDropLocation: 'Pune: Swargate, Chandani Chowk | Mumbai: Dadar, Vashi, Panvel',
        images: [
          'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1200&q=80',
          'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80',
          'https://images.unsplash.com/photo-1527004013197-933c4bb611b3?auto=format&fit=crop&w=1200&q=80'
        ],
        overview: 'Devkund is revered as the bathing pond of the Gods. Tucked away deep in the dense forests of the Tamhini wildlife sanctuary near Bhira dam, this flat, scenic trail meanders along crystal-clear forest streams, crosses open grasslands, and opens into a colossal amphitheater of vertical rock cliffs where a roaring 200 ft waterfall plunges into a turquoise natural lagoon.',
        highlights: [
          'The breathtaking natural turquoise lagoon nestled beneath sheer Sahyadri cliffs',
          'Gentle river crossings and dense forest walking inside Tamhini sanctuary',
          'Flattish trail suitable for beginners, working professionals, and photography lovers',
          'Delicious local Bhira village home-cooked lunch with hot Solkadhi and Bhakri'
        ],
        itinerary: [
          {
            day: 1,
            title: 'Early Sunday Morning Departure & Jungle Hike to Devkund',
            description: 'Departure at 5:00 AM from Pune and Mumbai in private AC bus. Arrive at Bhira village by 8:30 AM for hot breakfast. Trek through dense forest and stream crossings to reach Devkund Waterfall lagoon by 11:30 AM. Spend time soaking in the misty serenity, return to base for hot lunch, and back to the city by 8:00 PM.',
            distance: '10 km flat jungle hike',
            altitude: '2,100 ft',
            stay: 'N/A (Single day return)',
            meals: 'Breakfast, Tea, Authentic Village Lunch'
          }
        ],
        inclusions: [
          'Private bus travel from Pune / Mumbai and back',
          'Breakfast, Evening snacks, and Unlimited village buffet lunch',
          'Devkund wildlife entry permits and forest guide fee',
          'First aid support & Beyond 9 to 5 certified trek marshal'
        ],
        exclusions: ['Personal swimming gear, life jacket rental if requested by forest guards'],
        thingsToCarry: [
          { category: 'Day Pack Items', items: ['Extra set of clothes and towel', 'Comfortable walking shoes with grip', 'Rain poncho / umbrella (during monsoon)', 'Water bottle and waterproof phone pouch'] }
        ],
        importantInstructions: ['Swimming into deep warning zones is strictly prohibited by forest department'],
        cancellationPolicy: '100% refund up to 48 hours before trip date.',
        batches: [
          { batchId: 'DEV-MH-DEC-01', startDate: new Date('2026-12-14'), endDate: new Date('2026-12-14'), totalSlots: 25, bookedSlots: 20, status: 'filling_fast' },
          { batchId: 'DEV-MH-DEC-02', startDate: new Date('2026-12-21'), endDate: new Date('2026-12-21'), totalSlots: 25, bookedSlots: 14, status: 'available' },
          { batchId: 'DEV-MH-DEC-03', startDate: new Date('2026-12-28'), endDate: new Date('2026-12-28'), totalSlots: 25, bookedSlots: 25, status: 'sold_out' }
        ],
        isFeatured: true,
        isPopular: true,
        rating: 4.89,
        totalReviews: 92
      },
      {
        title: 'Rajmachi Fort & Kondane Caves Weekend Camp',
        slug: 'rajmachi-fort-kondane-caves-weekend-camp',
        tagline: 'Twin fortresses Shrivardhan and Manoranjan overlooking the mystical canyons of Karjat.',
        destination: 'Lonavala & Khandala Region, Maharashtra',
        state: 'Maharashtra',
        difficulty: 'Easy to Moderate',
        durationDays: 2,
        durationNights: 1,
        price: 1999,
        originalPrice: 2499,
        altitude: '2,710 ft / 826 m',
        trekDistance: '14 km',
        bestSeason: 'June to March',
        maxGroupSize: 22,
        ageLimit: '10 - 55 years',
        pickupDropLocation: 'Lonavala Railway Station / Karjat Station',
        images: [
          'https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&w=1200&q=80',
          'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80',
          'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80'
        ],
        overview: 'Rajmachi consists of two fortified peaks—Shrivardhan and Manoranjan—with a wide plateau in between. Nestled amid the lush Sahyadri hills connecting Karjat to Lonavala, this trek features the ancient 1st-century BC Buddhist Kondane rock-cut caves, sparkling forest streams, and high-energy campfire nights under the stars in Udhewadi village.',
        highlights: [
          'Panoramic vistas of Ulhas river valley and Duke’s Nose from Shrivardhan Balekilla',
          'Exploring ancient 2,000-year-old Buddhist rock architecture at Kondane Caves',
          'Tent camping at Udhewadi village with warm acoustic campfire night',
          'Scenic trail popular with young professionals escaping Mumbai and Pune'
        ],
        itinerary: [
          {
            day: 1,
            title: 'Saturday: Karjat to Kondane Caves & Ascent to Udhewadi',
            description: 'Meet the Beyond 9 to 5 crew at Karjat station. Short transfer to Kondivade village. Trek through lush greenery, explore ancient Kondane Caves, and ascend the forested trail to Udhewadi plateau. Tent allotment, village dinner, and acoustic jam session under the stars.',
            distance: '8 km trek (4 hrs)',
            altitude: '2,710 ft',
            stay: 'Alpine Tents in Udhewadi',
            meals: 'Breakfast, Packed Lunch, Hot Village Dinner'
          },
          {
            day: 2,
            title: 'Sunday: Shrivardhan Summit & Scenic Trail to Lonavala',
            description: 'Early morning climb to Shrivardhan Fort for sunrise. Explore historical water cisterns and fortifications. Descend toward Lonavala via the scenic Tungarli road. Board local trains or private bus back home by 5:00 PM.',
            distance: '6 km walk',
            altitude: '2,710 ft -> 2,000 ft',
            stay: 'N/A',
            meals: 'Breakfast, Tea'
          }
        ],
        inclusions: [
          'Tent accommodation on twin sharing at Udhewadi',
          'All meals (2 Breakfasts, 1 Lunch, 1 Dinner)',
          'Local transportation Karjat to base roadhead',
          'Certified Beyond 9 to 5 leaders and campfire logistics'
        ],
        exclusions: ['Train tickets to Karjat / Lonavala', 'Personal purchases'],
        thingsToCarry: [
          { category: 'Overnight Gear', items: ['Trek pants and 2 dry-fit shirts', 'Torch / Headlamp', 'Bed sheet / light sleeping blanket', 'Toiletries & power bank'] }
        ],
        importantInstructions: ['Respect villagers and maintain quiet hours after 10:30 PM'],
        cancellationPolicy: 'Free cancellation up to 48 hours prior.',
        batches: [
          { batchId: 'RAJ-MH-DEC-01', startDate: new Date('2026-12-19'), endDate: new Date('2026-12-20'), totalSlots: 22, bookedSlots: 15, status: 'available' },
          { batchId: 'RAJ-MH-DEC-02', startDate: new Date('2026-12-26'), endDate: new Date('2026-12-27'), totalSlots: 22, bookedSlots: 22, status: 'sold_out' },
          { batchId: 'RAJ-MH-JAN-01', startDate: new Date('2027-01-09'), endDate: new Date('2027-01-10'), totalSlots: 22, bookedSlots: 7, status: 'available' }
        ],
        isFeatured: false,
        isPopular: true,
        rating: 4.87,
        totalReviews: 76
      },
      {
        title: 'Torna Fort – The Monumental Prachandagad Trek',
        slug: 'torna-fort-prachandagad-monsoon-trek',
        tagline: 'Scale the highest fort in Pune district, where Chhatrapati Shivaji Maharaj captured his first fortress.',
        destination: 'Pune Region, Maharashtra',
        state: 'Maharashtra',
        difficulty: 'Moderate to Difficult',
        durationDays: 1,
        durationNights: 0,
        price: 1199,
        originalPrice: 1599,
        altitude: '4,603 ft / 1,403 m',
        trekDistance: '12 km',
        bestSeason: 'June to February',
        maxGroupSize: 25,
        ageLimit: '14 - 48 years',
        pickupDropLocation: 'Pune: Swargate, Katraj, Chandani Chowk (5:30 AM)',
        images: [
          'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80',
          'https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&w=1200&q=80'
        ],
        overview: 'Rightly called Prachandagad (the massive fort), Torna stands as the tallest hill fort in the entire Pune district. Ascending from Velhe village, the trail boasts steep rocky ridges, ancient stone bastions, and the breathtaking Zunjar Machi ridge. A dream weekend trek for Pune and Mumbai software engineers craving a steep physical workout and legendary Maratha history.',
        highlights: [
          'Steep ridge climbing with magnificent views of Panshet and Bhatghar reservoirs',
          'Walking upon the majestic Zunjar Machi and Budhla Machi fortifications',
          'Historic Torna temple and massive stone ramparts constructed in the 17th century',
          'Wholesome hot Pithla Bhakri and Thecha lunch in Velhe village'
        ],
        itinerary: [
          {
            day: 1,
            title: 'Single Day Expedition from Pune',
            description: 'Depart from Pune at 5:30 AM in private bus. Reach Velhe base village by 7:30 AM. Fuel up with breakfast and begin the steep climb. Summit by 11:30 AM. Explore Mengai Devi temple and Zunjar Machi. Descend to base village by 3:30 PM for celebration lunch. Arrive back in Pune by 7:30 PM.',
            distance: '12 km round-trip steep hike (6 hrs)',
            altitude: '4,603 ft Summit',
            stay: 'N/A',
            meals: 'Breakfast, Traditional Maharashtrian Lunch, Evening Tea'
          }
        ],
        inclusions: [
          'Pune to Velhe return private transport',
          'Breakfast, Maharashtrian unlimited lunch, evening tea',
          'Certified mountaineering trek leaders from Beyond 9 to 5',
          'First aid and emergency medical kit'
        ],
        exclusions: ['Personal bottled water and snacks'],
        thingsToCarry: [
          { category: 'Day Pack', items: ['Trek shoes with deep traction', '2.5 liters water', 'Cap and sunglasses', 'Small backpack'] }
        ],
        importantInstructions: ['Steep rocky slopes require slow, mindful footwork on descent'],
        cancellationPolicy: '100% refund up to 48 hours before the trek.',
        batches: [
          { batchId: 'TOR-MH-DEC-01', startDate: new Date('2026-12-14'), endDate: new Date('2026-12-14'), totalSlots: 25, bookedSlots: 17, status: 'filling_fast' },
          { batchId: 'TOR-MH-DEC-02', startDate: new Date('2026-12-21'), endDate: new Date('2026-12-21'), totalSlots: 25, bookedSlots: 10, status: 'available' },
          { batchId: 'TOR-MH-JAN-01', startDate: new Date('2027-01-04'), endDate: new Date('2027-01-04'), totalSlots: 25, bookedSlots: 6, status: 'available' }
        ],
        isFeatured: false,
        isPopular: true,
        rating: 4.91,
        totalReviews: 84
      },
      {
        title: 'Sandhan Valley – The Valley of Shadows',
        slug: 'sandhan-valley-canyon-trek-rappelling',
        tagline: 'Canyon descent through a 200 ft deep rock gorge with rappelling and hanging valley camping.',
        destination: 'Bhandardara / Nashik Region, Maharashtra',
        state: 'Maharashtra',
        difficulty: 'Moderate to Difficult',
        durationDays: 2,
        durationNights: 1,
        price: 2499,
        originalPrice: 3200,
        altitude: '3,200 ft',
        trekDistance: '12 km',
        bestSeason: 'November to May (Winter & Pre-Monsoon)',
        maxGroupSize: 20,
        ageLimit: '15 - 45 years',
        pickupDropLocation: 'Mumbai: Dadar, Kasara | Pune: FC Road, Wakad',
        images: [
          'https://images.unsplash.com/photo-1527004013197-933c4bb611b3?auto=format&fit=crop&w=1200&q=80',
          'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80',
          'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80'
        ],
        overview: 'Sandhan Valley is India’s premier water-carved rock canyon, located in the Sahyadri Western Ghats near Samrad village. Squeezed between towering 200-foot sheer basalt walls where the sunlight barely reaches the bottom, this technical expedition includes water wading, boulder hopping, technical rock rappelling with harness, and an unforgettable wilderness camp.',
        highlights: [
          'Descending through a 2-kilometer natural basalt gorge with 200 ft high vertical rock walls',
          'Exciting 45-foot and 20-foot guided technical rappelling sections',
          'Camping under millions of twinkling stars on the sandy floor of the gorge',
          'Campfire tales, bonfire songs, and hot rustic village food in the canyon'
        ],
        itinerary: [
          {
            day: 1,
            title: 'Saturday: Reach Samrad & Enter the Valley of Shadows',
            description: 'Early morning arrival at Samrad base village. Enjoy hot Poha and chai. Enter the dramatic canyon. Wade through chest-deep natural rock pools and descend through massive boulders. Complete the first rappelling section with our certified technical leads. Setup tents inside the valley by evening for a grand bonfire dinner.',
            distance: '6 km technical canyon descent',
            altitude: '3,200 ft -> 2,100 ft',
            stay: 'Canyon Wilderness Tents',
            meals: 'Breakfast, Packed Lunch, Hot Campfire Dinner'
          },
          {
            day: 2,
            title: 'Sunday: Dehne Village Trail & Return',
            description: 'Morning wake-up with hot tea in the heart of the canyon. Trek toward Dehne village. Enjoy a hearty celebration lunch, board local transport to Asangaon/Kasara, and return to Mumbai and Pune by 7:30 PM.',
            distance: '6 km walk',
            altitude: '2,100 ft',
            stay: 'N/A',
            meals: 'Breakfast, Village Lunch'
          }
        ],
        inclusions: [
          'Travel from Mumbai (Kasara) / Pune to base and return',
          'Technical safety equipment (harness, carabiners, ropes, helmets)',
          'Certified technical mountaineering leads',
          'Tent stay, sleeping bags, and all meals (2 Breakfasts, 2 Lunches, 1 Dinner)'
        ],
        exclusions: ['Personal porterage and personal gear'],
        thingsToCarry: [
          { category: 'Technical Canyon Gear', items: ['Trekking shoes with sturdy rubber soles', 'Full track pants to protect knees on rocks', 'Headlamp / Torch with spare batteries', 'Personal dry bag for electronics'] }
        ],
        importantInstructions: ['Helmets and technical harness are mandatory during rappelling sections'],
        cancellationPolicy: '100% refund up to 5 days before trek. 50% between 2-4 days.',
        batches: [
          { batchId: 'SAN-MH-DEC-01', startDate: new Date('2026-12-19'), endDate: new Date('2026-12-20'), totalSlots: 20, bookedSlots: 16, status: 'filling_fast' },
          { batchId: 'SAN-MH-DEC-02', startDate: new Date('2026-12-26'), endDate: new Date('2026-12-27'), totalSlots: 20, bookedSlots: 20, status: 'sold_out' },
          { batchId: 'SAN-MH-JAN-01', startDate: new Date('2027-01-09'), endDate: new Date('2027-01-10'), totalSlots: 20, bookedSlots: 8, status: 'available' }
        ],
        isFeatured: true,
        isPopular: true,
        rating: 4.97,
        totalReviews: 110
      }
    ];

    await Trek.insertMany(maharashtraTreks);
    console.log(`[Seed] Successfully seeded ${maharashtraTreks.length} authentic BEYOND 9 TO 5 Maharashtra treks!`);

    // 4. Testimonials from Corporate Professionals in Pune & Mumbai
    const testimonials = [
      {
        name: 'Tanvi Deshmukh',
        designation: 'Senior Frontend Engineer @ Hinjawadi Phase 1, Pune',
        trekName: 'Harishchandragad & Kokankada Cliff Trek',
        avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80',
        rating: 5,
        comment: 'After grueling 10-hour sprint cycles in Hinjawadi, Beyond 9 to 5’s Harishchandragad trek was pure magic. Watching the crimson sunset over the Kokankada cliff while having hot ginger chai erased an entire month of corporate stress. Impeccably organized by the trek leaders!',
        trekDate: 'November 2026',
        isFeatured: true
      },
      {
        name: 'Pratik Sawant',
        designation: 'Finance Associate @ BKC, Mumbai',
        trekName: 'Kalsubai Peak – Highest Peak of Maharashtra',
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80',
        rating: 5,
        comment: 'As someone living in Mumbai with zero mountain experience, the ladder sections on Kalsubai initially terrified me. But the Beyond 9 to 5 team maintained safety at every step. Standing at 5,400 ft watching the sunrise was the best weekend decision I ever made.',
        trekDate: 'October 2026',
        isFeatured: true
      },
      {
        name: 'Shreya Kulkarni',
        designation: 'Product Designer @ Magarpatta Cybercity, Pune',
        trekName: 'Devkund Secret Waterfall Trail',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
        rating: 5,
        comment: 'Joined as a solo female traveler from Pune. The crowd was friendly, vibrant, and respectful. The turquoise waters of Devkund hidden deep in the Tamhini Ghats are breathtaking. Beyond 9 to 5 is genuinely the best adventure club in Maharashtra.',
        trekDate: 'September 2026',
        isFeatured: true
      }
    ];

    await Testimonial.insertMany(testimonials);
    console.log(`[Seed] Seeded ${testimonials.length} Maharashtra corporate traveler reviews!`);

    // 5. Instagram Community Gallery referencing @beyond9to5__ in the Sahyadris
    const galleryItems = [
      {
        title: 'Sunset at Kokankada Concave Overhang',
        location: 'Harishchandragad, Ahmednagar',
        imageUrl: 'https://images.unsplash.com/photo-1626014303757-6466336e890a?auto=format&fit=crop&w=800&q=80',
        caption: '1,800 ft vertical drop into the Konkan plains. No deadlines can reach us here. #Beyond9to5 #SahyadriTreks #Maharashtra',
        instagramPostUrl: 'https://www.instagram.com/beyond9to5__/',
        category: 'Summit Moments',
        likes: 489,
        isFeatured: true
      },
      {
        title: 'Dawn Above the Clouds at Kalsubai (5,400 ft)',
        location: 'Igatpuri / Nashik Region',
        imageUrl: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80',
        caption: 'Standing on the highest peak of Maharashtra! Cold morning winds and golden Sahyadri skies. #Beyond9to5Community',
        instagramPostUrl: 'https://www.instagram.com/beyond9to5__/',
        category: 'Summit Moments',
        likes: 624,
        isFeatured: true
      },
      {
        title: 'Devkund Secret Natural Lagoon',
        location: 'Tamhini Ghat, Raigad',
        imageUrl: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=800&q=80',
        caption: 'Trekking through stream crossings to reach the turquoise plunge pool. Who said you need to fly out of Maharashtra for paradise? 🌊',
        instagramPostUrl: 'https://www.instagram.com/beyond9to5__/',
        category: 'Himalayas', // Will map to Sahyadri Waterfalls
        likes: 541,
        isFeatured: true
      },
      {
        title: 'Stargazing Camp at Rajmachi Plateau',
        location: 'Lonavala & Khandala Region',
        imageUrl: 'https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&w=800&q=80',
        caption: 'Bonfire jams, warm Pithla Bhakri, and millions of stars over Udhewadi village. The ultimate Friday-to-Sunday reset.',
        instagramPostUrl: 'https://www.instagram.com/beyond9to5__/',
        category: 'Campsite Life',
        likes: 382,
        isFeatured: true
      },
      {
        title: 'Descending the 200 ft Basalt Gorge at Sandhan',
        location: 'Bhandardara, Maharashtra',
        imageUrl: 'https://images.unsplash.com/photo-1527004013197-933c4bb611b3?auto=format&fit=crop&w=800&q=80',
        caption: 'Inside the Valley of Shadows! Technical rappelling and natural rock canyons with our weekend squad.',
        instagramPostUrl: 'https://www.instagram.com/beyond9to5__/',
        category: 'Weekend Treks',
        likes: 712,
        isFeatured: true
      },
      {
        title: 'Torna Fort Ramparts & Zunjar Machi',
        location: 'Pune Region, Maharashtra',
        imageUrl: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80',
        caption: 'Scaling the massive Prachandagad fort with the Beyond 9 to 5 family. Walking through centuries of Maratha valour.',
        instagramPostUrl: 'https://www.instagram.com/beyond9to5__/',
        category: 'Community',
        likes: 430,
        isFeatured: true
      }
    ];

    await Gallery.insertMany(galleryItems);
    console.log(`[Seed] Seeded ${galleryItems.length} Sahyadri community photos!`);

    // 6. Seed sample confirmed booking for Demo User
    const harish = await Trek.findOne({ slug: 'harishchandragad-kokankada-cliff-trek' });
    if (harish && demoUser) {
      const demoBatch = harish.batches[0];
      const newBooking = await Booking.create({
        bookingId: 'B9TO5-MH-7712-401',
        user: demoUser._id,
        trek: harish._id,
        trekTitle: harish.title,
        batchId: demoBatch.batchId,
        startDate: demoBatch.startDate,
        endDate: demoBatch.endDate,
        contactName: demoUser.name,
        contactEmail: demoUser.email,
        contactPhone: demoUser.phone,
        emergencyPhone: '+91 98123 45679',
        participants: [
          { name: 'Rohan Sharma', age: 28, gender: 'Male', phone: '+91 98123 45678' },
          { name: 'Siddhesh Patil', age: 27, gender: 'Male', phone: '+91 98123 45670' }
        ],
        participantCount: 2,
        basePricePerPerson: harish.price,
        subtotal: harish.price * 2,
        gstAmount: Math.round(harish.price * 2 * 0.05),
        totalAmount: harish.price * 2 + Math.round(harish.price * 2 * 0.05),
        paymentStatus: 'completed',
        bookingStatus: 'confirmed',
        razorpayOrderId: 'order_seed_mh_demo_101',
        razorpayPaymentId: 'pay_mh_verified_552',
        specialNotes: 'Pune pickup at FC Road required.'
      });
      console.log(`[Seed] Seeded sample confirmed Maharashtra booking: ${newBooking.bookingId}`);
    }

    console.log('[Seed] Maharashtra database seed completed successfully!');
  } catch (seedErr) {
    console.error('[Seed] Error during Maharashtra database seeding:', seedErr);
  }
};

module.exports = seedDatabase;
