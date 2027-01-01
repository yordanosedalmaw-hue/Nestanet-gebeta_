// NESIANT GEBETA — restaurant settings
const RESTAURANT = {
  whatsappNumber: '251924449087', // WhatsApp for orders and reservations (0924449087)
  email: 'kisanethagos35@gmail.com',
  currency: 'ETB'
};
const money = value => new Intl.NumberFormat('en-ET', {style:'currency',currency:'ETB',maximumFractionDigits:0}).format(value);
const translations = {
 en:{home:'Home',storyNav:'Our story',menuNav:'Menu',galleryNav:'Gallery',contactNav:'Contact',book:'Book a table',fresh:'Fresh from our kitchen',menuHeading:'Our Ethiopian food menu.',menuIntro:'Explore our dishes, salads, wraps and healthy choices. All prices are in Ethiopian birr (ETB).',allDay:'All',breakfast:'Breakfast',lunch:'Lunch',dinner:'Dinner',allDishes:'All dishes',fastingBreakfastCat:'Fasting Breakfast',lunchDinnerCat:'Lunch & Dinner',fastingLunchCat:'Fasting Lunch',hotThingsCat:'Hot Drinks',feskBreakfastCat:'Non-Fasting Breakfast',feskLunchCat:'Non-Fasting Lunch',coldDrinksCat:'Cold Drinks',menuNote:'Menu names and prices are based on the menu photos supplied. Please ask our team about ingredients and allergens.',viewOriginal:'View original menu photos',location:'Visit us in Ethiopia',hours:'Open daily · Please call for hours',contactUs:'Contact us',findUs:'Come and find us',visitHeading:'We look forward to welcoming you.',addressPlaceholder:'Ethiopia · Contact us for the exact location',phonePlaceholder:'Add your phone number',hoursTitle:'Opening hours',hoursPlaceholder:'Please contact us for current opening hours',search:'Search menu…',add:'Add to order',added:'Added',order:'Your order',empty:'Your order is waiting for something delicious.',each:'each',total:'Estimated total',name:'Your name',orderType:'Pickup or delivery',pickup:'Pickup',delivery:'Delivery',notes:'Address / notes',checkout:'Send order on WhatsApp',noResults:'No dishes found. Try another search or category.',allergy:'Please tell our team about allergies or dietary requirements.'},
 am:{home:'መነሻ',storyNav:'ስለ እኛ',menuNav:'ምግቦች',galleryNav:'ምስሎች',contactNav:'ያግኙን',book:'ቦታ ይያዙ',fresh:'ከኩሽናችን ትኩስ ምግቦች',menuHeading:'የኢትዮጵያ ምግብ ዝርዝር',menuIntro:'ምግቦቻችንን፣ ሰላጣዎችንና ጤናማ ምርጫዎችን ይመልከቱ። ዋጋዎች በብር (ETB) ናቸው።',allDay:'ሁሉም',breakfast:'ቁርስ',lunch:'ምሳ',dinner:'እራት',allDishes:'ሁሉም ምግቦች',fastingBreakfastCat:'የጾም ቁርስ',lunchDinnerCat:'ምሳና እራት',fastingLunchCat:'የጾም ምሳ',hotThingsCat:'ትኩስ ነገር',feskBreakfastCat:'ፍስክ ቁርስ',feskLunchCat:'ፍስክ ምሳ',coldDrinksCat:'ቀዝቃዛ መጠጥ',menuNote:'የምግብ ስሞችና ዋጋዎች በተሰጡት የሜኑ ፎቶዎች ላይ የተመሰረቱ ናቸው።',viewOriginal:'የመጀመሪያዎቹን የሜኑ ፎቶዎች ይመልከቱ',location:'በኢትዮጵያ ይጎብኙን',hours:'በየቀኑ ክፍት · ስለ ሰዓት ይደውሉ',contactUs:'ያግኙን',findUs:'ይጎብኙን',visitHeading:'እርስዎን ለመቀበል ደስ ይለናል።',addressPlaceholder:'ኢትዮጵያ · ትክክለኛ አድራሻ ለማግኘት ያግኙን',phonePlaceholder:'ስልክ ቁጥርዎን ያስገቡ',hoursTitle:'የሥራ ሰዓት',hoursPlaceholder:'ስለ የሥራ ሰዓት ያግኙን',search:'ምግብ ይፈልጉ…',add:'ወደ ትዕዛዝ ጨምር',added:'ተጨምሯል',order:'ትዕዛዝዎ',empty:'ትዕዛዝዎ ጣፋጭ ምግብ ይጠብቃል።',each:'እያንዳንዱ',total:'ጠቅላላ ዋጋ',name:'ስምዎ',orderType:'በቦታው መውሰድ ወይስ ማድረስ',pickup:'መውሰድ',delivery:'ማድረስ',notes:'አድራሻ / ማስታወሻ',checkout:'በዋትስአፕ ትዕዛዝ ላክ',noResults:'ምንም ምግብ አልተገኘም።',allergy:'ስለ አለርጂ ወይም የምግብ ፍላጎት ለቡድናችን ያሳውቁ።'},
 om:{home:'Fuula jalqabaa',storyNav:'Waa’ee keenya',menuNav:'Nyaata',galleryNav:'Suuraa',contactNav:'Nu qunnamaa',book:'Iddoo qabadhaa',fresh:'Nyaata mana nyaataa keenya irraa',menuHeading:'Tarree nyaata Itoophiyaa',menuIntro:'Nyaata, salaaxaa fi filannoowwan fayya qabeessa ilaalaa. Gatiin Birrii Itoophiyaatiin (ETB) dha.',allDay:'Hundaa',breakfast:'Ciree',lunch:'Laaqana',dinner:'Irbaata',allDishes:'Nyaata hunda',fastingBreakfastCat:'Ciree soomaa',lunchDinnerCat:'Laaqanaa fi irbaata',fastingLunchCat:'Laaqana soomaa',hotThingsCat:'Wantoota ho’aa',feskBreakfastCat:'Ciree foonii',feskLunchCat:'Laaqana foonii',coldDrinksCat:'Dhugaatii qabbanaa’aa',menuNote:'Maqaan nyaataa fi gatiin suuraa menuu isin ergitan irraa fudhatame. Waa’ee wantoota nyaataa fi alarjii gaafadhaa.',viewOriginal:'Suuraa menuu jalqabaa ilaalaa',location:'Itoophiyaa keessatti nu daawwadhaa',hours:'Guyyaa hunda banaa · Sa’aatii nu gaafadhaa',contactUs:'Nu qunnamaa',findUs:'Nu daawwadhaa',visitHeading:'Isin simachuun nu gammachiisa.',addressPlaceholder:'Itoophiyaa · Teessoo sirrii argachuuf nu qunnamaa',phonePlaceholder:'Lakkoofsa bilbilaa galchaa',hoursTitle:'Sa’aatii hojii',hoursPlaceholder:'Sa’aatii hojii keenya nu gaafadhaa',search:'Nyaata barbaadaa…',add:'Ajaja irratti dabali',added:'Dabalameera',order:'Ajaja keessan',empty:'Ajajni keessan nyaata mi’aawaa eegaa jira.',each:'tokkoon',total:'Waliigala',name:'Maqaa keessan',orderType:'Fudhachuu moo geessuu',pickup:'Fudhachuu',delivery:'Geessuu',notes:'Teessoo / yaada',checkout:'Ajaja WhatsApp irratti ergaa',noResults:'Nyaanni hin argamne. Jecha biraa barbaadaa.',allergy:'Waa’ee alarjii ykn fedhii nyaataa garee keenyaaf himaa.'},
 ti:{home:'መበገሲ',storyNav:'ብዛዕባና',menuNav:'ምግቢ',galleryNav:'ስእሊ',contactNav:'ርኸቡና',book:'ቦታ ይሓዙ',fresh:'ካብ ኩሽናና ዝተዳለወ',menuHeading:'ዝርዝር ኢትዮጵያዊ ምግቢ',menuIntro:'ምግብና፣ ሰላጣን ጥዕናዊ ምርጫታትን ርኣዩ። ዋጋታት ብብር (ETB) እዮም።',allDay:'ኩሉ',breakfast:'ቁርሲ',lunch:'ምሳሕ',dinner:'ድራር',allDishes:'ኩሉ ምግቢ',fastingBreakfastCat:'ናይ ጾም ቁርሲ',lunchDinnerCat:'ምሳሕን ድራርን',fastingLunchCat:'ናይ ጾም ምሳ',hotThingsCat:'ውዑይ ነገር',feskBreakfastCat:'ፍስክ ቁርሲ',feskLunchCat:'ፍስክ ምሳ',coldDrinksCat:'ዝሑል መስተ',menuNote:'ስማትን ዋጋታትን ካብቲ ዝተላእከ ስእሊ ሜኑ ዝተወሰዱ እዮም።',viewOriginal:'ናይ መጀመርታ ስእሊ ሜኑ ርኣዩ',location:'ኣብ ኢትዮጵያ ብደሓን ምጹ',hours:'ኩሉ መዓልቲ ክፉት · ሰዓት ሕተቱ',contactUs:'ርኸቡና',findUs:'ብደሓን ምጹ',visitHeading:'ክንቅበለኩም ባህ ይብለና።',addressPlaceholder:'ኢትዮጵያ · ትኽክለኛ ኣድራሻ ንምርካብ ርኸቡና',phonePlaceholder:'ቁጽሪ ተሌፎን ኣእትዉ',hoursTitle:'ሰዓታት ስራሕ',hoursPlaceholder:'ሰዓታት ስራሕ ሕተቱ',search:'ምግቢ ድለዩ…',add:'ናብ ትእዛዝ ወስኹ',added:'ተወሲኹ',order:'ትእዛዝኩም',empty:'ትእዛዝኩም ጥዑም ምግቢ ይጽበ።',each:'ነፍሲ ወከፍ',total:'ጠቕላላ',name:'ስምኩም',orderType:'ምውሳድ ወይ ምብጻሕ',pickup:'ምውሳድ',delivery:'ምብጻሕ',notes:'ኣድራሻ / መዘኻኸሪ',checkout:'ብWhatsApp ትእዛዝ ስደዱ',noResults:'ምግቢ ኣይተረኽበን።',allergy:'ብዛዕባ ኣለርጂ ወይ ናይ ምግቢ ድሌት ንገሩና።'}
};
const dishes = [
 {
  "id": "genfo",
  "cat": "fasting-breakfast",
  "meal": "breakfast",
  "price": 330,
  "img": "assets/foods/genfo.jfif",
  "en": "Genfo",
  "am": "ገንፎ",
  "om": "Genfoo",
  "ti": "ገንፎ",
  "note": ""
 },
 {
  "id": "chechebsa",
  "cat": "fasting-breakfast",
  "meal": "breakfast",
  "price": 330,
  "img": "assets/foods/chechebsa.jfif",
  "en": "Chechebsa",
  "am": "ጨጨብሳ",
  "om": "Chechebsaa",
  "ti": "ጨጨብሳ",
  "note": ""
 },
 {
  "id": "vegetable-shawarma",
  "cat": "fasting-breakfast",
  "meal": "lunch dinner",
  "price": 400,
  "img": "assets/foods/vegetable-shawarma.jfif",
  "en": "Vegetable shawarma",
  "am": "የአትክልት ሻዋርማ",
  "om": "Shawarma kuduraa",
  "ti": "ሻዋርማ ኣሕምልቲ",
  "note": ""
 },
 {
  "id": "avocado-sandwich",
  "cat": "fasting-breakfast",
  "meal": "breakfast lunch",
  "price": 400,
  "img": "assets/foods/avocado-sandwich.webp",
  "en": "Avocado sandwich",
  "am": "አቮካዶ ሳንድዊች",
  "om": "Sandwiichii avokaadoo",
  "ti": "ሳንድዊች ኣቮካዶ",
  "note": ""
 },
 {
  "id": "special-avocado",
  "cat": "fasting-breakfast",
  "meal": "lunch dinner",
  "price": 600,
  "img": "assets/foods/ethiopian-food-image-064.jfif",
  "en": "Special avocado",
  "am": "ስፔሻል አቮካዶ",
  "om": "Avokaadoo addaa",
  "ti": "ፍሉይ ኣቮካዶ",
  "note": "With tomato, firfir and bread"
 },
 {
  "id": "oats",
  "cat": "fasting-breakfast",
  "meal": "breakfast",
  "price": 500,
  "img": "assets/foods/chechebsa.jfif",
  "en": "Oats",
  "am": "ኦትስ",
  "om": "Ootsii",
  "ti": "ኦትስ",
  "note": ""
 },
 {
  "id": "fasting-firfir",
  "cat": "fasting-breakfast",
  "meal": "breakfast lunch",
  "price": 300,
  "img": "assets/foods/fatta.jpg",
  "en": "Fasting fata",
  "am": "የጾም ፋታ",
  "om": "Firfir soomaa",
  "ti": "ናይ ጾም ፍርፍር",
  "note": ""
 },
 {
  "id": "special-firfir",
  "cat": "fasting-breakfast",
  "meal": "breakfast lunch",
  "price": 350,
  "img": "assets/foods/firfir-1.jfif",
  "en": "Special fata",
  "am": "ስፔሻል ፋታ",
  "om": "Firfir addaa",
  "ti": "ፍሉይ ፍርፍር",
  "note": ""
 },
 {
  "id": "seed-shiro-combo",
  "cat": "lunch-dinner",
  "meal": "lunch dinner",
  "price": 850,
  "img": "assets/foods/seed-shiro-combo.jfif",
  "en": "Seed & shiro combo",
  "am": "የተልባ፣ ኑግ፣ ሰላጣ፣ ማካሮኒና ሽሮ ኮምቦ",
  "om": "Walitti makaa sanyii, salaaxaa, makaroonii fi shiroo",
  "ti": "ኮምቦ ተልባ፣ ኑግ፣ ሰላጣ፣ ማካሮኒን ሽሮን",
  "note": "Flaxseed, Niger seed, salad, macaroni and shiro"
 },
 {
  "id": "lentil-pasta-combo",
  "cat": "lunch-dinner",
  "meal": "lunch dinner",
  "price": 750,
  "img": "assets/foods/lentil-pasta-combo.jfif",
  "en": "Lentil & pasta combo",
  "am": "የምስርና ፓስታ ኮምቦ",
  "om": "Walitti makaa misiraa fi paastaa",
  "ti": "ኮምቦ ምስርን ፓስታን",
  "note": "Lentils, pasta, firfir and shiro"
 },
 {
  "id": "agelgil-traditional-platter-2-people",
  "cat": "lunch-dinner",
  "meal": "lunch dinner",
  "price": 600,
  "img": "assets/foods/agelgil-traditional-platter-2-people.jfif",
  "en": "Agelgil traditional platter (2 people)",
  "am": "አገልግል (ለ2 ሰው)",
  "om": "Agelgil namoota 2f",
  "ti": "ኣገልግል (ን2 ሰባት)",
  "note": ""
 },
 {
  "id": "agelgil-traditional-platter-4-people",
  "cat": "lunch-dinner",
  "meal": "lunch dinner",
  "price": 1100,
  "img": "assets/foods/agelgil-traditional-platter-4-people.jfif",
  "en": "Agelgil traditional platter (4 people)",
  "am": "አገልግል (ለ4 ሰው)",
  "om": "Agelgil namoota 4f",
  "ti": "ኣገልግል (ን4 ሰባት)",
  "note": ""
 },
 {
  "id": "dirkosh-dried-injera",
  "cat": "lunch-dinner",
  "meal": "lunch dinner",
  "price": 400,
  "img": "assets/foods/ethiopian-food-image-058.jfif",
  "en": "Dirkosh (dried injera)",
  "am": "ድርቆሽ",
  "om": "Dirkosh (injeraa gogaa)",
  "ti": "ድርቆሽ",
  "note": ""
 },
 {
  "id": "tegabino",
  "cat": "fasting-lunch",
  "meal": "lunch dinner",
  "price": 400,
  "img": "assets/foods/tegabino.jpg",
  "en": "Tegabino",
  "am": "ተጋቢኖ",
  "om": "Tegabinoo",
  "ti": "ተጋቢኖ",
  "note": ""
 },
 {
  "id": "shiro",
  "cat": "fasting-lunch",
  "meal": "lunch dinner",
  "price": 330,
  "img": "assets/foods/shiro.jpg",
  "en": "Shiro",
  "am": "ሽሮ",
  "om": "Shiroo",
  "ti": "ሽሮ",
  "note": ""
 },
 {
  "id": "firfir-regular",
  "cat": "fasting-lunch",
  "meal": "lunch dinner",
  "price": 330,
  "img": "assets/foods/firfir-1.jfif",
  "en": "Firfir (regular)",
  "am": "ፍርፍር",
  "om": "Firfir",
  "ti": "ፍርፍር",
  "note": ""
 },
 {
  "id": "salad",
  "cat": "fasting-lunch",
  "meal": "lunch dinner",
  "price": 350,
  "img": "assets/foods/salad.jfif",
  "en": "Salad",
  "am": "ሰላጣ",
  "om": "Salaaxaa",
  "ti": "ሰላጣ",
  "note": ""
 },
 {
  "id": "potato-stew",
  "cat": "fasting-lunch",
  "meal": "lunch dinner",
  "price": 330,
  "img": "assets/foods/ethiopian-food-image-055.jfif",
  "en": "Potato balicha with red sauce",
  "am": "ድንች ባልጫና በቀይ",
  "om": "Maraqaa boqqolloo",
  "ti": "ወጢ ድንሽ",
  "note": ""
 },
 {
  "id": "potato-firfir",
  "cat": "fasting-lunch",
  "meal": "lunch dinner",
  "price": 400,
  "img": "assets/foods/ethiopian-food-image-041.jfif",
  "en": "Tomato leb-leb qurt",
  "am": "ቲማቲም ለብለብ ቁርጥ",
  "om": "Firfir boqqolloo",
  "ti": "ፍርፍር ድንሽ",
  "note": ""
 },
 {
  "id": "telba-flaxseed-stew-firfir",
  "cat": "fasting-lunch",
  "meal": "lunch dinner",
  "price": 400,
  "img": "assets/foods/telba-flaxseed-stew.jfif",
  "en": "Telba stew / fitfit",
  "am": "ተልባ ወጥ/ፍትፍት",
  "om": "Maraqaa / firfir talbaa",
  "ti": "ወጢ / ፍርፍር ተልባ",
  "note": ""
 },
 {
  "id": "lufa",
  "cat": "fasting-lunch",
  "meal": "lunch dinner",
  "price": 400,
  "img": "assets/foods/ethiopian-food-image-045.jfif",
  "en": "Lufa",
  "am": "ሉፋ",
  "om": "Lufaa",
  "ti": "ሉፋ",
  "note": ""
 },
 {
  "id": "misir-lentils",
  "cat": "fasting-lunch",
  "meal": "lunch dinner",
  "price": 330,
  "img": "assets/foods/misir.jfif",
  "en": "Misir balicha with red sauce",
  "am": "ምስር ባልጫ በቀይ",
  "om": "Misira",
  "ti": "ምስር",
  "note": ""
 },
 {
  "id": "cabbage-tikil-gomen",
  "cat": "fasting-lunch",
  "meal": "lunch dinner",
  "price": 400,
  "img": "assets/foods/tikil-gomen.jfif",
  "en": "Cabbage (Tikil Gomen)",
  "am": "ጥቅል ጎመን",
  "om": "Tikil gomen",
  "ti": "ቲኪል ጎመን",
  "note": ""
 },
 {
  "id": "beyaynetu-assorted-platter",
  "cat": "lunch-dinner",
  "meal": "lunch dinner",
  "price": 400,
  "img": "assets/foods/beyaynetu.jpg",
  "en": "Beyaynetu (assorted platter)",
  "am": "በያይነቱ",
  "om": "Beyaynetuu",
  "ti": "በያይነቱ",
  "note": "Half fasting portion: 300 ETB"
 },
 {
  "id": "half-fasting-beyaynetu",
  "cat": "fasting-lunch",
  "meal": "lunch dinner",
  "price": 300,
  "img": "assets/foods/ethiopian-food-image-031.jfif",
  "en": "Half hilbet",
  "am": "ግማሽ ህልበት",
  "om": "Beyaynetuu soomaa walakkaa",
  "ti": "ፍርቂ ናይ ጾም በያይነቱ",
  "note": ""
 },
 {
  "id": "sharing-combo-for-2",
  "cat": "fasting-lunch",
  "meal": "lunch dinner",
  "price": 800,
  "img": "assets/foods/fasting-combo.jpg",
  "en": "Fasting shefnfin for 2: pasta firfir and timtim qurt",
  "am": "ሸፍንፍን የፆም ለ 2 ሰው ፐስታ ፍርፍር, ቲምቲም ቁርጥ",
  "om": "Walitti makaa namoota 2f",
  "ti": "ኮምቦ ን2 ሰባት",
  "note": "Pasta, firfir, tomato and salad"
 },
 {
  "id": "healthy-bowl",
  "cat": "fasting-lunch",
  "meal": "lunch dinner",
  "price": 500,
  "img": "assets/foods/healthy-food-special.jpg",
  "en": "Healthy food",
  "am": "ጤናማ ምግብ",
  "om": "Saanii fayya qabeessa",
  "ti": "ጥዕናዊ ቦውል",
  "note": "Avocado, rice, salad, tomato and fava beans"
 },
 {
  "id": "fava-bean-stew",
  "cat": "fasting-lunch",
  "meal": "lunch dinner",
  "price": 500,
  "img": "assets/foods/ethiopian-food-image-054.jfif",
  "en": "Fava bean stew",
  "am": "የባቄላ ወጥ",
  "om": "Maraqaa baaqelaa",
  "ti": "ወጢ ባቄላ",
  "note": ""
 },
 {
  "id": "cooked-vegetables",
  "cat": "fasting-lunch",
  "meal": "lunch dinner",
  "price": 400,
  "img": "assets/foods/ethiopian-food-image-052.jfif",
  "en": "Cooked vegetables",
  "am": "የበሰሉ አትክልቶች",
  "om": "Kuduraa bilcheeffame",
  "ti": "ዝተበሰሉ ኣሕምልቲ",
  "note": ""
 },
 {
  "id": "gomen-potato",
  "cat": "fasting-lunch",
  "meal": "lunch dinner",
  "price": 400,
  "img": "assets/foods/gomen-potato.jfif",
  "en": "Gomen & potato",
  "am": "ጎመንና ድንች",
  "om": "Gomenii fi boqqolloo",
  "ti": "ጎመንን ድንሽን",
  "note": ""
 },
 {
  "id": "lufa-firfir",
  "cat": "fasting-lunch",
  "meal": "lunch dinner",
  "price": 400,
  "img": "assets/foods/ethiopian-food-image-053.jfif",
  "en": "Cooked sunflower fitfit",
  "am": "የበሰለ ሱፍ ፍትፍት",
  "om": "Firfir lufaa",
  "ti": "ፍርፍር ሉፋ",
  "note": ""
 },
 {
  "id": "special-shiro",
  "cat": "lunch-dinner",
  "meal": "lunch dinner",
  "price": 400,
  "img": "assets/foods/shiro.jpg",
  "en": "Special shiro",
  "am": "ስፔሻል ሽሮ",
  "om": "Shiroo addaa",
  "ti": "ፍሉይ ሽሮ",
  "note": ""
 },
 {
  "id": "protein-mix",
  "cat": "fesk-breakfast",
  "meal": "breakfast lunch",
  "price": 700,
  "img": "assets/foods/protein-mix-new.jpg",
  "en": "Protein mix",
  "am": "ፕሮቲን ሚክስ",
  "om": "Makaa pirootiinii",
  "ti": "ምትሕውዋስ ፕሮቲን",
  "note": "Boiled egg, avocado, corn and tomato"
 },
 {
  "id": "egg-firfir",
  "cat": "fesk-breakfast",
  "meal": "breakfast lunch",
  "price": 350,
  "img": "assets/foods/ethiopian-food-image-050.jfif",
  "en": "Egg firfir",
  "am": "እንቁላል ፍርፍር",
  "om": "Firfir hanqaaquu",
  "ti": "ፍርፍር እንቋቑሖ",
  "note": ""
 },
 {
  "id": "special-egg",
  "cat": "fesk-breakfast",
  "meal": "breakfast lunch",
  "price": 500,
  "img": "assets/foods/ethiopian-food-image-049.jfif",
  "en": "Special egg",
  "am": "ስፔሻል እንቁላል",
  "om": "Hanqaaquu addaa",
  "ti": "ፍሉይ እንቋቑሖ",
  "note": "Egg, avocado, herbs and vegetables"
 },
 {
  "id": "egg-sils",
  "cat": "fesk-breakfast",
  "meal": "breakfast lunch",
  "price": 350,
  "img": "assets/foods/ethiopian-food-image-049.jfif",
  "en": "Egg sils",
  "am": "እንቁላል ስልስ",
  "om": "Silsii hanqaaquu",
  "ti": "ስልስ እንቋቑሖ",
  "note": ""
 },
 {
  "id": "chicken-wrap",
  "cat": "fesk-breakfast",
  "meal": "lunch dinner",
  "price": 800,
  "img": "assets/foods/vegetable-shawarma.jfif",
  "en": "Chicken wrap",
  "am": "ቺክን ራፕ",
  "om": "Raappii lukkuu",
  "ti": "ራፕ ደርሆ",
  "note": ""
 },
 {
  "id": "special-ful-with-bread",
  "cat": "fesk-breakfast",
  "meal": "breakfast lunch",
  "price": 400,
  "img": "assets/foods/ethiopian-food-image-065.jfif",
  "en": "Special ful haj",
  "am": "ስፔሻል ፉል ሀጅ",
  "om": "Ful addaa daabboo waliin",
  "ti": "ፍሉይ ፉል ምስ ባኒ",
  "note": ""
 },
 {
  "id": "sils-with-egg",
  "cat": "fesk-breakfast",
  "meal": "breakfast lunch",
  "price": 350,
  "img": "assets/foods/ethiopian-food-image-049.jfif",
  "en": "Sils with egg",
  "am": "ስልስ ከእንቁላል ጋር",
  "om": "Silsii hanqaaquu waliin",
  "ti": "ስልስ ምስ እንቋቑሖ",
  "note": ""
 },
 {
  "id": "shiro-with-kibbeh",
  "cat": "fesk-lunch",
  "meal": "lunch dinner",
  "price": 400,
  "img": "assets/foods/shiro.jpg",
  "en": "Shiro with kibbeh",
  "am": "ሽሮ በቅቤ",
  "om": "Shiroo dhadhaa itituun",
  "ti": "ሽሮ ብቕቤ",
  "note": ""
 },
 {
  "id": "bozena",
  "cat": "fesk-lunch",
  "meal": "lunch dinner",
  "price": 500,
  "img": "assets/foods/ethiopian-food-image-048.jfif",
  "en": "Bozena",
  "am": "ቦዘና",
  "om": "Bozenaa",
  "ti": "ቦዘና",
  "note": ""
 },
 {
  "id": "betegna",
  "cat": "fesk-lunch",
  "meal": "lunch dinner",
  "price": 700,
  "img": "assets/foods/ethiopian-food-image-048.jfif",
  "en": "Betegna",
  "am": "ቤተኛ",
  "om": "Betegna",
  "ti": "በጠኝ",
  "note": ""
 },
 {
  "id": "chopped-tibs",
  "cat": "fesk-lunch",
  "meal": "lunch dinner",
  "price": 700,
  "img": "assets/foods/ethiopian-food-image-061.jfif",
  "en": "Chopped tibs",
  "am": "ጥብስ ተፈርስ",
  "om": "Tibs ciccitaa",
  "ti": "ጥብስ ተፈርስ",
  "note": ""
 },
 {
  "id": "special-dulet",
  "cat": "fesk-lunch",
  "meal": "lunch dinner",
  "price": 1000,
  "img": "assets/foods/ethiopian-food-image-037.jfif",
  "en": "Special dulet",
  "am": "ስፔሻል ዱለት",
  "om": "Dulet addaa",
  "ti": "ፍሉይ ዱለት",
  "note": ""
 },
 {
  "id": "quanta-firfir",
  "cat": "fesk-lunch",
  "meal": "lunch dinner",
  "price": 550,
  "img": "assets/foods/ethiopian-food-image-044.jfif",
  "en": "Quanta firfir",
  "am": "ቋንጣ ፍርፍር",
  "om": "Firfir quntaa",
  "ti": "ፍርፍር ቋንጣ",
  "note": "Dried beef firfir"
 },
 {
  "id": "special-quanta-firfir-for-2",
  "cat": "fesk-lunch",
  "meal": "lunch dinner",
  "price": 1100,
  "img": "assets/foods/ethiopian-food-image-036.jfif",
  "en": "Special quanta firfir (for 2)",
  "am": "ስፔሻል ቋንጣ ፍርፍር (ለ2)",
  "om": "Firfir quntaa addaa (namoota 2f)",
  "ti": "ፍሉይ ፍርፍር ቋንጣ (ን2)",
  "note": ""
 },
 {
  "id": "fasting-healthy-food",
  "cat": "fesk-lunch",
  "meal": "lunch dinner",
  "price": 600,
  "img": "assets/foods/ethiopian-food-image-052.jfif",
  "en": "Non-fasting healthy food",
  "am": "የፍስክ ጤናማ ምግብ",
  "om": "Nyaata soomaa fayya qabeessa",
  "ti": "ጥዕናዊ ናይ ጾም ምግቢ",
  "note": ""
 },
 {
  "id": "kitfo",
  "cat": "fesk-lunch",
  "meal": "lunch dinner",
  "price": 1500,
  "img": "assets/foods/ethiopian-food-image-051.jfif",
  "en": "Kitfo",
  "am": "ክትፎ",
  "om": "Kitfoo",
  "ti": "ክትፎ",
  "note": "Minced seasoned beef"
 },
 {
  "id": "netsanet-special",
  "cat": "fesk-lunch",
  "meal": "lunch dinner",
  "price": 2500,
  "img": "assets/foods/hulu-ayikribign.jpg",
  "en": "Netsanet special",
  "am": "ነጻነት ስፔሻል",
  "om": "Netsanet addaa",
  "ti": "ነጻነት ፍሉይ",
  "note": ""
 },
 {
  "id": "suba-with-kitfo",
  "cat": "fesk-lunch",
  "meal": "lunch dinner",
  "price": 800,
  "img": "assets/foods/ethiopian-food-image-045.jfif",
  "en": "Bula with kitfo",
  "am": "ቡላ ከክትፎ ጋር",
  "om": "Subaa kitfoo waliin",
  "ti": "ሱባ ምስ ክትፎ",
  "note": ""
 },
 {
  "id": "firfir-with-kibbeh",
  "cat": "fesk-lunch",
  "meal": "lunch dinner",
  "price": 400,
  "img": "assets/foods/firfir-1.jfif",
  "en": "Firfir with kibbeh",
  "am": "ፍርፍር በቅቤ",
  "om": "Firfir dhadhaa itituun",
  "ti": "ፍርፍር ብቕቤ",
  "note": ""
 },
 {
  "id": "dirkosh-with-meat",
  "cat": "fesk-lunch",
  "meal": "lunch dinner",
  "price": 600,
  "img": "assets/foods/ethiopian-food-image-058.jfif",
  "en": "Dirkosh with meat",
  "am": "ድርቆሽ በስጋ",
  "om": "Dirkosh fooniin",
  "ti": "ድርቆሽ ብስጋ",
  "note": ""
 },
 {
  "id": "dirkosh-with-quanta",
  "cat": "fesk-lunch",
  "meal": "lunch dinner",
  "price": 650,
  "img": "assets/foods/ethiopian-food-image-058.jfif",
  "en": "Dirkosh with quanta",
  "am": "ድርቆሽ በቋንጣ",
  "om": "Dirkosh quntaan",
  "ti": "ድርቆሽ ብቋንጣ",
  "note": ""
 },
 {
  "id": "tibs",
  "cat": "fesk-lunch",
  "meal": "lunch dinner",
  "price": 700,
  "img": "assets/foods/ethiopian-food-image-063.jfif",
  "en": "Tibs",
  "am": "ጥብስ",
  "om": "Tibs",
  "ti": "ጥብስ",
  "note": "Fried beef"
 },
 {
  "id": "kikil",
  "cat": "fesk-lunch",
  "meal": "lunch dinner",
  "price": 700,
  "img": "assets/foods/ethiopian-food-image-042.jfif",
  "en": "Kikil",
  "am": "ቅቅል",
  "om": "Kikil",
  "ti": "ቅቅል",
  "note": "Meat soup / stew"
 },
 {
  "id": "kecheche-kakaka",
  "cat": "fesk-lunch",
  "meal": "lunch dinner",
  "price": 700,
  "img": "assets/foods/ethiopian-food-image-063.jfif",
  "en": "Non-fasting hafhaf",
  "am": "የፍስክ ሃፍሃፍ",
  "om": "Kecheche / Kakaka",
  "ti": "ቀጭቀጭ / ካካካ",
  "note": "Dish name transcribed from supplied list"
 },
 {
  "id": "dulet",
  "cat": "fesk-lunch",
  "meal": "lunch dinner",
  "price": 500,
  "img": "assets/foods/ethiopian-food-image-056.jfif",
  "en": "Dulet",
  "am": "ዱለት",
  "om": "Dulet",
  "ti": "ዱለት",
  "note": ""
 },
 {
  "id": "tibs-firfir",
  "cat": "fesk-lunch",
  "meal": "lunch dinner",
  "price": 500,
  "img": "assets/foods/ethiopian-food-image-062.jfif",
  "en": "Tibs firfir",
  "am": "ጥብስ ፍርፍር",
  "om": "Tibs firfir",
  "ti": "ጥብስ ፍርፍር",
  "note": ""
 },
 {
  "id": "cornis-cornish-hen",
  "cat": "fesk-lunch",
  "meal": "lunch dinner",
  "price": 700,
  "img": "assets/foods/cornis.jpg",
  "en": "Cornis (Cornish hen)",
  "am": "ኮርኒስ",
  "om": "Cornis",
  "ti": "ኮርኒስ",
  "note": ""
 },
 {
  "id": "mahberawi-combo-platter",
  "cat": "fesk-lunch",
  "meal": "lunch dinner",
  "price": 1300,
  "img": "assets/foods/agelgil-traditional-platter-4-people.jfif",
  "en": "Mahberawi combo platter",
  "am": "ማህበራዊ",
  "om": "Mahberawii",
  "ti": "ማህበራዊ",
  "note": ""
 },
 {
  "id": "kunbo-combo-platter",
  "cat": "fesk-lunch",
  "meal": "lunch dinner",
  "price": 1300,
  "img": "assets/foods/mahberawi-combo-platter.png",
  "en": "Non-fasting combo",
  "am": "የፍስክ ኮንቦ",
  "om": "Kunboo",
  "ti": "ኩንቦ",
  "note": ""
 },
 {
  "id": "full-agelgil-platter",
  "cat": "fesk-lunch",
  "meal": "lunch dinner",
  "price": 1500,
  "img": "assets/foods/ethiopian-food-image-033.jfif",
  "en": "Full non-fasting agelgil platter",
  "am": "የፍስክ ሙሉ አገልግል",
  "om": "Agelgil guutuu",
  "ti": "ምሉእ ኣገልግል",
  "note": ""
 },
 {
  "id": "half-agelgil-platter",
  "cat": "fesk-lunch",
  "meal": "lunch dinner",
  "price": 900,
  "img": "assets/foods/ethiopian-food-image-059.jfif",
  "en": "Half non-fasting agelgil platter",
  "am": "የፍስክ ግማሽ አገልግል",
  "om": "Agelgil walakkaa",
  "ti": "ፍርቂ ኣገልግል",
  "note": ""
 },
 {
  "id": "shekla-wat",
  "cat": "fesk-lunch",
  "meal": "lunch dinner",
  "price": 650,
  "img": "assets/foods/ethiopian-food-image-041.jfif",
  "en": "Shekla wat",
  "am": "ሸክላ ወጥ",
  "om": "Maraqaa sheklaa",
  "ti": "ወጢ ሸክላ",
  "note": "Clay-pot stew"
 },
 {
  "id": "key-wat",
  "cat": "fesk-lunch",
  "meal": "lunch dinner",
  "price": 600,
  "img": "assets/foods/red-wot.jpg",
  "en": "Key wat",
  "am": "ቀይ ወጥ",
  "om": "Maraqaa diimaa",
  "ti": "ቀይ ወጥ",
  "note": "Spicy red stew"
 },
 {
  "id": "shefnfin-for-2",
  "cat": "fesk-lunch",
  "meal": "lunch dinner",
  "price": 1000,
  "img": "assets/foods/agelgil-traditional-platter-2-people.jfif",
  "en": "Shefnfin (for 2)",
  "am": "ሸፍንፊን (ለ2)",
  "om": "Shefnfin (namoota 2f)",
  "ti": "ሸፍንፊን (ን2)",
  "note": ""
 },
 {
  "id": "kurt-tibs",
  "cat": "fesk-lunch",
  "meal": "lunch dinner",
  "price": 600,
  "img": "assets/foods/kenubish.jpg",
  "en": "Kenubish (shiro ayib)",
  "am": "ቀኑብሽ (ሸሮ አይብ)",
  "om": "Kurt tibs",
  "ti": "ቁርጥ ጥብስ",
  "note": ""
 },
 {
  "id": "special-adeb",
  "cat": "fesk-lunch",
  "meal": "lunch dinner",
  "price": 500,
  "img": "assets/foods/ethiopian-food-image-045.jfif",
  "en": "Special ayib",
  "am": "ስፔሻል አይብ",
  "om": "Adeb addaa",
  "ti": "ፍሉይ ኣደብ",
  "note": ""
 },
 {
  "id": "kintibtib",
  "cat": "fesk-lunch",
  "meal": "lunch dinner",
  "price": 330,
  "img": "assets/foods/ethiopian-food-image-061.jfif",
  "en": "Kentibtib",
  "am": "ቀንጥብጣብ",
  "om": "Kintibtib",
  "ti": "ክንትብጥብ",
  "note": ""
 },
 {
  "id": "coffee-buna-hot",
  "cat": "hot-things",
  "meal": "breakfast lunch dinner",
  "price": 70,
  "img": "assets/foods/ethiopian-food-image-046.jfif",
  "en": "Coffee (Buna) — hot",
  "am": "ቡና",
  "om": "Buna",
  "ti": "ቡን",
  "note": "Hot coffee"
 },
 {
  "id": "milk-peanut-drink",
  "cat": "hot-things",
  "meal": "breakfast lunch dinner",
  "price": 80,
  "img": "assets/foods/milk-peanut-drink.jfif",
  "en": "Milk / peanut drink",
  "am": "ወተት / ለውዝ መጠጥ",
  "om": "Aannan / dhugaatii boqqolloo lafaa",
  "ti": "ጸባ / መስተ ለውዝ",
  "note": ""
 },
 {
  "id": "spris-hot",
  "cat": "hot-things",
  "meal": "breakfast lunch dinner",
  "price": 90,
  "img": "assets/foods/spris-hot.jfif",
  "en": "Spris — hot",
  "am": "ስፕሪስ",
  "om": "Spris",
  "ti": "ስፕሪስ",
  "note": ""
 },
 {
  "id": "tea",
  "cat": "hot-things",
  "meal": "breakfast lunch dinner",
  "price": 40,
  "img": "assets/foods/tea.jfif",
  "en": "Tea",
  "am": "ሻይ",
  "om": "Shaayii",
  "ti": "ሻሂ",
  "note": ""
 },
 {
  "id": "kesher",
  "cat": "hot-things",
  "meal": "breakfast lunch dinner",
  "price": 40,
  "img": "assets/foods/coffee-cold-beverage.jfif",
  "en": "Kesher",
  "am": "ቀሽር",
  "om": "Kesher",
  "ti": "ቀሽር",
  "note": ""
 },
 {
  "id": "tella",
  "cat": "hot-things",
  "meal": "breakfast lunch dinner",
  "price": 40,
  "img": "assets/foods/coffee-cold-beverage.jfif",
  "en": "Tosny",
  "am": "ጦስኝ",
  "om": "Tella",
  "ti": "ጠላ",
  "note": ""
 },
 {
  "id": "telba-juice",
  "cat": "cold-drinks",
  "meal": "breakfast lunch dinner",
  "price": 200,
  "img": "assets/foods/telba-juice.jfif",
  "en": "Telba juice",
  "am": "የተልባ ጁስ",
  "om": "Cuunfaa talbaa",
  "ti": "ጁስ ተልባ",
  "note": "Flaxseed juice"
 },
 {
  "id": "suf-juice",
  "cat": "cold-drinks",
  "meal": "breakfast lunch dinner",
  "price": 200,
  "img": "assets/foods/ethiopian-food-image-053.jfif",
  "en": "Suf juice",
  "am": "የሱፍ ጁስ",
  "om": "Cuunfaa suufii",
  "ti": "ጁስ ሱፍ",
  "note": "Sunflower seed juice"
 },
 {
  "id": "telba-with-milk-juice",
  "cat": "cold-drinks",
  "meal": "breakfast lunch dinner",
  "price": 250,
  "img": "assets/foods/telba-with-milk-juice.jfif",
  "en": "Telba with milk juice",
  "am": "ተልባ ከወተት ጋር",
  "om": "Talbaa aannan waliin",
  "ti": "ተልባ ምስ ጸባ",
  "note": ""
 },
 {
  "id": "spris-cold",
  "cat": "cold-drinks",
  "meal": "breakfast lunch dinner",
  "price": 230,
  "img": "assets/foods/coffee-cold-beverage.jfif",
  "en": "Spris — cold",
  "am": "ስፕሪስ",
  "om": "Spris",
  "ti": "ስፕሪስ",
  "note": "Layered juice"
 },
 {
  "id": "coffee-cold-beverage",
  "cat": "cold-drinks",
  "meal": "breakfast lunch dinner",
  "price": 140,
  "img": "assets/foods/coffee-cold-beverage.jfif",
  "en": "Coffee — cold beverage",
  "am": "ቡና (መጠጥ)",
  "om": "Buna",
  "ti": "ቡን",
  "note": ""
 },
 {
  "id": "heineken",
  "cat": "cold-drinks",
  "meal": "breakfast lunch dinner",
  "price": 180,
  "img": "assets/foods/heineken.jfif",
  "en": "Heineken",
  "am": "ሄኒከን",
  "om": "Heineken",
  "ti": "ሄኒከን",
  "note": ""
 },
 {
  "id": "raya",
  "cat": "cold-drinks",
  "meal": "breakfast lunch dinner",
  "price": 180,
  "img": "assets/foods/raya.jfif",
  "en": "Raya",
  "am": "ራያ",
  "om": "Raya",
  "ti": "ራያ",
  "note": ""
 },
 {
  "id": "soft-drink-soda",
  "cat": "cold-drinks",
  "meal": "breakfast lunch dinner",
  "price": 80,
  "img": "assets/foods/soft-drink-soda.jfif",
  "en": "Soft drink / soda",
  "am": "ለስላሳ",
  "om": "Dhugaatii laafaa",
  "ti": "ለስላሳ",
  "note": ""
 },
 {
  "id": "water-2l",
  "cat": "cold-drinks",
  "meal": "breakfast lunch dinner",
  "price": 80,
  "img": "assets/foods/water-2l.jfif",
  "en": "Water (2L)",
  "am": "ውሃ (2 ሊትር)",
  "om": "Bishaan (2L)",
  "ti": "ማይ (2L)",
  "note": ""
 },
 {
  "id": "water-1l",
  "cat": "cold-drinks",
  "meal": "breakfast lunch dinner",
  "price": 70,
  "img": "assets/foods/water-1l.jfif",
  "en": "Water (1L)",
  "am": "ውሃ (1 ሊትር)",
  "om": "Bishaan (1L)",
  "ti": "ማይ (1L)",
  "note": ""
 },
 {
  "id": "water-0-5l",
  "cat": "cold-drinks",
  "meal": "breakfast lunch dinner",
  "price": 50,
  "img": "assets/foods/water-1l.jfif",
  "en": "Water (0.5L)",
  "am": "ውሃ (0.5 ሊትር)",
  "om": "Bishaan (0.5L)",
  "ti": "ማይ (0.5L)",
  "note": ""
 },
 {
  "id": "gomen",
  "cat": "lunch-dinner",
  "meal": "lunch dinner",
  "price": 400,
  "img": "assets/foods/gomen.jpg",
  "en": "Gomen",
  "am": "ጎመን",
  "om": "Gomen",
  "ti": "ጎመን",
  "note": ""
 },
 {
  "id": "ful-haj",
  "cat": "fasting-breakfast",
  "meal": "breakfast",
  "price": 330,
  "img": "assets/foods/ethiopian-food-image-065.jfif",
  "en": "Ful Haj",
  "am": "ፉል ሀጅ",
  "om": "Ful Haj",
  "ti": "ፉል ሀጅ",
  "note": ""
 },
 {
  "id": "ful",
  "cat": "fasting-breakfast",
  "meal": "breakfast",
  "price": 330,
  "img": "assets/foods/ethiopian-food-image-065.jfif",
  "en": "Ful",
  "am": "ፉል",
  "om": "Ful",
  "ti": "ፉል",
  "note": ""
 },
 {
  "id": "ful-avocado",
  "cat": "fasting-breakfast",
  "meal": "breakfast",
  "price": 330,
  "img": "assets/foods/salad.jfif",
  "en": "Ful with avocado",
  "am": "ፉል በአቡካዶ",
  "om": "Ful with avocado",
  "ti": "ፉል በአቡካዶ",
  "note": ""
 },
 {
  "id": "pasta-mix",
  "cat": "fasting-breakfast",
  "meal": "breakfast",
  "price": 330,
  "img": "assets/foods/lentil-pasta-combo.jfif",
  "en": "Pasta with mix",
  "am": "ፓስታ፣ መኮረኒ፣ ሩዝ",
  "om": "Pasta with mix",
  "ti": "ፓስታ፣ መኮረኒ፣ ሩዝ",
  "note": ""
 },
 {
  "id": "fasting-hafhaf",
  "cat": "fasting-lunch",
  "meal": "lunch dinner",
  "price": 400,
  "img": "assets/foods/ethiopian-food-image-052.jfif",
  "en": "Fasting hafhaf",
  "am": "የጾም ሃፍሃፍ",
  "om": "Fasting hafhaf",
  "ti": "የጾም ሃፍሃፍ",
  "note": ""
 },
 {
  "id": "hilbet",
  "cat": "fasting-lunch",
  "meal": "lunch",
  "price": 500,
  "img": "assets/foods/hilbet.jpg",
  "en": "Hilbet",
  "am": "ህልበት",
  "om": "Hilbet",
  "ti": "ህልበት",
  "note": ""
 },
 {
  "id": "fasting-kikil",
  "cat": "fasting-lunch",
  "meal": "lunch",
  "price": 400,
  "img": "assets/foods/kikil.jpg",
  "en": "Fasting kikil",
  "am": "የጾም ቅቅል",
  "om": "Fasting kikil",
  "ti": "የጾም ቅቅል",
  "note": ""
 },
 {
  "id": "sos-tibs",
  "cat": "fasting-lunch",
  "meal": "lunch",
  "price": 400,
  "img": "assets/foods/ethiopian-food-image-063.jfif",
  "en": "Sosi tibs",
  "am": "ሶሲ ጥብስ",
  "om": "Sosi tibs",
  "ti": "ሶሲ ጥብስ",
  "note": ""
 },
 {
  "id": "sos-stew-red-alicha",
  "cat": "fasting-lunch",
  "meal": "lunch",
  "price": 400,
  "img": "assets/foods/ethiopian-food-image-041.jfif",
  "en": "Sosi stew (red / alicha)",
  "am": "ሶሲ ወጥ በቀይ በአልጫ",
  "om": "Sosi stew (red / alicha)",
  "ti": "ሶሲ ወጥ በቀይ በአልጫ",
  "note": ""
 },
 {
  "id": "sos-connection",
  "cat": "fasting-lunch",
  "meal": "lunch",
  "price": 450,
  "img": "assets/foods/seed-shiro-combo.jfif",
  "en": "Sosi connection",
  "am": "ሶሲ ኮኔክሽን",
  "om": "Sosi connection",
  "ti": "ሶሲ ኮኔክሽን",
  "note": ""
 },
 {
  "id": "mixed-flax-sunflower",
  "cat": "fasting-lunch",
  "meal": "lunch",
  "price": 400,
  "img": "assets/foods/seed-shiro-combo.jfif",
  "en": "Mixed (flaxseed & sunflower)",
  "am": "ሚክስድ (ተልባ ና ሱፍ)",
  "om": "Mixed (flaxseed & sunflower)",
  "ti": "ሚክስድ (ተልባ ና ሱፍ)",
  "note": ""
 },
 {
  "id": "kintche-vegetables",
  "cat": "fasting-lunch",
  "meal": "lunch",
  "price": 400,
  "img": "assets/foods/healthy-with-kinche.jpg",
  "en": "Kintche with vegetables",
  "am": "ቅንጬ በአትክልት",
  "om": "Kintche with vegetables",
  "ti": "ቅንጬ በአትክልት",
  "note": ""
 },
 {
  "id": "special-salad",
  "cat": "fasting-lunch",
  "meal": "lunch",
  "price": 400,
  "img": "assets/foods/salad.jfif",
  "en": "Special salad",
  "am": "መለኛው ሰላጣ",
  "om": "Special salad",
  "ti": "መለኛው ሰላጣ",
  "note": "With avocado, potato, salad, etc."
 },
 {
  "id": "sofi",
  "cat": "cold-drinks",
  "meal": "all",
  "price": 140,
  "img": "assets/foods/soft-drink-soda.jfif",
  "en": "Sofi",
  "am": "ሶፊ",
  "om": "Sofi",
  "ti": "ሶፊ",
  "note": ""
 },
 {
  "id": "beer",
  "cat": "cold-drinks",
  "meal": "all",
  "price": 140,
  "img": "assets/foods/heineken.jfif",
  "en": "Beer",
  "am": "ቢራ",
  "om": "Beer",
  "ti": "ቢራ",
  "note": ""
 },
 {
  "id": "yetome combo",
  "cat": "fasting-lunch",
  "meal": "lunch",
  "price": 540,
  "img": "assets/foods/fasting-combo.jpg",
  "en": "Fasting combo",
  "am": "የፆም ኮምቦ",
  "om": "Sooma koomboo",
  "ti": "ናይ ጾም ኮምቦ",
  "note": ""
 },
 {
  "id":"shiro-bequanta", "cat": "fesk-lunch",
  "meal": "lunch dinner","price":null,"img":"assets/foods/shiro-bequanta.jpg",
  "en":"Shiro with Quanta","am":"ሽሮ በቋንጣ","om":"Shiro with Quanta","ti":"ሽሮ በቋንጣ","note":""
 },
 {
  "id":"kinche","cat":"fasting-breakfast","meal":"breakfast","price":null,"img":"assets/foods/kinche.jpg",
  "en":"Kinche","am":"ቂንጬ","om":"Kinche","ti":"ቂንጬ","note":""
 },
 {
  "id":"special-chechebsa","cat":"fasting-breakfast","meal":"breakfast","price":null,"img":"assets/foods/special-chechebsa.jpg",
  "en":"Special Chechebsa","am":"እስፔሻል ጨጨብሳ","om":"Special Chechebsa","ti":"እስፔሻል ጨጨብሳ","note":""
 },
 {
  "id":"tibs-awaze","cat":"fesk-lunch","meal":"lunch dinner","price":null,"img":"assets/foods/tibs-awaze.jpg",
  "en":"Tibs with Awaze","am":"ጥብስ በአዋዜ","om":"Tibs with Awaze","ti":"ጥብስ በአዋዜ","note":""
 },
 {
  "id":"hulu-ayikribign-new","cat":"fesk-lunch","meal":"lunch dinner","price":null,"img":"assets/foods/hulu-ayikribign.jpg",
  "en":"Hulu Ayikribign","am":"ሁሉ አይቅርብኝ","om":"Hulu Ayikribign","ti":"ሁሉ አይቅርብኝ","note":""
 },
];

let language='en',selectedCategory='all';
const cart=new Map(),grid=document.getElementById('menuGrid'),searchInput=document.getElementById('foodSearch'),noResults=document.getElementById('noResults');
const tr=k=>translations[language][k]||translations.en[k]||k;
function dishName(d){return d[language]||d.en}
const tiktokLinks = {
 'beyaynetu-assorted-platter': 'https://www.tiktok.com/@netsanet_gebeta/video/7716550982196514056?is_from_webapp=1&sender_device=pc',
 'kitfo': 'https://www.tiktok.com/@netsanet_gebeta/video/7689891552201624840?is_from_webapp=1&sender_device=pc',
 'kikil': 'https://www.tiktok.com/@netsanet_gebeta/video/7688712329873149202?is_from_webapp=1&sender_device=pc',
 'tibs-awaze': 'https://www.tiktok.com/@netsanet_gebeta/video/7701707892231097608?is_from_webapp=1&sender_device=pc'
};
const tiktokButtonLabel = {en:'View on TikTok',am:'በTikTok ይመልከቱ',om:'TikTok irratti ilaalaa',ti:'ኣብ TikTok ርኣዩ'};
function renderMenu(){
 grid.innerHTML='';
 dishes.forEach(d=>{const card=document.createElement('article');card.className='menu-card';card.dataset.category=d.cat;card.dataset.meal=d.meal;card.dataset.name=(d.en+' '+d.am+' '+d.om+' '+d.ti).toLowerCase();card.dataset.price=d.price??0;
 card.innerHTML=`<div class="dish-image"><img src="${d.img}" alt="${dishName(d)}" loading="lazy"><span class="dish-tag">${tr(({ 'fasting-breakfast':'fastingBreakfastCat','lunch-dinner':'lunchDinnerCat','fasting-lunch':'fastingLunchCat','hot-things':'hotThingsCat','fesk-breakfast':'feskBreakfastCat','fesk-lunch':'feskLunchCat','cold-drinks':'coldDrinksCat' })[d.cat])}</span></div><div class="dish-info"><div><h3></h3><p>${d.note||'Freshly prepared and served with care.'}</p></div><strong>${d.price==null?"...":`${d.price} ETB`}</strong></div><div class="dish-actions"><button class="add-btn" data-id="${d.id}" ${d.price==null?'disabled title="Price not set yet"':''}>${d.price==null?'Price pending':tr('add')} <span>${d.price==null?'…':'＋'}</span></button>${tiktokLinks[d.id]?`<a class="tiktok-btn" href="${tiktokLinks[d.id]}" target="_blank" rel="noopener noreferrer">${tiktokButtonLabel[language]} <span>↗</span></a>`:''}</div>`;
 card.querySelector('h3').textContent=dishName(d);grid.appendChild(card);
 });
 filterMenu();
}
function filterMenu(){
 const q=searchInput.value.trim().toLowerCase();let visible=0;
 [...grid.children].forEach((card,i)=>{const d=dishes[i];const show=(selectedCategory==='all'||d.cat===selectedCategory)&&(!q||card.dataset.name.includes(q));card.hidden=!show;if(show)visible++;});
 noResults.hidden=visible!==0;noResults.textContent=tr('noResults');
}
function applyLanguage(){
 document.documentElement.lang=language==='om'?'om':language==='ti'?'ti':language;
 document.querySelectorAll('[data-i18n]').forEach(el=>{const k=el.dataset.i18n;if(translations[language][k])el.textContent=tr(k);});
 searchInput.placeholder=tr('search');document.querySelector('.menu-footnote').textContent=tr('menuNote');
 document.querySelectorAll('.category-btn').forEach(b=>{const k=({all:'allDishes','fasting-breakfast':'fastingBreakfastCat','lunch-dinner':'lunchDinnerCat','fasting-lunch':'fastingLunchCat','hot-things':'hotThingsCat','fesk-breakfast':'feskBreakfastCat','fesk-lunch':'feskLunchCat','cold-drinks':'coldDrinksCat'})[b.dataset.category];b.textContent=tr(k);});
 document.getElementById('cartOpen').innerHTML=`${tr('order')} <span id="cartCount">${[...cart.values()].reduce((a,x)=>a+x.qty,0)}</span>`;
 document.querySelector('.drawer-head h2').textContent=tr('order');document.querySelector('.empty-cart').textContent=tr('empty');
 document.querySelector('.cart-total span').textContent=tr('total');document.querySelector('.customer-field').firstChild.textContent=tr('name');
 document.querySelector('.checkout-btn').innerHTML=`${tr('checkout')} <span>↗</span>`;
 renderMenu();renderCart();
}
function renderCart(){
 const host=document.getElementById('cartItems');host.innerHTML='';let count=0,total=0;
 if(!cart.size){host.textContent=tr('empty');host.className='cart-items empty-cart';}
 else{host.className='cart-items';cart.forEach((item,id)=>{count+=item.qty;total+=item.price*item.qty;const d=dishes.find(x=>x.id===id);const row=document.createElement('div');row.className='cart-row';const left=document.createElement('div');const title=document.createElement('h4');title.textContent=dishName(d);const small=document.createElement('small');small.textContent=`${money(item.price)} ${tr('each')} · ${money(item.price*item.qty)}`;left.append(title,small);const controls=document.createElement('div');controls.className='qty-controls';controls.innerHTML=`<button data-action="minus" data-id="${id}">−</button><span>${item.qty}</span><button data-action="plus" data-id="${id}">+</button>`;row.append(left,controls);host.appendChild(row);});}
 document.getElementById('cartCount').textContent=count;document.getElementById('cartTotal').textContent=money(total);const fab=document.getElementById('cartOpen');fab.classList.remove('cart-bump');void fab.offsetWidth;fab.classList.add('cart-bump');
}
let toastTimer;
function showOrderToast(message){
 let toast=document.getElementById('orderToast');
 if(!toast){toast=document.createElement('div');toast.id='orderToast';toast.className='order-toast';toast.setAttribute('role','status');toast.setAttribute('aria-live','polite');document.body.appendChild(toast);}
 toast.innerHTML=`<span class="toast-check">✓</span><span>${message}</span><button type="button" aria-label="View order">View order</button>`;
 toast.classList.add('show');toast.querySelector('button').onclick=()=>{openCart();toast.classList.remove('show');};
 clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove('show'),3600);
}
grid.addEventListener('click',e=>{const b=e.target.closest('.add-btn');if(!b)return;const d=dishes.find(x=>x.id===b.dataset.id);if(d.price==null)return;if(cart.has(d.id))cart.get(d.id).qty++;else cart.set(d.id,{price:d.price,qty:1});renderCart();showOrderToast(`${dishName(d)} added to your order`);b.classList.add('added-pop');setTimeout(()=>b.classList.remove('added-pop'),550);});
document.getElementById('cartItems').addEventListener('click',e=>{const b=e.target.closest('button[data-action]');if(!b)return;const item=cart.get(b.dataset.id);if(!item)return;item.qty+=b.dataset.action==='plus'?1:-1;if(item.qty<=0)cart.delete(b.dataset.id);renderCart();});
searchInput.addEventListener('input',filterMenu);
document.querySelectorAll('.category-btn').forEach(b=>b.addEventListener('click',()=>{document.querySelector('.category-btn.active')?.classList.remove('active');b.classList.add('active');selectedCategory=b.dataset.category;filterMenu();}));
document.getElementById('languageSelect').addEventListener('change',e=>{language=e.target.value;applyLanguage();});
const menuToggle=document.getElementById('menuToggle'),mainNav=document.getElementById('mainNav');
menuToggle.addEventListener('click',()=>{const open=mainNav.classList.toggle('open');menuToggle.setAttribute('aria-expanded',String(open));});
mainNav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>mainNav.classList.remove('open')));
document.getElementById('themeToggle').addEventListener('click',()=>{document.body.classList.toggle('light');const light=document.body.classList.contains('light');document.getElementById('themeToggle').textContent=light?'☾':'☼';});
const drawer=document.getElementById('cartDrawer'),backdrop=document.getElementById('drawerBackdrop');
function openCart(){drawer.classList.add('open');backdrop.classList.add('open');drawer.setAttribute('aria-hidden','false');document.body.classList.add('no-scroll');}
function closeCart(){drawer.classList.remove('open');backdrop.classList.remove('open');drawer.setAttribute('aria-hidden','true');document.body.classList.remove('no-scroll');}
document.getElementById('cartOpen').addEventListener('click',openCart);document.getElementById('cartClose').addEventListener('click',closeCart);backdrop.addEventListener('click',closeCart);document.addEventListener('keydown',e=>{if(e.key==='Escape')closeCart();});
function orderMessage(){
 const name=document.getElementById('customerName').value.trim();
 const type=document.getElementById('orderType').value;
 const notes=document.getElementById('customerNotes').value.trim();
 const lines=[...cart.entries()].map(([id,x])=>{
  const d=dishes.find(d=>d.id===id);
  return `• ${dishName(d)} × ${x.qty}\n  ${money(x.price)} each | ${money(x.price*x.qty)}`;
 });
 const total=[...cart.values()].reduce((sum,x)=>sum+x.price*x.qty,0);
 return [
  '🍽️  NESIANT GEBETA',
  '━━━━━━━━━━━━━━━━━━',
  'NEW CUSTOMER ORDER',
  '',
  'ORDER ITEMS',
  ...lines,
  '',
  '━━━━━━━━━━━━━━━━━━',
  `TOTAL: ${money(total)}`,
  '',
  'ORDER DETAILS',
  `Order type: ${type}`,
  `Customer: ${name||'Name not provided'}`,
  `Notes: ${notes||'No special notes'}`,
  '',
  'Please confirm availability and the order. Thank you!'
 ].join('\n');
}
document.getElementById('checkoutBtn').addEventListener('click',()=>{if(!cart.size){alert('Please add at least one dish.');return;}if(!/^\d{10,15}$/.test(RESTAURANT.whatsappNumber)){alert('Please add the real WhatsApp number in script.js first.');return;}const wa=window.open(`https://wa.me/${RESTAURANT.whatsappNumber}?text=${encodeURIComponent(orderMessage())}`,'_blank','noopener');if(wa)showOrderToast('Your order message is ready in WhatsApp. Press Send to place it.');});
document.getElementById('whatsappLink').addEventListener('click',e=>{e.preventDefault();if(cart.size){openCart();return;}if(!/^\d{10,15}$/.test(RESTAURANT.whatsappNumber)){alert('Please add the real WhatsApp number in script.js first.');return;}window.open(`https://wa.me/${RESTAURANT.whatsappNumber}?text=${encodeURIComponent('Hello Nesiant Gebeta, I have an enquiry.')}`,'_blank','noopener');});
document.getElementById('galleryPrev').addEventListener('click',()=>document.getElementById('galleryTrack').scrollBy({left:-300,behavior:'smooth'}));
document.getElementById('galleryNext').addEventListener('click',()=>document.getElementById('galleryTrack').scrollBy({left:300,behavior:'smooth'}));
document.getElementById('reservationForm').addEventListener('submit',e=>{e.preventDefault();const d=new FormData(e.currentTarget);if(!/^\d{10,15}$/.test(RESTAURANT.whatsappNumber)){alert('The restaurant WhatsApp number is not configured correctly.');return;}const message=['Hello Nesiant Gebeta, I would like to reserve a table.','',`Name: ${d.get('name')}`,`Phone: ${d.get('phone')}`,`Date: ${d.get('date')}`,`Time: ${d.get('time')}`,`Guests: ${d.get('guests')}`,`Occasion: ${d.get('occasion')}`,`Special requests: ${d.get('notes')||'None'}`,'','Please confirm my reservation.'].join('\n');document.getElementById('reservationMessage').textContent='WhatsApp is opening with your reservation request. Press Send in WhatsApp; the reservation is not confirmed until the restaurant replies.';window.open(`https://wa.me/${RESTAURANT.whatsappNumber}?text=${encodeURIComponent(message)}`,'_blank','noopener');});
const backTop=document.getElementById('backTop');window.addEventListener('scroll',()=>{const s=document.documentElement.scrollHeight-innerHeight;document.getElementById('topProgress').style.width=`${s>0?scrollY/s*100:0}%`;backTop.classList.toggle('show',scrollY>450);});backTop.addEventListener('click',()=>scrollTo({top:0,behavior:'smooth'}));
document.getElementById('year').textContent=new Date().getFullYear();renderMenu();renderCart();applyLanguage();
// Modern scroll animations: reveal sections, content blocks and food cards as they enter view.
if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('revealed');
      revealObserver.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -55px 0px' });
  const revealTargets = [
    ...document.querySelectorAll('.story-visual, .story-text, .section-head, .menu-toolbar, .category-filters, .menu-footnote, .original-menu, .gallery-wrap, .reservation-copy, .reservation-form, .contact-copy, .map-wrap, .info-bar, .footer'),
    ...document.querySelectorAll('.menu-card')
  ];
  revealTargets.forEach((el, index) => {
    el.classList.add('scroll-reveal');
    if (el.matches('.story-visual, .reservation-copy, .contact-copy')) el.classList.add('reveal-left');
    if (el.matches('.story-text, .reservation-form, .map-wrap')) el.classList.add('reveal-right');
    if (el.classList.contains('menu-card')) el.style.setProperty('--reveal-delay', `${(index % 4) * 75}ms`);
    revealObserver.observe(el);
  });
}
