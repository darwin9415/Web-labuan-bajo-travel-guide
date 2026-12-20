window.BAJO_DATA = {
  destinations: [
    { name: "Padar Island", region: "Komodo National Park", tag: "The view", image: "assets/images/padar.jpg", alt: "Padar Island's ridgelines divide three crescent bays", description: "A steep, short climb reveals the park’s famous sweep of bays. Go early, carry water and take the steps slowly.", photoCredit: "YUS JULIADI", photoSource: "https://commons.wikimedia.org/wiki/File:Pulau_Padar_1.jpg" },
    { name: "Komodo Island", region: "Komodo National Park", tag: "Wild country", image: "assets/images/komodo-dragon.jpg", alt: "A wild Komodo dragon moving along the shore in its natural habitat", description: "Dry savanna and woodland, home to the world’s largest living lizard. Visit with a park ranger and keep wildlife at a respectful distance.", photoCredit: "Adhi Rachdian", photoSource: "https://commons.wikimedia.org/wiki/File:Komodo_dragon_at_Komodo_National_Park.jpg" },
    { name: "Pink Beach", region: "Komodo National Park", tag: "Underwater", image: "assets/images/pink-beach.jpg", alt: "The rose-tinted shoreline and clear water of Pink Beach on Padar Island", description: "A blush-coloured shoreline and reef close to shore. Snorkel carefully: coral is living habitat, not a souvenir.", photoCredit: "Jakub Hałun", photoSource: "https://commons.wikimedia.org/wiki/File:Pink_Beach,_Padar_Island,_Komodo_National_Park,_Indonesia,_20250822_1108_2683.jpg" },
    { name: "Kelor Island", region: "Near Labuan Bajo", tag: "A quick escape", image: "assets/images/kelor.jpg", alt: "View across the islands and sea from the hill on Kelor Island", description: "A close-to-town island with a short but exposed hill path, a quiet beach and wide Flores Sea views.", photoCredit: "Jakub Hałun", photoSource: "https://commons.wikimedia.org/wiki/File:View_from_Kelor_Island,_Komodo_National_Park,_Indonesia,_20250825_1654_3265.jpg" },
    { name: "Batu Cermin Cave", region: "Labuan Bajo", tag: "Inland Flores", image: "assets/images/mirror-stone-cave.jpg", alt: "Limestone walls and a shaft of daylight inside Mirror Stone Cave", description: "A limestone cave just beyond town, where daylight can catch the rock like a mirror. Ask locally about current visiting arrangements.", photoCredit: "Jakub Hałun", photoSource: "https://commons.wikimedia.org/wiki/File:Mirror_Stone_Cave,_Flores,_Indonesia,_20250827_0933_3883.jpg" },
    { name: "Wae Rebo", region: "Manggarai highlands", tag: "Highland culture", image: "assets/images/wae-rebo.jpg", alt: "Traditional cone-shaped Mbaru Niang houses in the mountain village of Wae Rebo", description: "A remote mountain village known for its Mbaru Niang houses. The journey is part of the visit; go with local guidance and respect community protocols.", photoCredit: "Jakub Hałun", photoSource: "https://commons.wikimedia.org/wiki/File:Wae_Rebo_village,_Flores_Island,_Indonesia,_20250824_0628_2985.jpg" },
    { name: "Sylvia Hill", region: "Waecicu, Labuan Bajo", tag: "Golden hour", image: "assets/images/labuan-bajo-sunset.jpg", alt: "Boats and islands along Labuan Bajo's harbour at sunset", description: "A short climb above town for the changing light over the bay. Arrive before sunset, bring water and leave enough time for the way down.", photoCredit: "Jakub Hałun", photoSource: "https://commons.wikimedia.org/wiki/File:Labuan_Bajo_Harbor,_Flores,_Indonesia,_at_sunset,_20250827_1743_3920.jpg" }
  ],
  trips: [
    { number: "01", duration: "One day", title: "A day out on the water", mood: "For a first look", description: "Pair an early island viewpoint with time on a beach and an unhurried return to harbour.", stops: ["Padar viewpoint", "Pink Beach", "A ranger-led island walk"], note: "Ask whether the boat can fit the route safely into one day." },
    { number: "02", duration: "Two–three days", title: "Leave room between islands", mood: "For the slow traveller", description: "Spend longer on the water, leave space for changing conditions, and choose a night aboard or a return to town.", stops: ["Komodo or Rinca", "A snorkelling stop", "A quiet evening in town"], note: "Routes and overnight rules vary by vessel and park guidance." },
    { number: "03", duration: "Four days or more", title: "Go below the surface", mood: "For divers", description: "Build a longer trip around dive days, surface intervals and rest—not just the list of sites.", stops: ["Batu Bolong area", "Manta Point area", "A weather-flex day"], note: "Currents can be strong. Choose an operator and sites to match your experience." }
  ],
  categories: [
    { id: "all", label: "Everything" },
    { id: "hotel", label: "Stays" },
    { id: "restaurant", label: "Food & drink" },
    { id: "transport", label: "Getting around" },
    { id: "diving", label: "Diving & sailing" }
  ],
  listings: [
    { name: "Plataran Komodo Resort & Spa", category: "hotel", area: "Waecicu Beach", description: "Island-style resort in a quiet cove with villas and beach access." },
    { name: "AYANA Komodo Waecicu Beach", category: "hotel", area: "Waecicu Beach", description: "A large beachfront resort with restaurants, pools and spa facilities." },
    { name: "Meruorah Komodo Labuan Bajo", category: "hotel", area: "Marina, Jl. Soekarno Hatta", description: "Harbourside stay close to the port, with a rooftop bar and spa." },
    { name: "Sudamala Resort, Komodo", category: "hotel", area: "Labuan Bajo", description: "Boutique resort with pool, beach bar and diving on site." },
    { name: "Loccal Collection Hotel Komodo", category: "hotel", area: "Labuan Bajo", description: "A central hotel known for its hillside setting and cave-like design." },
    { name: "Katamaran Hotel & Resort Komodo", category: "hotel", area: "Labuan Bajo", description: "Beachfront resort with indoor and outdoor swimming pools." },
    { name: "BajoSylvia Hotel & Resort Komodo", category: "hotel", area: "Near the airport", description: "A coastal base near the airport with a restaurant and access to the water." },
    { name: "69 Resort & Beach Club", category: "hotel", area: "Labuan Bajo", description: "A resort and beach-club option with a pool and sun terrace." },
    { name: "Baccalá", category: "restaurant", area: "Labuan Bajo", description: "Italian cooking with an Asian turn, including pasta and pizza." },
    { name: "Happy Banana Komodo", category: "restaurant", area: "Labuan Bajo", description: "Japanese-inspired dishes, sushi, ramen and a coffee bar." },
    { name: "Copper Bonnet Bistro & Bar", category: "restaurant", area: "Jl. Soekarno Hatta", description: "An international bistro with Mediterranean and European influences." },
    { name: "La Cucina", category: "restaurant", area: "Labuan Bajo", description: "Italian favourites, with pizza and fresh pasta on the menu." },
    { name: "Artomoro Restaurant & Grill", category: "restaurant", area: "Jl. Soekarno Hatta", description: "Indonesian dishes and seafood with Flores-style sambal." },
    { name: "Made in Italy Ristorante Italiano", category: "restaurant", area: "Jl. Soekarno Hatta", description: "A specialist Italian kitchen serving pizza and pasta." },
    { name: "Green Cherry · Eco Tree Otel", category: "restaurant", area: "Jl. Soekarno Hatta", description: "Asian and Mediterranean dishes, with vegetarian choices noted." },
    { name: "UNIQUE Rooftop Bar", category: "restaurant", area: "Labuan Bajo", description: "A rooftop place for a meal and an elevated harbour view." },
    { name: "Seafood Night Market", category: "restaurant", area: "Waterfront, Labuan Bajo", description: "Waterfront stalls where the evening meal is chosen from the day’s catch." },
    { name: "Garuda Padang", category: "restaurant", area: "Southern Jl. Soekarno Hatta", description: "A casual Padang-style rice-and-dishes stop for a local meal." },
    { name: "Komodo International Airport (LBJ)", category: "transport", area: "About 2 km from town", description: "The main air gateway to Labuan Bajo. Recheck routes and flight times before departure." },
    { name: "Airport taxi", category: "transport", area: "Outside arrivals", description: "Taxis are available at the airport. Confirm the destination and fare before setting off." },
    { name: "Blue Bird Taxi", category: "transport", area: "Airport and town", description: "Metered taxi service; ask locally about availability in your area." },
    { name: "Private airport transfer", category: "transport", area: "Komodo Airport", description: "Pre-arranged transfers can be useful for late arrivals or out-of-town stays." },
    { name: "Ojek & ride-hailing", category: "transport", area: "Town and nearby areas", description: "Motorbike taxis are common; app coverage can be uneven beyond central areas." },
    { name: "Port & ferries", category: "transport", area: "Labuan Bajo Port", description: "The harbour is the departure point for island trips and regional boat connections." },
    { name: "Wicked Diving", category: "diving", area: "Labuan Bajo", description: "Local dive operator offering trips within the Komodo region." },
    { name: "Blue Marlin Dive", category: "diving", area: "Labuan Bajo", description: "A local dive centre with recreational diving and courses." },
    { name: "Uber Scuba", category: "diving", area: "Labuan Bajo", description: "Dive trips, equipment hire and group options in the Komodo area." },
    { name: "Dragon Dive Komodo", category: "diving", area: "Labuan Bajo", description: "Dive centre and stay option; check its current programme directly." },
    { name: "Twin Island Dive Komodo", category: "diving", area: "Labuan Bajo", description: "A dive operator listed for Komodo National Park trips." },
    { name: "Somer Dive Center Komodo", category: "diving", area: "Near the marina", description: "A local dive centre within the central harbour area." },
    { name: "Komodo liveaboards", category: "diving", area: "Departs Labuan Bajo", description: "Multi-day boat trips can include dive sites farther from town; compare vessel, guide and safety details." }
  ],
  practical: [
    { title: "Getting here", eyebrow: "Arrival", text: "Komodo International Airport (LBJ) sits just outside town. Flight routes and seasonal schedules change; confirm the current timetable and arrange your onward transfer before travelling." },
    { title: "Getting around", eyebrow: "On the ground", text: "The waterfront and town centre are compact, but heat, slopes and uneven pavements affect walking times. Agree taxi fares before a ride; app coverage varies by neighbourhood." },
    { title: "Events & local life", eyebrow: "Check the calendar", text: "The Labuan Bajo Maritime Festival, Flores Marathon and community boat events may appear on local calendars. Dates and programmes vary by year—check with organisers before building a trip around them." },
    { title: "Diving & wildlife", eyebrow: "Go with care", text: "Currents around sites such as Batu Bolong and Manta Point can be powerful. Use a reputable operator, follow ranger direction around Komodo dragons, never feed wildlife and leave coral untouched." },
    { title: "Culture & community", eyebrow: "Travel thoughtfully", text: "Wae Rebo is a living community, not a set. Follow local visitor protocols, ask before photographing people or private spaces, and choose locally guided visits where possible." }
  ],
  photoCredits: [
    { image: "assets/images/padar.jpg", title: "Pulau Padar 1.jpg", author: "YUS JULIADI", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Pulau_Padar_1.jpg" },
    { image: "assets/images/komodo-dragon.jpg", title: "Komodo dragon at Komodo National Park.jpg", author: "Adhi Rachdian", license: "CC BY 2.0", source: "https://commons.wikimedia.org/wiki/File:Komodo_dragon_at_Komodo_National_Park.jpg" },
    { image: "assets/images/pink-beach.jpg", title: "Pink Beach, Padar Island, Komodo National Park, Indonesia (2025)", author: "Jakub Hałun", license: "CC BY 4.0", source: "https://commons.wikimedia.org/wiki/File:Pink_Beach,_Padar_Island,_Komodo_National_Park,_Indonesia,_20250822_1108_2683.jpg" },
    { image: "assets/images/kelor.jpg", title: "View from Kelor Island, Komodo National Park (2025)", author: "Jakub Hałun", license: "CC BY 4.0", source: "https://commons.wikimedia.org/wiki/File:View_from_Kelor_Island,_Komodo_National_Park,_Indonesia,_20250825_1654_3265.jpg" },
    { image: "assets/images/mirror-stone-cave.jpg", title: "Mirror Stone Cave, Flores, Indonesia (2025)", author: "Jakub Hałun", license: "CC BY 4.0", source: "https://commons.wikimedia.org/wiki/File:Mirror_Stone_Cave,_Flores,_Indonesia,_20250827_0933_3883.jpg" },
    { image: "assets/images/wae-rebo.jpg", title: "Wae Rebo village, Flores Island, Indonesia (2025)", author: "Jakub Hałun", license: "CC BY 4.0", source: "https://commons.wikimedia.org/wiki/File:Wae_Rebo_village,_Flores_Island,_Indonesia,_20250824_0628_2985.jpg" },
    { image: "assets/images/labuan-bajo-sunset.jpg", title: "Labuan Bajo Harbor, Flores, Indonesia, at sunset (2025)", author: "Jakub Hałun", license: "CC BY 4.0", source: "https://commons.wikimedia.org/wiki/File:Labuan_Bajo_Harbor,_Flores,_Indonesia,_at_sunset,_20250827_1743_3920.jpg" }
  ]
};
