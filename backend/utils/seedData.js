const User = require('../models/User');
const Trek = require('../models/Trek');
const Testimonial = require('../models/Testimonial');
const Gallery = require('../models/Gallery');
const Booking = require('../models/Booking');

const seedDatabase = async () => {
  try {
    const trekCount = await Trek.countDocuments();
    if (trekCount > 0) {
      console.log('[Seed] Database already contains treks. Skipping initial seed.');
      return;
    }

    console.log('[Seed] Seeding database with authentic BEYOND 9 TO 5 adventure data...');

    // 1. Seed Admin & Test Users
    await User.deleteMany({});
    const adminUser = await User.create({
      name: 'Aditya (Beyond 9 to 5 Admin)',
      email: 'admin@beyond9to5.com',
      password: 'AdminPassword123!',
      role: 'admin',
      phone: '+91 98765 43210',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80'
    });

    const demoUser = await User.create({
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

    console.log('[Seed] Created default users: admin@beyond9to5.com & rohan@example.com');

    // 2. Authentic Himalayan & Weekend Treks
    const treks = [
      {
        title: 'Kedarkantha Winter Snow Trek',
        slug: 'kedarkantha-winter-snow-trek',
        tagline: 'Witness 360-degree Himalayan vistas from 12,500 ft amid knee-deep snow.',
        destination: 'Sankri, Uttarakhand',
        state: 'Uttarakhand',
        difficulty: 'Easy to Moderate',
        durationDays: 5,
        durationNights: 4,
        price: 8499,
        originalPrice: 11999,
        altitude: '12,500 ft / 3,810 m',
        trekDistance: '20 km',
        bestSeason: 'December to April',
        maxGroupSize: 18,
        ageLimit: '10 - 55 years',
        pickupDropLocation: 'Dehradun Railway Station (6:30 AM)',
        images: [
          'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80',
          'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80',
          'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1200&q=80',
          'https://images.unsplash.com/photo-1486870591958-9b9d0d1dda99?auto=format&fit=crop&w=1200&q=80'
        ],
        overview: 'Kedarkantha is celebrated as India’s finest winter summit trek. Starting from the quaint pine-scented village of Sankri, this trail leads through enchanting dense oak and pine forests, frozen alpine lakes (Juda Ka Talab), and leads to a dramatic triangular summit offering panorama of Swargarohini, Bandarpoonch, and Black Peak.',
        highlights: [
          'Knee-deep snow trails and frozen Juda Ka Talab lake campsite',
          'Magnificent 360-degree panorama of Himalayan snow peaks',
          'Thrilling summit push under starry skies for an unforgettable sunrise',
          'Warm bonfire evenings and piping hot pahadi meals in sub-zero camps'
        ],
        itinerary: [
          {
            day: 1,
            title: 'Drive from Dehradun to Sankri Basecamp',
            description: 'Scenic 210 km drive along the Yamuna and Tons rivers passing Mussoorie, Nainbagh, and Mori. Arrive at Sankri village by evening. Trek briefing, gear check, and overnight in homestay/guest house.',
            distance: '210 km drive (8-9 hrs)',
            altitude: '6,400 ft',
            stay: 'Alpine Guest House / Homestay',
            meals: 'Evening Snacks, Dinner'
          },
          {
            day: 2,
            title: 'Sankri to Juda Ka Talab (Frozen Alpine Lake)',
            description: 'Commence trek through dense maple, pine, and oak forests. Walk along gently gurgling streams and pristine snowy clearings to reach the enchanted Juda Ka Talab campsite.',
            distance: '4 km trek (4-5 hrs)',
            altitude: '9,100 ft',
            stay: 'All-weather 4-season Tents',
            meals: 'Breakfast, Hot Lunch, Evening Tea, Dinner'
          },
          {
            day: 3,
            title: 'Juda Ka Talab to Kedarkantha Base Camp',
            description: 'Ascend further above tree-line into open alpine meadows blanketed with glistening white snow. Enjoy breathtaking views of Bandarpoonch and Ranglana ranges.',
            distance: '3.5 km trek (3 hrs)',
            altitude: '10,600 ft',
            stay: 'Alpine Tents',
            meals: 'Breakfast, Hot Lunch, Evening Tea, Dinner'
          },
          {
            day: 4,
            title: 'Summit Push (12,500 ft) & Descent to Hargaon Campsite',
            description: 'Early 3:30 AM alpine start for the summit ridge. Watch the golden Himalayan sunrise bathe hundreds of peaks. Celebrate at the Shiva Trishul summit before descending safely.',
            distance: '6 km trek (7-8 hrs)',
            altitude: '12,500 ft Summit -> 8,900 ft Camp',
            stay: 'Alpine Tents',
            meals: 'Early Morning Snack, Summit Pack, Hot Lunch, Dinner'
          },
          {
            day: 5,
            title: 'Hargaon to Sankri and Drive Back to Dehradun',
            description: 'Gentle morning descent through pine forests back to Sankri. Board transportation for return drive to Dehradun railway station, reaching by 7:30 PM with memories for a lifetime.',
            distance: '6 km trek + 210 km drive',
            altitude: '6,400 ft -> 2,100 ft',
            stay: 'N/A (Tour concludes)',
            meals: 'Breakfast'
          }
        ],
        inclusions: [
          'Dehradun to Sankri and return transport in tempo traveler / Bolero',
          'Certified Mountaineering Trek Leader (NIM/HMI certified) & local guides',
          '4-Season dome tents, sleeping bags (-10°C rated), and fleece liners',
          'Microspikes / crampons and gaiters for snow walking',
          'All nutritious vegetarian meals from Day 1 dinner to Day 5 breakfast',
          'Forest department entry permits, camping fees, and environment cess',
          'First-aid medical kit, pulse oximeter, and emergency oxygen cylinder'
        ],
        exclusions: [
          'Personal trekking gear (backpack, shoes, thermals, jackets)',
          'Personal porter/mule charges for offloading backpack (optional)',
          'Travel insurance or medical evacuation costs',
          'Any meals during road journeys on Day 1 and Day 5'
        ],
        thingsToCarry: [
          {
            category: 'Clothing & Layers',
            items: ['Waterproof trekking shoes with deep lugs', 'Down jacket (-5°C rated)', '2 quick-dry trek pants', '3 thermal inner sets', 'Woolen cap and balaclava', 'Waterproof fleece gloves']
          },
          {
            category: 'Gear & Accessories',
            items: ['50-60L rucksack with rain cover', 'Headlamp / torch with extra batteries', '2 water bottles (1L insulated thermos)', 'UV protection sunglasses (Category 3/4)', 'Trekking pole with snow basket']
          },
          {
            category: 'Toiletries & Medical',
            items: ['SPF 50+ Sunscreen & Lip balm', 'Quick dry towel and wet wipes', 'Personal medication and Diamox (altitude)', 'Hand sanitizer and basic toiletries']
          }
        ],
        importantInstructions: [
          'Smoking and alcohol consumption strictly prohibited on the trail',
          'Maintain Leave No Trace (LNT) principles — bring all non-biodegradable waste back',
          'Strictly follow the instructions of the Trek Leader during the summit push'
        ],
        cancellationPolicy: '100% refund or free date rescheduling up to 15 days before trek. 50% refund between 7-14 days. Non-refundable within 7 days of departure.',
        batches: [
          { batchId: 'KK-2026-DEC-01', startDate: new Date('2026-12-18'), endDate: new Date('2026-12-22'), totalSlots: 18, bookedSlots: 12, status: 'filling_fast' },
          { batchId: 'KK-2026-DEC-02', startDate: new Date('2026-12-24'), endDate: new Date('2026-12-28'), totalSlots: 20, bookedSlots: 19, status: 'filling_fast' },
          { batchId: 'KK-2026-DEC-03', startDate: new Date('2026-12-30'), endDate: new Date('2027-01-03'), totalSlots: 20, bookedSlots: 20, status: 'sold_out' },
          { batchId: 'KK-2027-JAN-01', startDate: new Date('2027-01-08'), endDate: new Date('2027-01-12'), totalSlots: 18, bookedSlots: 6, status: 'available' },
          { batchId: 'KK-2027-JAN-02', startDate: new Date('2027-01-15'), endDate: new Date('2027-01-19'), totalSlots: 18, bookedSlots: 4, status: 'available' }
        ],
        isFeatured: true,
        isPopular: true,
        rating: 4.95,
        totalReviews: 86
      },
      {
        title: 'Hampta Pass & Chandratal Lake Expedition',
        slug: 'hampta-pass-chandratal-lake',
        tagline: 'The dramatic crossover trek from lush green Kullu valleys into the barren deserts of Spiti.',
        destination: 'Manali, Himachal Pradesh',
        state: 'Himachal Pradesh',
        difficulty: 'Moderate',
        durationDays: 5,
        durationNights: 4,
        price: 9999,
        originalPrice: 13500,
        altitude: '14,065 ft / 4,287 m',
        trekDistance: '28 km',
        bestSeason: 'June to September',
        maxGroupSize: 16,
        ageLimit: '12 - 50 years',
        pickupDropLocation: 'Manali Mall Road / Government Bus Stand (8:00 AM)',
        images: [
          'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80',
          'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80',
          'https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&w=1200&q=80',
          'https://images.unsplash.com/photo-1527004013197-933c4bb611b3?auto=format&fit=crop&w=1200&q=80'
        ],
        overview: 'Hampta Pass is renowned as the ultimate crossover trek in the Himalayas. In just 5 days, the landscape transforms shockingly from the emerald pine forests, gushing rivers, and wildflowers of Kullu into the stark, lunar amphitheater of Lahaul and Spiti valley, culminating at the mystical crescent-shaped Chandratal Lake.',
        highlights: [
          'Dramatic shift in geography from lush green meadows to arid Spiti mountain desert',
          'Thrilling river crossings linked by human chains under expert guidance',
          'High altitude pass crossing at 14,065 ft with close-up views of Mount Indrasan',
          'Camping near the turquoise sacred waters of Chandratal (Moon Lake)'
        ],
        itinerary: [
          {
            day: 1,
            title: 'Drive from Manali to Jobra & Trek to Chika',
            description: 'Short drive through 42 hairpin bends to Jobra dam. Trek through scented pine forests and cross wooden bridges across the Rani River to the lush green boulder campsite of Chika.',
            distance: '2 hrs drive + 3 km trek (2-3 hrs)',
            altitude: '10,100 ft',
            stay: 'Riverside Tents',
            meals: 'Hot Lunch, Evening Tea, Dinner'
          },
          {
            day: 2,
            title: 'Chika to Balu Ka Ghera',
            description: 'Trek along the river bed with dramatic waterfalls tumbling down rock faces. Experience an exciting icy stream crossing before setting camp on the soft sandy flats of Balu Ka Ghera.',
            distance: '8 km trek (5-6 hrs)',
            altitude: '11,900 ft',
            stay: 'Alpine Tents',
            meals: 'Breakfast, Packed Lunch, Evening Tea, Dinner'
          },
          {
            day: 3,
            title: 'Balu Ka Ghera to Hampta Pass (14,065 ft) and Descent to Shea Goru',
            description: 'The big pass-crossing day. Moderate ascent over scree and snow patches to reach Hampta Pass. Marvel at Mount Indrasan and Deotibba before descending to Shea Goru.',
            distance: '9 km trek (7-8 hrs)',
            altitude: '14,065 ft Pass -> 12,900 ft Camp',
            stay: 'Alpine Tents in Shea Goru',
            meals: 'Breakfast, Packed Lunch, Hot Dinner'
          },
          {
            day: 4,
            title: 'Shea Goru to Chatru & Excursion to Chandratal Lake',
            description: 'Morning icy river crossing at Shea Goru, followed by descent to Chatru in Spiti. Board 4x4 vehicles for an excursion to the world-famous Chandratal Lake.',
            distance: '5 km trek + 70 km drive to Chandratal',
            altitude: '14,100 ft (Chandratal)',
            stay: 'Chatru Campsite',
            meals: 'Breakfast, Lunch, Dinner'
          },
          {
            day: 5,
            title: 'Drive from Chatru to Manali via Atal Tunnel',
            description: 'Scenic drive through the Spiti canyon, ascending Gramphu and crossing the iconic Atal Tunnel back into Manali by 3:00 PM.',
            distance: '80 km drive (4-5 hrs)',
            altitude: '6,700 ft (Manali)',
            stay: 'N/A',
            meals: 'Breakfast'
          }
        ],
        inclusions: [
          'Transport from Manali to Jobra and Chatru/Chandratal back to Manali',
          'Certified Mountaineering Guide and wilderness safety support',
          'High altitude tents, insulated sleeping mats, and sub-zero sleeping bags',
          'All meals on the trail (nutritious vegetarian fare)',
          'Forest permits, Chandratal green cess, and camping charges'
        ],
        exclusions: ['Personal porter/mule expenses', 'Personal clothing & trekking boots', 'Emergency vehicle hire in case of evacuation'],
        thingsToCarry: [
          { category: 'Footwear', items: ['Sturdy waterproof trekking boots', '3 pairs of merino wool trek socks', 'Camp sandals/floaters'] },
          { category: 'Warm Wear', items: ['Thermal top and bottom', 'Fleece jacket', 'Windproof/waterproof hard-shell jacket'] },
          { category: 'Accessories', items: ['UV 400 sunglasses', 'Headlamp with extra batteries', 'Personal medical pouch'] }
        ],
        importantInstructions: ['River crossing requires following the guide in linked formation', 'High altitude acclimatization breaks are mandatory'],
        cancellationPolicy: 'Free cancellation up to 15 days prior. 50% refund 7-14 days prior. Non refundable within 7 days.',
        batches: [
          { batchId: 'HP-2027-JUN-01', startDate: new Date('2027-06-12'), endDate: new Date('2027-06-16'), totalSlots: 16, bookedSlots: 9, status: 'available' },
          { batchId: 'HP-2027-JUN-02', startDate: new Date('2027-06-19'), endDate: new Date('2027-06-23'), totalSlots: 16, bookedSlots: 14, status: 'filling_fast' },
          { batchId: 'HP-2027-JUL-01', startDate: new Date('2027-07-03'), endDate: new Date('2027-07-07'), totalSlots: 16, bookedSlots: 5, status: 'available' },
          { batchId: 'HP-2027-JUL-02', startDate: new Date('2027-07-17'), endDate: new Date('2027-07-21'), totalSlots: 16, bookedSlots: 2, status: 'available' }
        ],
        isFeatured: true,
        isPopular: true,
        rating: 4.92,
        totalReviews: 64
      },
      {
        title: 'Kasol, Kheerganga & Tosh Weekend Escape',
        slug: 'kasol-kheerganga-tosh-weekend-escape',
        tagline: 'Natural hot sulfur springs, cafe hopping in mini-Israel, and starry night camping in Parvati Valley.',
        destination: 'Parvati Valley, Himachal Pradesh',
        state: 'Himachal Pradesh',
        difficulty: 'Easy',
        durationDays: 3,
        durationNights: 2,
        price: 5499,
        originalPrice: 7999,
        altitude: '9,700 ft / 2,960 m',
        trekDistance: '14 km',
        bestSeason: 'All Year Round',
        maxGroupSize: 22,
        ageLimit: '16 - 45 years',
        pickupDropLocation: 'Kasol Market / Bhuntar Airport (9:00 AM)',
        images: [
          'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1200&q=80',
          'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80',
          'https://images.unsplash.com/photo-1486870591958-9b9d0d1dda99?auto=format&fit=crop&w=1200&q=80'
        ],
        overview: 'Specifically designed for working professionals needing an authentic weekend reset away from the corporate desk. Immerse in the vibrant cafe culture of Kasol, hike through pine forests and gushing waterfalls of Barshaini and Nakthan, and soak your tired muscles in the natural hot sulfur springs atop the mystical Kheerganga meadow.',
        highlights: [
          'Relax in the natural therapeutic hot springs of Parvati Kund at Kheerganga',
          'Acoustic music jam and bonfire under millions of glittering stars',
          'Cafe hopping in Kasol & traditional wooden village walk in Tosh',
          'Ideal Friday-night to Monday-morning corporate weekend reset'
        ],
        itinerary: [
          {
            day: 1,
            title: 'Arrive in Kasol, Chalal Nature Walk & Cafe Trail',
            description: 'Check into riverside luxury camp in Kasol. Stroll across the suspension bridge over Parvati River to Chalal village. Evening cafe exploration and group icebreaking session.',
            distance: '3 km nature walk',
            altitude: '5,180 ft',
            stay: 'Riverside Swiss Tents in Kasol',
            meals: 'Evening Snacks, Dinner'
          },
          {
            day: 2,
            title: 'Drive to Barshaini & Trek to Kheerganga Summit',
            description: 'Scenic 1-hour drive to Barshaini. Trek past Rudra Nag waterfall and apple orchards to the Kheerganga summit. Take a dip in the natural hot spring pool overlooking snow peaks.',
            distance: '12 km trek (5-6 hrs)',
            altitude: '9,700 ft',
            stay: 'Dome Tents at Kheerganga Top',
            meals: 'Breakfast, Packed Lunch, Hot Dinner'
          },
          {
            day: 3,
            title: 'Descend to Barshaini, Tosh Village & Departure',
            description: 'Catch the golden morning sunrise over Parvati Valley. Descend to Barshaini, take a short cab to Tosh village for wood-fired pizzas, and depart back toward Delhi/Chandigarh.',
            distance: '12 km descent (3-4 hrs)',
            altitude: '9,700 ft -> 5,180 ft',
            stay: 'N/A',
            meals: 'Breakfast'
          }
        ],
        inclusions: [
          '2 Nights accommodation (1 night Kasol swiss tents, 1 night Kheerganga tents)',
          'All vegetarian meals from Day 1 dinner to Day 3 breakfast',
          'Experienced Beyond 9 to 5 trek leaders & local Parvati guide',
          'Bonfire night with acoustic music jam',
          'Entry fees and local trekking permits'
        ],
        exclusions: ['Meals during travel to/from Kasol', 'Personal expenses & cafe bills', 'Mule/porter charges'],
        thingsToCarry: [
          { category: 'Essentials', items: ['Comfortable trekking shoes', 'Quick-dry towel & swimwear for hot spring', 'Warm jacket and beanie', 'Power bank & water bottle'] }
        ],
        importantInstructions: ['Respect local village traditions in Nakthan and Tosh', 'Keep Parvati Valley clean — zero plastic littering'],
        cancellationPolicy: 'Free cancellation up to 7 days before departure. 50% refund between 3-6 days.',
        batches: [
          { batchId: 'KG-2026-DEC-01', startDate: new Date('2026-12-11'), endDate: new Date('2026-12-13'), totalSlots: 22, bookedSlots: 18, status: 'filling_fast' },
          { batchId: 'KG-2026-DEC-02', startDate: new Date('2026-12-18'), endDate: new Date('2026-12-20'), totalSlots: 22, bookedSlots: 10, status: 'available' },
          { batchId: 'KG-2026-DEC-03', startDate: new Date('2026-12-25'), endDate: new Date('2026-12-27'), totalSlots: 25, bookedSlots: 25, status: 'sold_out' },
          { batchId: 'KG-2027-JAN-01', startDate: new Date('2027-01-08'), endDate: new Date('2027-01-10'), totalSlots: 22, bookedSlots: 8, status: 'available' }
        ],
        isFeatured: true,
        isPopular: true,
        rating: 4.88,
        totalReviews: 112
      },
      {
        title: 'Har Ki Dun – The Valley of Gods',
        slug: 'har-ki-dun-valley-of-gods',
        tagline: 'Cradle-shaped amphitheater valley steeped in Mahabharata folklore and ancient wooden architecture.',
        destination: 'Govind Pashu Vihar National Park, Uttarakhand',
        state: 'Uttarakhand',
        difficulty: 'Moderate',
        durationDays: 7,
        durationNights: 6,
        price: 11499,
        originalPrice: 15000,
        altitude: '11,700 ft / 3,566 m',
        trekDistance: '47 km',
        bestSeason: 'April to June & Sept to Dec',
        maxGroupSize: 16,
        ageLimit: '12 - 58 years',
        pickupDropLocation: 'Dehradun Railway Station (6:30 AM)',
        images: [
          'https://images.unsplash.com/photo-1486870591958-9b9d0d1dda99?auto=format&fit=crop&w=1200&q=80',
          'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80',
          'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80'
        ],
        overview: 'Har Ki Dun is one of the most culturally rich and visually astounding valley treks in the Garhwal Himalayas. Walking through centuries-old wooden villages like Osla and Gangad where polyandry was once practiced and ancient Duryodhana temples stand, the trail unfolds into an immense glacier-carved valley framed by the towering Swargarohini massif.',
        highlights: [
          'Stunning views of Swargarohini I, II, III peaks where Pandavas ascended to heaven',
          'Ancient Himalayan wooden villages with unique architecture and culture',
          'Rich flora and fauna of Govind Pashu Vihar National Park',
          'Deep wilderness experience far from mobile connectivity and work emails'
        ],
        itinerary: [
          { day: 1, title: 'Dehradun to Sankri basecamp', description: '210 km drive along Yamuna and Tons rivers. Overnight in Sankri.', distance: '210 km drive', altitude: '6,400 ft', stay: 'Homestay', meals: 'Dinner' },
          { day: 2, title: 'Sankri to Taluka & trek to Pauni Ghaat', description: 'Drive to Taluka roadhead and begin walking along Supin river.', distance: '12 km drive + 10 km trek', altitude: '8,200 ft', stay: 'Tents', meals: 'All meals' },
          { day: 3, title: 'Pauni Ghaat to Kalkattiyadhar via Osla', description: 'Trek past the ancient 500-year-old village of Osla to the high ridge camp of Kalkattiyadhar.', distance: '9 km trek', altitude: '9,800 ft', stay: 'Tents', meals: 'All meals' },
          { day: 4, title: 'Kalkattiyadhar to Har Ki Dun Valley & Maninda Tal exploration', description: 'Reach the majestic cradle valley of Har Ki Dun. Marvel at Jaundhar Glacier and Swargarohini.', distance: '8 km trek', altitude: '11,700 ft', stay: 'Tents in Har Ki Dun', meals: 'All meals' },
          { day: 5, title: 'Har Ki Dun to Pauni Ghaat', description: 'Descent trail retracing the Supin river gorge.', distance: '14 km trek', altitude: '8,200 ft', stay: 'Tents', meals: 'All meals' },
          { day: 6, title: 'Pauni Ghaat to Taluka and Sankri', description: 'Trek back to Taluka and drive back to Sankri. Celebration dinner.', distance: '10 km trek + drive', altitude: '6,400 ft', stay: 'Guest House', meals: 'All meals' },
          { day: 7, title: 'Sankri to Dehradun', description: 'Return drive to Dehradun railway station, reaching by 6:00 PM.', distance: '210 km drive', altitude: '2,100 ft', stay: 'N/A', meals: 'Breakfast' }
        ],
        inclusions: ['Transport Dehradun-Sankri-Taluka return', 'All meals, certified trek guides, camping equipment, permits and national park fees'],
        exclusions: ['Personal porter fees, personal gear, items not mentioned'],
        thingsToCarry: [{ category: 'Gear', items: ['Trekking boots', 'Rucksack 60L', 'Down jacket', 'Trek poles'] }],
        importantInstructions: ['Digital detox zone — no cell reception past Sankri'],
        cancellationPolicy: 'Free cancellation up to 15 days prior.',
        batches: [
          { batchId: 'HKD-2027-APR-01', startDate: new Date('2027-04-18'), endDate: new Date('2027-04-24'), totalSlots: 16, bookedSlots: 4, status: 'available' },
          { batchId: 'HKD-2027-MAY-01', startDate: new Date('2027-05-02'), endDate: new Date('2027-05-08'), totalSlots: 16, bookedSlots: 7, status: 'available' }
        ],
        isFeatured: false,
        isPopular: true,
        rating: 4.96,
        totalReviews: 42
      },
      {
        title: 'Brahmatal Winter Summit & Alpine Lakes',
        slug: 'brahmatal-winter-summit-trek',
        tagline: 'The best winter summit overlooking the grand walls of Mount Trishul and Nanda Ghunti.',
        destination: 'Lohajung, Chamoli, Uttarakhand',
        state: 'Uttarakhand',
        difficulty: 'Moderate',
        durationDays: 6,
        durationNights: 5,
        price: 9200,
        originalPrice: 12500,
        altitude: '12,250 ft / 3,734 m',
        trekDistance: '24 km',
        bestSeason: 'December to March',
        maxGroupSize: 18,
        ageLimit: '10 - 55 years',
        pickupDropLocation: 'Rishikesh / Kathgodam (6:00 AM)',
        images: [
          'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80',
          'https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&w=1200&q=80',
          'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1200&q=80'
        ],
        overview: 'While most Himalayan treks remain inaccessible in peak winter, Brahmatal opens up like a winter fairytale. Walk upon frozen lakes where Lord Brahma was believed to have meditated, and ascend a razor-sharp summit ridge that brings you face-to-face with the immense 7,000+ meter walls of Mount Trishul and Nanda Ghunti.',
        highlights: [
          'Unrivalled front-row view of Mount Trishul (7,120 m) and Nanda Ghunti (6,309 m)',
          'Frozen high altitude lakes — Bekaltal and Brahmatal',
          'Snow-clad oak and rhododendron forests resembling Narnia',
          'Panoramic views of the famous Roopkund trail from the top'
        ],
        itinerary: [
          { day: 1, title: 'Drive from Rishikesh to Lohajung', description: '225 km scenic drive along the Alaknanda and Pindar rivers. Briefing at Lohajung basecamp.', distance: '225 km drive', altitude: '7,600 ft', stay: 'Homestay', meals: 'Dinner' },
          { day: 2, title: 'Lohajung to Bekaltal', description: 'Ascend through oak forests to the frozen Bekaltal lake surrounded by towering trees.', distance: '6 km trek', altitude: '9,885 ft', stay: 'Tents', meals: 'All meals' },
          { day: 3, title: 'Bekaltal to Brahmatal Campsite', description: 'Break through tree-line into undulating snowy bugyals (meadows). Camp near Brahmatal.', distance: '7 km trek', altitude: '10,440 ft', stay: 'Tents', meals: 'All meals' },
          { day: 4, title: 'Brahmatal Summit Push & Descent to Khorurai', description: 'Early summit push to 12,250 ft for dramatic panorama of Trishul massif.', distance: '7.5 km trek', altitude: '12,250 ft Summit', stay: 'Tents', meals: 'All meals' },
          { day: 5, title: 'Khorurai to Lohajung', description: 'Gentle morning walk back down into Lohajung basecamp.', distance: '4 km trek', altitude: '7,600 ft', stay: 'Homestay', meals: 'All meals' },
          { day: 6, title: 'Lohajung to Rishikesh', description: 'Departure drive back to Rishikesh, reaching by 6:00 PM.', distance: '225 km drive', altitude: '1,120 ft', stay: 'N/A', meals: 'Breakfast' }
        ],
        inclusions: ['Transport from Rishikesh and return', 'Full mountaineering equipment, microspikes, gaiters, tents, meals, guides, permits'],
        exclusions: ['Personal porterage, personal clothing, tips and personal snacks'],
        thingsToCarry: [{ category: 'Winter Wear', items: ['Heavy down jacket', 'Fleece thermals', 'Snow trekking shoes', 'Balaclava'] }],
        importantInstructions: ['Crampons/microspikes provided by Beyond 9 to 5 are mandatory for snow sections'],
        cancellationPolicy: 'Free cancellation up to 15 days before trek start.',
        batches: [
          { batchId: 'BT-2026-DEC-01', startDate: new Date('2026-12-20'), endDate: new Date('2026-12-25'), totalSlots: 18, bookedSlots: 11, status: 'filling_fast' },
          { batchId: 'BT-2027-JAN-01', startDate: new Date('2027-01-10'), endDate: new Date('2027-01-15'), totalSlots: 18, bookedSlots: 6, status: 'available' }
        ],
        isFeatured: false,
        isPopular: false,
        rating: 4.89,
        totalReviews: 38
      },
      {
        title: 'Triund & Snowline Weekend Trek',
        slug: 'triund-snowline-weekend-trek',
        tagline: 'The crown jewel of Dharamshala with dramatic Dhauladhar granite walls right above your tent.',
        destination: 'McLeod Ganj, Himachal Pradesh',
        state: 'Himachal Pradesh',
        difficulty: 'Easy',
        durationDays: 2,
        durationNights: 1,
        price: 2999,
        originalPrice: 4500,
        altitude: '9,350 ft / 2,850 m',
        trekDistance: '18 km',
        bestSeason: 'March to December',
        maxGroupSize: 25,
        ageLimit: '8 - 60 years',
        pickupDropLocation: 'McLeod Ganj Main Square (9:30 AM)',
        images: [
          'https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&w=1200&q=80',
          'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80',
          'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80'
        ],
        overview: 'The ideal quick weekend mountain escape for anyone looking to step out of their corporate chair on Friday evening and stand beneath towering 17,000 ft Himalayan peaks on Saturday afternoon. Gaze at the sparkling lights of Kangra valley on one side and sheer snow-capped granite spires on the other.',
        highlights: [
          'Short, thrilling hike accessible for beginners and weekend explorers',
          'Unrivalled closeness to the vertical Dhauladhar mountain face',
          'Sunset over Kangra valley and stargazing by the camp',
          'McLeod Ganj Tibetan culture and cafe exploration'
        ],
        itinerary: [
          { day: 1, title: 'McLeod Ganj to Triund Ridge Top', description: 'Trek from Bhagsu/Dharamkot via Magic View Cafe to Triund ridge. Sunset over Kangra valley.', distance: '9 km trek (4 hrs)', altitude: '9,350 ft', stay: 'Alpine Dome Tents', meals: 'Dinner' },
          { day: 2, title: 'Triund to Snowline Cafe & Descent to McLeod Ganj', description: 'Early morning hike to Snowline cafe for panoramic views before descending to McLeod Ganj by 3 PM.', distance: '9 km trek (3-4 hrs)', altitude: '9,350 ft -> 6,800 ft', stay: 'N/A', meals: 'Breakfast' }
        ],
        inclusions: ['Dome tents on twin/triple sharing, sleeping bags, hot dinner, breakfast, certified trek leader'],
        exclusions: ['Travel to/from McLeod Ganj, personal snacks, water bottles'],
        thingsToCarry: [{ category: 'Gear', items: ['Trek shoes with grip', 'Warm fleece', 'Headlamp', 'Refillable water bottle'] }],
        importantInstructions: ['Triund is a single-use plastic free zone. Keep trail clean.'],
        cancellationPolicy: 'Free cancellation up to 48 hours prior.',
        batches: [
          { batchId: 'TR-2026-DEC-01', startDate: new Date('2026-12-12'), endDate: new Date('2026-12-13'), totalSlots: 25, bookedSlots: 15, status: 'available' },
          { batchId: 'TR-2026-DEC-02', startDate: new Date('2026-12-19'), endDate: new Date('2026-12-20'), totalSlots: 25, bookedSlots: 21, status: 'filling_fast' },
          { batchId: 'TR-2026-DEC-03', startDate: new Date('2026-12-26'), endDate: new Date('2026-12-27'), totalSlots: 25, bookedSlots: 25, status: 'sold_out' }
        ],
        isFeatured: false,
        isPopular: true,
        rating: 4.86,
        totalReviews: 95
      }
    ];

    await Trek.insertMany(treks);
    console.log(`[Seed] Successfully seeded ${treks.length} authentic Himalayan treks!`);

    // 3. Testimonials from 9-to-5 Professionals
    const testimonials = [
      {
        name: 'Aishwarya Raman',
        designation: 'Senior Product Manager @ Fintech Bengaluru',
        trekName: 'Kedarkantha Winter Snow Trek',
        avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80',
        rating: 5,
        comment: 'Working 60-hour weeks in tech had completely drained my spirit. Beyond 9 to 5 provided the exact escape I needed. The trek leaders were immensely safety-conscious, warm, and fun. Watching the sunrise from Kedarkantha summit at -8°C gave me clarity I had not felt in years!',
        trekDate: 'January 2026',
        isFeatured: true
      },
      {
        name: 'Siddharth Nair',
        designation: 'Management Consultant @ Gurugram',
        trekName: 'Hampta Pass & Chandratal Lake',
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80',
        rating: 5,
        comment: 'Trekked with Beyond 9 to 5 after seeing their Instagram community. Everything from the logistics, food at 12,000 ft, and river crossings was managed with absolute military precision. If you are stuck in an office cubicle, book a trek with them now!',
        trekDate: 'July 2026',
        isFeatured: true
      },
      {
        name: 'Pooja Kashyap',
        designation: 'UI/UX Lead @ Mumbai',
        trekName: 'Kasol & Kheerganga Weekend Escape',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
        rating: 5,
        comment: 'As a solo female traveler joining a group of strangers, I was initially nervous. But the Beyond 9 to 5 community welcomed me like family from minute one. Acoustic songs around the bonfire and soaking in hot springs after 12 km hike was bliss.',
        trekDate: 'October 2026',
        isFeatured: true
      }
    ];

    await Testimonial.insertMany(testimonials);
    console.log(`[Seed] Seeded ${testimonials.length} reviews from verified adventurers!`);

    // 4. Instagram Feed & Community Gallery Posts (referencing @beyond9to5__)
    const galleryItems = [
      {
        title: 'Kedarkantha Golden Hour Summit Push',
        location: 'Uttarakhand Himalayas',
        imageUrl: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80',
        caption: 'Standing at 12,500 ft where Zoom calls can never reach you. #Beyond9to5 #EscapeTheRoutine',
        instagramPostUrl: 'https://www.instagram.com/beyond9to5__/',
        category: 'Summit Moments',
        likes: 342,
        isFeatured: true
      },
      {
        title: 'Hampta Pass Ridge Crossing',
        location: 'Kullu to Spiti Valley',
        imageUrl: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80',
        caption: 'When green valleys turn into the Martian desert of Spiti. What a crew! Tag your trek squad. 🏔️',
        instagramPostUrl: 'https://www.instagram.com/beyond9to5__/',
        category: 'Himalayas',
        likes: 519,
        isFeatured: true
      },
      {
        title: 'Stargazing at Kheerganga Top',
        location: 'Parvati Valley, HP',
        imageUrl: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=800&q=80',
        caption: 'Campfire acoustic jams, warm chai, and 10,000 shooting stars above. The only Monday blues we accept.',
        instagramPostUrl: 'https://www.instagram.com/beyond9to5__/',
        category: 'Campsite Life',
        likes: 428,
        isFeatured: true
      },
      {
        title: 'Dhauladhar Granite Walls at Triund',
        location: 'McLeod Ganj',
        imageUrl: 'https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&w=800&q=80',
        caption: 'Weekend team out of the city and onto the snowline ridge. #Beyond9to5Community',
        instagramPostUrl: 'https://www.instagram.com/beyond9to5__/',
        category: 'Weekend Treks',
        likes: 275,
        isFeatured: true
      },
      {
        title: 'Brahmatal Frozen Lake Trail',
        location: 'Chamoli, Garhwal',
        imageUrl: 'https://images.unsplash.com/photo-1486870591958-9b9d0d1dda99?auto=format&fit=crop&w=800&q=80',
        caption: 'Walking upon frozen waters surrounded by Himalayan silence. Nothing beats this freedom.',
        instagramPostUrl: 'https://www.instagram.com/beyond9to5__/',
        category: 'Summit Moments',
        likes: 614,
        isFeatured: true
      },
      {
        title: 'Community Bond on the Trail',
        location: 'Har Ki Dun Valley',
        imageUrl: 'https://images.unsplash.com/photo-1527004013197-933c4bb611b3?auto=format&fit=crop&w=800&q=80',
        caption: 'Strangers on Friday. Best friends by Sunday. That is the magic of the mountains.',
        instagramPostUrl: 'https://www.instagram.com/beyond9to5__/',
        category: 'Community',
        likes: 388,
        isFeatured: true
      }
    ];

    await Gallery.insertMany(galleryItems);
    console.log(`[Seed] Seeded ${galleryItems.length} Instagram community gallery posts!`);

    // 5. Seed an initial confirmed booking for Demo User
    const kedar = await Trek.findOne({ slug: 'kedarkantha-winter-snow-trek' });
    if (kedar && demoUser) {
      const demoBatch = kedar.batches[0];
      const newBooking = await Booking.create({
        bookingId: 'B9TO5-842911-304',
        user: demoUser._id,
        trek: kedar._id,
        trekTitle: kedar.title,
        batchId: demoBatch.batchId,
        startDate: demoBatch.startDate,
        endDate: demoBatch.endDate,
        contactName: demoUser.name,
        contactEmail: demoUser.email,
        contactPhone: demoUser.phone,
        emergencyPhone: '+91 98123 45679',
        participants: [
          { name: 'Rohan Sharma', age: 28, gender: 'Male', phone: '+91 98123 45678' },
          { name: 'Kunal Verma', age: 29, gender: 'Male', phone: '+91 98123 45670' }
        ],
        participantCount: 2,
        basePricePerPerson: kedar.price,
        subtotal: kedar.price * 2,
        gstAmount: Math.round(kedar.price * 2 * 0.05),
        totalAmount: kedar.price * 2 + Math.round(kedar.price * 2 * 0.05),
        paymentStatus: 'completed',
        bookingStatus: 'confirmed',
        razorpayOrderId: 'order_seed_demo_9921',
        razorpayPaymentId: 'pay_demo_success_8842',
        specialNotes: 'Looking forward to the winter summit!'
      });
      console.log(`[Seed] Seeded sample confirmed booking: ${newBooking.bookingId}`);
    }

    console.log('[Seed] Database initialization and seed completed successfully!');
  } catch (seedErr) {
    console.error('[Seed] Error during database seeding:', seedErr);
  }
};

module.exports = seedDatabase;
