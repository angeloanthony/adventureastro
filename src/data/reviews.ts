// reviews.ts — real customer reviews shown in the /utv/ reviews carousel
// (ReviewsCarousel.astro). The carousel renders NOTHING while this list is
// empty, so the page is unchanged until real reviews are added.
//
// RULES (2027 SEO Master Guide v3.0, Parts 8, 11 and 17; FTC 2024 rule on
// consumer reviews and testimonials):
//   - Copy each review VERBATIM from Google. Trim for length if needed, never reword.
//   - Only reviews the owner has chosen and is entitled to reuse; ask the
//     reviewer's OK where possible.
//   - Never a review given in exchange for a discount, gift or other incentive.
//   - Never invent or paraphrase a review.
// No Review / AggregateRating schema is emitted for these: Google doesn't show
// stars for reviews a business publishes about itself on its own site.
//
// Source: the business's Google reviews, copied by the site owner on
// 2026-12-11. Only reviews shown in full were used (none cut off with
// "More"); text is exactly as posted, typos included. Names are first name +
// last initial. Star counts were not in the copied text; the owner confirmed
// on 2026-12-12 that all of these are 5-star reviews.

export interface CustomerReview {
  /** Reviewer's name, e.g. "Sarah M." */
  name: string;
  /** Review text, verbatim (may be trimmed, never reworded). */
  text: string;
  /** Star rating given on Google, 1–5. Leave out unless confirmed. */
  rating?: 1 | 2 | 3 | 4 | 5;
  /** Optional, shown as written, e.g. "June 2026". */
  date?: string;
}

export const REVIEWS: CustomerReview[] = [
  {
    name: "Ed M.",
    rating: 5,
    text:"I just got back from a half‑day tour with Dave, and wow, it was incredible. He’s the perfect mix of expert rider, patient instructor, and storyteller, bringing the history and petroglyphs to life with real passion for the area. Hands down the most fun I’ve had in the desert. Stop thinking about it and book — you can thank me later.",
  },
  {
    name: "Tyler P.",
    rating: 5,
    text:"Dave was absolutely fantastic, highly recommend. There is an amazing playground for the UTVs just outside of town and Dave knows every nook and cranny, tailoring your adventure from mild to white knuckle based on your desires. Bite the bullet and don’t miss this when visiting Vernal.",
  },
  {
    name: "Tim T.",
    rating: 5,
    text:"5/5 would recommend! We did some rock crawling, trails up Taylor Mountain for some EPIC views of Ashley Gorge, then back to Flintstone Canyon. They showed us some amazing petroglyphs and even two cars in places they shouldn’t be. Very nice and personable. Never an awkward moment. Your friends and family will enjoy, I assure you.",
  },
  {
    name: "Leanne J.",
    rating: 5,
    text:"So awesome!!! DAVE really had a great trip for me and my two kids. Really took the time to teach use and help my son not be so scared. He asked his wife and grandson to come along to help me feel more comfortable. It was epic hands down awesome!",
  },
  {
    name: "Terri C.",
    rating: 5,
    text:"We have never had so much fun and excitement!\nDave and Trudy are awesome guides. They took the time to explain everything we were doing. They kept us safe! They took pictures and videos! Thank you guys so much!",
  },
  {
    name: "Jeffrey M.",
    rating: 5,
    text:"My sister and I went rock crawling with Dave today and had an absolute blast! Dave took us to some great spots, showed us how to rock crawl, and even acted like our personal photographer. Total highlight of our Vernal trip!",
  },
  {
    name: "Nina M.",
    rating: 5,
    text:"Super fun experience! David and Trudy were amazing and super fun to go on trails with. Very friendly and a lot of fun. If I could give more stars I would. Highly recommend if you’re in the area to go check it out. The scenery they take you to is amazing. They take videos and pictures for you. If you’re in Vernal it’s a must to do",
  },
  {
    name: "Sean C.",
    rating: 5,
    text:"Ton of fun, Dave and Trudy are amazing with some great stories. They'll take you all over if you book the longer tour, well worth it. If you're heading to the Vernal/ Naples area then you don't want to miss this.",
  },
  {
    name: "Scott H.",
    rating: 5,
    text:"Dave gave us the most wonderful exciting day all summer! I knew this area was beautiful, but Dave really showed us how beautiful it was really was! He was knowledgeable and a perfect host! It was a adrenaline filled experience. It was the best tour of any kind I have been on!",
  },
  {
    name: "Alex W.",
    rating: 5,
    text:"Great experience. Our guide Dave took us up and down so very cool rock walls. We also seen many petroglyphs and Dave had interesting knowledge of each. Plenty of scenic view and even some wildlife along the way.",
  },
  {
    name: "Marcus M.",
    rating: 5,
    text:"Wow what an amazing time we had! Great tour! Loved the rock climbing! 💯",
  },
  // Added 2026-12-12 from the owner's second copy, with each review expanded
  // in full. Google's own labels ("Tour duration", photo lists) and one photo
  // credit line are not review text and were left off. "\n" is a line break
  // the reviewer typed.
  {
    name: "Patty S.",
    rating: 5,
    text: "This was a phenomenal tour! Captain Dave was entertaining and extremely knowledgeable about the area, making our ride fun while maintaining safety. It was the first time we drove an ATV and Captain Dave got us from being anxious and nervous maneuvering our first hill to screaming YEEHAW as we navigated the valley, creek and mountains! The pictures and videos are great mementos but what we will always remember is how gracious Captain Dave was to us! Highly recommend and we will definitely be back! Best trip ever!",
  },
  {
    name: "Jose N.",
    rating: 5,
    text: "My wife and I had an absolutely amazing time on this tour! Dave guided us around on his own ATV, and we rode on one of his company's ATVs. To be honest, our confidence was pretty low at the very beginning, but Dave was fantastic. By the end of the tour, the very first obstacle that had us nervous didn’t feel scary at all.\n\nBeyond the awesome riding, Dave kept us completely entertained with great history and spooky ghost stories. It was just a genuinely good old time. Highly recommend this company and Dave if you want a fun, confidence-boosting adventure!",
  },
  {
    name: "Shalene B.",
    rating: 5,
    text: "This is must do activity if you are in the Vernal area! My husband and I had an absolute blast! Dave and Trudy are amazing tour guides and are very knowledgeable about the area. We are beginners to side by siding but we felt very comfortable with Dave and Trudy teaching and guiding us. From the scenery to the rock crawling and petroglyphs it was a spectacular, thrilling, and unforgettable experience. Dave even sent us home with pictures and videos of our trip! We are definitely going to book another trip and tell our friends to do the same!",
  },
  {
    name: "Allison H.",
    rating: 5,
    text: "My husband and I had a blast on our UTV tour with Dave and his sweet, knowledgeable grandson, Z. It was so much more than we expected, from the steep crawling to the photo stops, it was just amazing. You can tell that Dave just LIVES for this, and he wants you to have the best time possible, even if it means pushing you outside of your comfort zone. He has 5 stars for a reason! We definitely hope to come back and ride with him again sometime.",
  },
  {
    name: "Troy C.",
    rating: 5,
    text: "Had a fantastic time with Dave and Trudy. The machines they use are amazing. The scenery is stunning. The trails are... can be... serious pucker factor... but Dave guides you through it and by the end of the day, you feel like a superhero that can drive through anything Utah can throw your way. We're DEFINITELY going to be doing this again next year.",
  },
  {
    name: "Teresa F.",
    rating: 5,
    text: "One of the BEST adventures I have done in my lifetime!!!! Dave and Trudy are the kind of people you hope to have as a guide! Their knowledge of the land, enthusiasm, passion for their clients and kindness made the day even more perfect!!! They both have incredible skills!!! If your EVER in Utah, this is a bucket list item!!!\nThank you Trudy and Dave!!! You guys are the best!!!!!",
  },
  {
    name: "Zoe S.",
    rating: 5,
    text: "Dave set us up with the most incredible trip ever. We went to Doc's Beach, Ashley Gorge, Flintstone Canyon, and a bunch of other hidden gems. We did rock crawling, explored petroglyphs, learned the legends of the land, saw wildlife, and got dirty! Mud and sand galore. Don't let that phase you, if you ain't dirty, you didn't have fun! I cannot say enough about Dave. He was so incredibly knowledgeable and provided us with the best tour. My husband and I can't stop talking about how much fun we had. Google doesn't give me enough stars. Adventure Tours Vernal deserves 10 Stars, 50 stars, all the stars! We will definitely be booking again. Don't wait another second, call Dave up and book your own adventure of a lifetime.",
  },
  {
    name: "Kevin L.",
    rating: 5,
    text: "3 couples from Texas staying with 1 local Vernal couple, spent a day with Dave of Adventure Tours Vernal. This was my wife and I's 3rd time to rent a side by side and hit the trails. This was the best one so far. Dave knows the area very well and we had a blast challenging our driving skills and learning about this area of Utah. Absolutely recommend him and ATV for an incredible riding experience.",
  },
  {
    name: "Lee J.",
    rating: 5,
    text: "What an amazing day! Our first time on ATV trails and it did not disappoint. Dave was a super guide and host, very knowledgeable about the terrain and history of the area. Even after some down time to change a flat tire , he made sure we got the full tour plus an extra bonus on some intermediate runs! Photos and videos of day were fabulous. Just can’t say enough about how much fun we had with Dave and his Adventure Tour, highly recommend!!",
  },
  {
    name: "Becky W.",
    rating: 5,
    text: "We just returned from our incredible spring break trip to Dinosaur National Monument & this trip would not have been the same without our Adventure Tours Vernal experience! One of the top 5 coolest, most unique things we have done as a family! From the exciting 4 wheel adventure that took us far outside our comfort zone (in the best way possible) to seeing incredible petroglyphs and meteorites it was more than we can ever have imagined. This trip will be a memory our family will never forget! Thank you, Dave!!",
  },
  {
    name: "Jeffrey L.",
    rating: 5,
    text: "We had an incredible time exploring with Dave! The UTVs were in excellent condition and very reliable. Dave went above and beyond to ensure my father could navigate the terrain and see as much as possible, which we truly appreciated. He did a fantastic job of pushing our family just enough out of our comfort zone to make it a real adventure while still feeling safe..",
  },
  {
    name: "Linda D.",
    rating: 5,
    text: "I had the best time ever on this adventure, Dave is very knowledgeable about history of area. The equipment was very good. We had several people in our party, everyone had a blast . I would highly recommend if you’re in Vernal to take an adventure tour, it’s perfect for the whole family ! In our group we had ages 7 to 73 everyone loved it ! It is a must do adventure based in Vernal.",
  },
  {
    name: "Josh N.",
    rating: 5,
    text: "My wife and I had an awesome time! This was one of the funnest activities we have ever done! Dave and his wife were awesome hosts and made the trip very enjoyable. We loved seeing and learning about the history of the different Indian drawings as well as looking at the awesome unique landscapes. And of course, the ATV riding was exhilarating. We will definitely do this again and would highly recommend it to anyone looking for a fun and unique adventure!",
  },
  {
    name: "Trinidee M.",
    rating: 5,
    text: "Dave was an amazing tour guide and very friendly! We brought our own machine, but wanted someone that knew what they were doing to show us around the area. He was very knowledgeable about the area and showed us things we never would have noticed on our own. He never made us feel rushed and would stop often to show us really cool sites. Can’t wait to go back and do more exploring!",
  },
  {
    name: "David M.",
    rating: 5,
    text: "My wife and I had rented ATVs before, but never with a guide. Dave Wilson was AWESOME and took us places we would never have found on our own. His knowledge & experience allowed us to see some incredible scenery and have some exciting moments with the machines. I would absolutely recommend Adventure Tours for anyone that's looking for an adventurous (but safe) experience with ATVs. The next time we visit Vernal, we will absolutely book a day with Dave.",
  },
  {
    name: "Amy D.",
    rating: 5,
    text: "If you’re on the fence about taking this guided tour, don’t think about it, just do it. One of the best experiences we’ve had in a long time! Dave is fun, encouraging, and generous in sharing his love of “rock crawling” and lore of the petroglyphs. He also takes tons of photos and videos to document your fun.",
  },
  {
    name: "A. K.",
    rating: 5,
    text: "An amazing tour and very informative and fun experience with Dave. We were a large group with varied age ranges and everything was tailored to our needs. The instructions were clear and reassuring. Got to see the in and outs of the Unitah Basin and learned a lot about the petroglyphs. Will be back for another tour next time we are in Utah. David’s guidance has my wife and I getting the itch to start riding ATV’s more often here in Northern California :). A memory my family and I will remember for a lifetime! A must do experience if you are anywhere near Vernal, UT!",
  },
  {
    name: "Trisha D.",
    rating: 5,
    text: "My husband travels for work & went on this tour 2yrs ago & loved it! So when he got sent back here, I got to join him & he wanted to do the tour again with me this time. It was SO FUN!! Dave was a blast to hang out with & I really enjoyed all of the stories! I would highly highly recommend & would definitely like to come back in the warmer months to go again",
  },
  {
    name: "Walt",
    rating: 5,
    text: "The Sunset Tour was one of the most amazing tours I've ever been on! This is a Must Do Tour in Vernal, UT.\n\nDave and his Lovely Wife went above and beyond to educate us, teach us, thrill us, and most of all show us how much fun it is to rock climb and hit the trails in the valley of the Dinosaurs. We rode trails, climbed rock walls, discovered new history, saw bones, petroglyphs, meteorites, took in amazing views, and watched the sun set beyond the peaks. Dave accommodated us from the very beginning to the very end. Family friendly, Facts, and Fun! Thank you So Much Dave and Trudy! We Will Return!",
  },
  {
    name: "Joshua B.",
    rating: 5,
    text: "Our truck broke down during our road trip, which left us having to stay in Vernal unexpectedly a couple days until it was fixed. We decided to do an ATV tour with Dave one of the days. He was fantastic! He was even nice enough to pick us up and drop us off at our hotel since we didn’t have our truck, which was above and beyond service. He took the time to take pics and videos of our adventure for us, as well as brought along water and snacks - unexpected and soooo appreciated! After seeing my husband was handling the ATV well, he offered us the option to up the ante - which we took, of course. :) Dave was an excellent guide who showed us such cool sites we would not have known to look for or find on our own. Highly recommend!!",
  },
  {
    name: "Alan B.",
    rating: 5,
    text: "The most fantastic day in a long time. Our family had the best time. The ATV tour far exceeded our expectations. Dave and Trudy are warm, friendly and fun! We drove up and down some crazy climbs. They made it easy. They explained in detail exactly what we needed to do to navigate the climbs. Dave and Trudy took us to some beautiful scenery that we never knew existed in the Vernal area. Dave's knowledge of the Indian history and petroglyphs was quite interesting and informative. The took pictures and videos the whole time so we did not need to worry our own pictures. Unlike any other tour I have been on, there was no charge for the videos and pictures. They downloaded everything down to our phones. Adventure Tours Vernal is the only way to experience the hidden beauty of the Vernal region. Thank you Dave and Trudy.",
  },
  {
    name: "Anthony V.",
    rating: 5,
    text: "I was in town and reached out to them and immediately noticed all the amazing things people were saying about the experience. I decided to schedule a tour ,Dave and his team were able to accommodate us last minute and I had a AWESOME experience, this was absolutely the best part of my trip here. I was familiar with UTV’s but never to a level I have experienced today. If I could go again tomorrow I would ! I can not sit here and pin point an individual part that was my favorite of the trail but what I can truly say about the experience is that with Dave’s knowledge and his willingness to teach I was WAY more comfortable at the end of the adventure then I was at the beginning. But honestly it goes further than that, we learned so much about the history in that area and the attention to detail they give to make sure that you get the best photos/videos for you to share your experience with friends and family is untouched. Again, thank you Dave and your family for this time! We will be back",
  },
  {
    name: "Donna",
    rating: 5,
    text: "We spent two months exploring the West on our retirement trip and have done quite a few tours and adventures along the way, horse back riding, fishing, hiking, everything the West has to offer-nothing came close to our experience with rock crawling with Adventure Tours in Vernal, UT.\nOur guide (and owner), Dave, was absolutely beyond belief. He was incredibly personable, patient, informative, fun and skilled at putting us at ease. I came in with some real fears, and he somehow managed to completely override them while still giving us an unforgettable, exciting experience which made my husbands trip. Rock crawling was new to us and Dave made it not only possible, but truly fun and wonderful. His tours are available for all experience levels-you can even bring your own rides.\nWe left with so many recorded memories and photos we will treasure forever. I honestly can’t say enough good things about Dave and the experience he provided. The petroglyphs were the best I saw in four states and the knowledge he shared from the elders made my trip. If you are in the Vernal area and looking for an adventure don’t hesitate, do yourself a favor and book with Adventure Tours. It was hands down the best adventure we have ever had.\nThank you Dave-you made our trip! I’m sure we will meet again and in the meantime I will be praying the “gold” finds good and deserving hands!",
  },
  {
    name: "J. S.",
    rating: 5,
    text: "I came across Adventure Tours Vernal while looking for an exciting experience for my son and me while visiting the Dinosaur National Monument. After reading many positive reviews for Adventure Tours Vernal, I called the number and was greeted by David, one of the owners. David patiently took time to explain the tour and various options. We went with the 6-hour tour, and it was WORTH EVERY PENNY! First of all, this is a family-owned business that has put great effort into providing an unforgettable experience for their customers. David was an exceptional tour guide with vast knowledge of the area. This tour was a blend of thrills, sightseeing, and a history lesson of the area. My son and I will never forget this tour. To say we had a blast is an understatement. David is very kind and genuinely wants his customers to have an outstanding experience. On top of all this, David went out of his way to take pictures & videos of us throughout the entire tour which he sent us at the end. Top notch. We will be back. Thank you, David!",
  },
  {
    name: "David M.",
    rating: 5,
    text: "On a rafting trip to the Green River, we found ourselves with an extra day on the front end. I had seen ATV tours before and searched out one in the area. I found Dave Wilson and his Adventure Tours Vernal website. He talked about the rock crawling and touring of different backcountry trails, with beautiful scenery and historical sites. This tour did not disappoint! We had hoped to add to our trip with this extra adventure, and by the end, we were hoping that the river trip would live up to the time that we spent with Adventure Tours Vernal. Dave focuses equally on fun, safety, history and the beauty of the Vernal area. We blazed around in the ATVs on dusty trails, climbed rock formations, explored petroglyphs and caves. Dave then took us up to the high country with awesome vistas and Aspen trees. It was truly worth our time and money, and I am really glad we took this time. Thank you Dave Wilson and best of luck to you and your family! Thanks for showing us your town and what makes it so special!",
  },
  {
    name: "Robert F.",
    rating: 5,
    text: "I will say as a travel firefighter I have been to a decent amount of places but so far Utah has stolen my heart, Dave who owns Adventure Tours is absolutely a stand up guy who makes you feel like part of his family and treats you as such, the experience was not one of a normal tourism attraction, his enthusiasm and his teaching techniques for the activities involved was something that I was very grateful to be part of. I never thought that I would be going up the side of a mountain In a ATV, but he made me feel relaxed and confident about what I was doing and it allowed me to enjoy the whole experience, This was definitely a bucket list and he made my dream come true being one with nature Learning the history of the land at the same time as learning something about yourself Outside your comfort zone was absolutely stunning, if you are a thrill seeker or someone who wants to have the greatest outdoor adventure Around Please do not hesitate to visit Dave and his company. Highly recommended and I am not easily Impressed but he went way Beyond my expectations, I have gained a new friend, have gained a new skill set that I thoroughly enjoy and now am addicted thank you very much, my friend for the most amazing time I’ve had in a Long time I will definitely be going back And will be bringing many with me To experience the privilege I had the other day.",
  },
  {
    name: "Sandi H.",
    rating: 5,
    text: "Don't even hesitate. Book this tour. Dave and Trudy made us feel like VIPs. We planned a weekend getaway to Vernal to celebrate my husband's birthday, and decided to do the 3-hour tour. The time went by so fast and every second of it was amazing. This tour absolutely delivered beyond expectations. We got the adrenelin rush scaling the rock walls and whooping with glee. We got the informational/educational part as Dave and Trudy taught us about the geology, geography, history and lore of the area. We improved our very limited ATV skills as we followed Dave and Trudy's lead and \"trusted the machine.\" to access hidden niches and places off the beaten path that we never could have seen unaccompanied. We got to experience breathtaking views and spectacular scenery, and were especially intrigued by the up-close view of many petroglyphs. As we were doing the online-planning of our trip we considered just renting an ATV from a different vendor; we are so so glad that we opted for this guided tour instead. We would have missed everything that made this trip so magical. Dave is professional and yet so personable, appropriately concerned about safety without being overbearing. He and Trudy went out of their way to accommodate our preferences, and were so genuine and generous in sharing their love for the sport and their respect for the land. And the photos and video that Dave took and gave us are now treasures and souvenirs of our experience. Truly, the value and quality of this tour is beyond compare, and we feel as if Dave and Trudy are our friends. Although ours was a couples' trip, we definitely want to go back with our adult children and our teenagers and book a longer tour with them in the future.",
  },
];
