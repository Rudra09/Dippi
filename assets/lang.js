/* English / Hindi switch.

- The Hindi fonts are downloaded only when someone switches to Hindi. */
(function () {
  const STORAGE_KEY = 'wedding-lang';
  const FONT_URL = 'https://fonts.googleapis.com/css2?family=Cinzel:wght@600;700&family=Great+Vibes&family=Lato:wght@300;400;700&family=Noto+Serif+Devanagari:wght@400;600;700&family=Playfair+Display:ital,wght@0,500;0,700;1,400&family=Tiro+Devanagari+Hindi:ital@0;1&display=swap';

  // [English text on the page, Hindi text]
  const PAIRS = [
    ["Together with their families", "अपने परिवारों के साथ"],
    ["With the gracious blessings of their families", "उनके परिवारों के कृपापूर्ण आशीर्वाद से"],
    ["Shree Ganeshay Namah", "श्री गणेशाय नमः"],
    ["&", "एवं"],
    ["Request the honor of your presence as they unite in sacred matrimony", "पवित्र विवाह सूत्र में बंधने के इस पावन अवसर पर आपकी गरिमामयी उपस्थिति का सादर अनुरोध करते हैं"],
    ["Friday · December 11, 2026", "शुक्रवार · 11 दिसंबर 2026"],
    ["Friday - December 11, 2026", "शुक्रवार - 11 दिसंबर 2026"],
    ["11 . 12 . 2026", "11 . 12 . 2026"],
    ["Shri Vijaynagar", "श्री विजयनगर"],
    ["Divya & Sunil's Wedding", "दिव्या और सुनील का विवाह"],
    ["Preparing Your Royal Experience...", "आपके लिए शाही अनुभव तैयार हो रहा है..."],
    ["Your browser does not support the audio element.", "आपका ब्राउज़र ऑडियो का समर्थन नहीं करता।"],
    ["D&S", "D&S"],
    ["Home", "होम"],
    ["Gallery", "गैलरी"],
    ["Family & Friends", "परिवार और मित्र"],
    ["Countdown", "काउंट-डाउन"],
    ["Schedule", "कार्यक्रम"],
    ["Varmala", "वरमाला"],
    ["Photo Booth", "फोटो बूथ"],
    ["Warmly Inviting You to the Grand Celebration of Our Marriage", "हमारे विवाह के भव्य उत्सव में आपका हार्दिक स्वागत है"],
    ["Parv Resort", "पार्व रिसॉर्ट"],
    ["11 December 2026", "11 दिसंबर 2026"],
    ["Divya & Sunil", "दिव्या और सुनील"],
    ["Blessed by divine grace, uniting in eternal love like Ram & Sita", "ईश्वर की कृपा से आशीर्वादित, राम और सीता की तरह शाश्वत प्रेम में एक होते हुए"],
    ["Seeking Lord Ganesha's divine blessings for an auspicious beginning.", "शुभ आरंभ के लिए भगवान गणेश का दिव्य आशीर्वाद प्राप्त करते हुए।"],
    ["✨ Welcome to the Celebration of Divya & Sunil · 11 December 2026 ✨", "✨ दिव्या और सुनील के उत्सव में आपका स्वागत है · 11 दिसंबर 2026 ✨"],
    ["Magical Moment", "जादुई पल"],
    ["Timeless Grace", "अनमोल अदा"],
    ["Pure Enchantment", "मोहक सौंदर्य"],
    ["Eternally Cherished", "प्यारी यादें"],
    ["Royal Whispers", "शाही अंदाज़"],
    ["Golden Glow", "सुनहरी झलक"],
    ["Heart's Melody", "दिल की धड़कन"],
    ["Sacred Bliss", "सुंदर पल"],
    ["Our Precious Memories", "हमारी अनमोल यादें"],
    ["Curated moments floating and gracefully interacting in rhythmic harmony", "खूबसूरती से एक-दूसरे में ढलते हुए हमारे सबसे प्यारे यादगार पल।"],
    ["Pillars of Love & Blessings", "प्रेम और आशीर्वाद के स्तंभ"],
    ["Meet our beloved families and cherished friends making our union extraordinary", "हमारे प्रिय परिवार और अपनों से मिलिए, जो हमारे मिलन को अद्भुत बनाते हैं"],
    ["Our Families", "हमारे परिवार"],
    ["Friends & Family", "मित्र और परिवार"],
    ["👑 Bride's Side 👑", "👑 वधू पक्ष 👑"],
    ["Verma Family", "वर्मा परिवार"],
    ["\"Rooted in tradition, bounded by warmth & unconditional love\"", "\"परंपरा में जड़ें, स्नेह और निःस्वार्थ प्रेम से बंधे\""],
    ["Parents of the Groom", "वर के माता-पिता"],
    ["Father : Mr. Rakesh Verma", "पिता : श्री राकेश वर्मा"],
    ["Mother : Mrs. Pushpa Verma", "माता : श्रीमती पुष्पा वर्मा"],
    ["“Blessings from our ancestors and parents guide Divya as she steps into this sacred new chapter with Sunil.”", "“पूर्वजों और माता-पिता का आशीर्वाद दिव्या का मार्गदर्शन करे, जब वह सुनील के साथ इस पवित्र नए अध्याय में कदम रख रही है।”"],
    ["👑 Groom's Side 👑", "👑 वर पक्ष 👑"],
    ["Tak Family", "टाक परिवार"],
    ["\"Enfolded in grace, laughter & eternal family affection\"", "\"अनुग्रह, हँसी और शाश्वत पारिवारिक स्नेह में लिपटे\""],
    ["Parents of the Bride", "वधू के माता-पिता"],
    ["Father : Mr. Ramjas Tak", "पिता : श्री रामजस टाक"],
    ["Mother : Mrs. Kamla Tak", "माता : श्रीमती कमला टाक"],
    ["“With joy-filled hearts, we welcome Divya into our family, celebrating love that binds two grand heritage lines.”", "“आनंद भरे हृदय से हम दिव्या का अपने परिवार में स्वागत करते हैं, उस प्रेम का उत्सव मनाते हुए जो दो महान वंशों को जोड़ता है।”"],
    ["🏰 Family", "🏰 परिवार"],
    ["Family", "परिवार"],
    ["\"Generations of love, wisdom & shared heritage\"", "\"पीढ़ियों का प्रेम, ज्ञान और साझा विरासत\""],
    ["Uniting near and far to shower Divya and Sunil with prayers for a lifetime of abundant happiness.", "दूर और पास से एकजुट होकर दिव्या और सुनील को जीवन भर की अपार खुशियों की प्रार्थनाओं से नहलाते हुए।"],
    ["⚜️ Siblings", "⚜️ भाई-बहन"],
    ["Siblings", "भाई-बहन"],
    ["\"Pillars of strength, grace & endless support\"", "\"शक्ति, गरिमा और अनंत सहयोग के स्तंभ\""],
    ["Standing shoulder to shoulder through every celebration, keeping traditions alive, melodies ringing, and spirits high.", "हर उत्सव में कंधे से कंधा मिलाकर खड़े, परंपराओं को जीवित रखते, धुनों को गूँजाते और उत्साह को ऊँचा रखते हुए।"],
    ["Endless pampering, traditional warmth, and joyful celebrations!", "अनंत दुलार, पारंपरिक अपनापन और आनंद से भरे उत्सव!"],
    ["Bringing immense love, cherished blessings, and the finest maternal family vibes to make these wedding moments truly unforgettable.", "इन विवाह के पलों को वाकई यादगार बनाने के लिए, अपार प्रेम, अनमोल आशीर्वाद और ननिहाल पक्ष की शानदार रौनक का संगम।"],
    ["\"Partners in crime & high-octane baraat dance moves!\"", "\"शरारतों के साथी और बारात के धमाकेदार डांस!\""],
    ["Standing tall by Divya's side to bring non-stop energy, laughter, and unforgettable wedding celebration vibes.", "दिव्या के साथ डटकर खड़े, लगातार ऊर्जा, हँसी और विवाह के अविस्मरणीय उत्सव का माहौल लाते हुए।"],
    ["🥂 Friends", "🥂 मित्र"],
    ["Friends", "मित्र"],
    ["\"Growing up together, cheering forever\"", "\"साथ बड़े हुए, हमेशा हौसला बढ़ाते रहे\""],
    ["From school days and early memories to this grand wedding mandap, these wonderful friends have shared every milestone.", "स्कूल के दिनों और शुरुआती यादों से लेकर इस भव्य विवाह मंडप तक, इन शानदार दोस्तों ने हर पड़ाव साझा किया है।"],
    ["🌟 Friends", "🌟 मित्र"],
    [
      "Bound by laughter, rooted in loyalty & dancing through every moment",
      "हंसी से बंधे, वफादारी में रचे-बसे और हर पल को झूमकर जीते हुए"
    ],
    [
      "Standing right by your side to turn every single milestone into an unforgettable celebration of love and friendship.",
      "प्यार और दोस्ती के हर पड़ाव को एक कभी न भूलने वाले जश्न में बदलने के लिए हमेशा आपके साथ।"
    ],
    ["\"Unbreakable bonds & late-night sangeet rehearsals\"", "\"अटूट बंधन और देर रात की संगीत रिहर्सल\""],
    ["Stealing the spotlight with rhythmic dance moves, joyful laughter, and bringing legendary energy to every celebration.", "लयबद्ध नृत्य और आनंदमयी हँसी से सबका ध्यान खींचते और हर उत्सव में जबरदस्त ऊर्जा भरते हुए।"],
    ["✨ Cousins", "✨ चचेरे-ममेरे भाई-बहन"],
    ["Cousins", "चचेरे-ममेरे भाई-बहन"],
    ["\"Family ties & lifelong shared laughter\"", "\"पारिवारिक रिश्ते और जीवन भर की साझा हँसी\""],
    ["From childhood mischief to this glorious wedding milestone, our cousins fill every ceremony with warmth and unconditional love.", "बचपन की शरारतों से लेकर इस शानदार विवाह-पड़ाव तक, हमारे भाई-बहन हर रस्म को अपनेपन और निःस्वार्थ प्रेम से भर देते हैं।"],
    ["A Note from the Family", "परिवार की ओर से संदेश"],
    ["\"Like the sacred union of Ram and Sita, may this journey be filled with truth, devotion, and unending joy. We eagerly await your gracious presence to bless Divya and Sunil.\"", "\"राम और सीता के पवित्र मिलन की तरह, यह यात्रा सत्य, भक्ति और अनंत आनंद से भरी रहे। दिव्या और सुनील को आशीर्वाद देने के लिए हम आपकी गरिमामयी उपस्थिति की प्रतीक्षा कर रहे हैं।\""],
    ["Counting Every Heartbeat", "हर धड़कन की गिनती"],
    ["\"From childhood secrets to royal celebrations\"", "\"बचपन के राज़ से शाही जश्न तक\""],
    ["Always cheering the loudest, turning every ritual into a memory, and making this big day shine even brighter.", "हर पल सबसे ज़्यादा खुशियां बांटते हुए, हर रस्म को यादगार बनाते हुए और इस खास दिन को और भी रोशन करते हुए।"],
    ["\"Partners in laughter, dance & lifelong bonds\"", "\"हँसी, ठिठोली, नृत्य और उम्रभर के रिश्तों के साथी\""],
    ["Bringing unstoppable energy to every gathering, holding close family ties, and welcoming a brand-new chapter together.", "हर महफ़िल में नई उमंग भरते हुए, परिवार के रिश्तों को संजोते हुए और एक नए अध्याय का मिलकर स्वागत करते हुए।"],
    ["Days", "दिन"],
    ["Hours", "घंटे"],
    ["Minutes", "मिनट"],
    ["Seconds", "सेकंड"],
    ["Heartbeats between two hearts, racing to forever", "दो दिलों के बीच की धड़कनें, हमेशा के लिए दौड़ती हुईं"],
    ["Wedding Schedule", "विवाह कार्यक्रम"],
    ["A magnificent celebration woven with sacred rituals, music, and vibrant joy", "पवित्र रस्मों, संगीत और जीवंत आनंद से बुना एक भव्य उत्सव"],
    ["Grand Evening", "भव्य संध्या"],
    ["Sangeet Celebration", "संगीत समारोह"],
    ["5:00 PM · 9 Dec 2026", "शाम 5:00 बजे · 9 दिसंबर 2026"],
    ["A dazzling night of high-energy dance performances and royal feasts.", "ऊर्जा से भरपूर नृत्य प्रस्तुतियों और शाही दावत की एक शानदार रात।"],
    ["View Venue Map", "स्थान का नक्शा"],
    ["View Map", "स्थान का नक्शा"],
    ["View Invite", "निमंत्रण देखें"],
    ["Evening Ritual", "संध्या रस्म"],
    ["Haldi Ceremony", "हल्दी की रस्म"],
    ["05:00 PM · 7 Dec 2026", "शाम 5:00 बजे · 7 दिसंबर 2026"],
    ["Drenched in vibrant turmeric glow, joyful laughter, and familial blessings.", "हल्दी की चटक आभा, आनंदमयी हँसी और परिवार के आशीर्वाद में सराबोर।"],
    ["Sacred Union", "पवित्र मिलन"],
    ["Wedding Ceremony", "विवाह समारोह"],
    ["8:00 PM · 11 Dec 2026", "रात 8:00 बजे · 11 दिसंबर 2026"],
    ["🔻Download Invite", "🔻आमंत्रण डाउनलोड करें"],
    ["Close", "बंद करें"],
    ["Invitation Card", "निमंत्रण कार्ड"],
    ["Invitation Card Preview", "निमंत्रण कार्ड पूर्वावलोकन"],
    ["आमंत्रण", "आमंत्रण"],
    ["Sacred pheras, eternal vows, and divine blessings under the floral mandap.", "फूलों के मंडप के नीचे पवित्र फेरे, शाश्वत वचन और दिव्य आशीर्वाद।"],
    ["The Sacred 7 Vows & Varmala", "पवित्र सात वचन और वरमाला"],
    ["Walk through the authentic Saptapadi vows with Divya and Sunil step by step!", "दिव्या और सुनील के साथ सप्तपदी के सात वचनों को कदम-दर-कदम देखें!"],
    ["Sunil", "सुनील"],
    ["Divya", "दिव्या"],
    ["INTRODUCTION", "प्रस्तावना"],
    ["The Sacred Bond of Seven Steps", "सात कदमों का पवित्र बंधन"],
    ["Together, let us embark on the journey of life, sharing our joys, responsibilities, and eternal love.\" Click below to begin the 1st Phera.", "आइए, साथ मिलकर जीवन की यात्रा शुरू करें, अपनी खुशियाँ, ज़िम्मेदारियाँ और शाश्वत प्रेम बाँटते हुए।\" पहला फेरा शुरू करने के लिए नीचे क्लिक करें।"],
    ["🔥 Start Sacred Vows", "🔥 पवित्र वचन आरंभ करें"],
    ["Nourishment & Provision 🍚", "पोषण और भरण-पोषण 🍚"],
    ["Together we will share the food, nourishment, and financial responsibility to build a prosperous and healthy home.", "हम मिलकर भोजन, पोषण और आर्थिक ज़िम्मेदारी साझा करेंगे ताकि एक समृद्ध और स्वस्थ घर बना सकें।"],
    ["🔥 Take 1st Phera", "🔥 पहला फेरा लें"],
    ["Strength & Physical Wellness 💪", "शक्ति और शारीरिक स्वास्थ्य 💪"],
    ["Together we will cultivate physical and mental strength, supporting each other through all life's challenges.", "हम मिलकर शारीरिक और मानसिक बल विकसित करेंगे और जीवन की हर चुनौती में एक-दूसरे का साथ देंगे।"],
    ["🔥 Take 2nd Phera", "🔥 दूसरा फेरा लें"],
    ["Wealth, Prosperity & Spiritual Growth 🌟", "धन, समृद्धि और आध्यात्मिक उन्नति 🌟"],
    ["Together we will strive to earn honest wealth, practice charity, and grow in wisdom and spiritual devotion.", "हम मिलकर ईमानदारी से धन अर्जित करने, दान करने तथा ज्ञान और आध्यात्मिक भक्ति में आगे बढ़ने का प्रयास करेंगे।"],
    ["🔥 Take 3rd Phera", "🔥 तीसरा फेरा लें"],
    ["Family Joy, Happiness & Harmony 🏡", "पारिवारिक आनंद, सुख और सद्भाव 🏡"],
    ["Together we will bring joy, mutual trust, and deep respect to each other and our families.", "हम मिलकर एक-दूसरे और अपने परिवारों के प्रति आनंद, आपसी विश्वास और गहरा सम्मान लाएँगे।"],
    ["🔥 Take 4th Phera", "🔥 चौथा फेरा लें"],
    ["Noble Offspring & Legacy 👶", "श्रेष्ठ संतान और विरासत 👶"],
    ["Together we pray for noble, healthy children, and pledge to guide them with good values and unconditional love.", "हम मिलकर श्रेष्ठ और स्वस्थ संतान की प्रार्थना करते हैं और उन्हें अच्छे संस्कारों तथा निःस्वार्थ प्रेम से मार्गदर्शन देने का वचन लेते हैं।"],
    ["🔥 Take 5th Phera", "🔥 पाँचवाँ फेरा लें"],
    ["Longevity & Seasons of Life 🌸", "दीर्घायु और जीवन के हर मौसम 🌸"],
    ["Together we pledge to stand side-by-side through all seasons of life, sharing every joy and sorrow gracefully.", "हम जीवन के हर मौसम में साथ-साथ खड़े रहने और हर सुख-दुख को गरिमा से बाँटने का वचन लेते हैं।"],
    ["🔥 Take 6th Phera", "🔥 छठा फेरा लें"],
    ["Eternal Companionship & Friendship 🤝", "शाश्वत साथ और मित्रता 🤝"],
    ["We are now husband and wife, eternal companions and true friends bound by love, loyalty, and sacred trust.", "अब हम पति-पत्नी हैं, प्रेम, निष्ठा और पवित्र विश्वास से बंधे शाश्वत साथी और सच्चे मित्र।"],
    ["🌸 Exchange Varmala!", "🌸 वरमाला पहनाएँ!"],
    ["VARMALA & VOWS COMPLETE! 🎉", "वरमाला और वचन संपन्न! 🎉"],
    ["Divya & Sunil are Officially Wed! 💖✨", "दिव्या और सुनील अब विवाह-बंधन में बंध गए! 💖✨"],
    ["By completing the seven steps, we have become companions for life. May our bond grow stronger with every passing day!", "सात कदम पूरे करके हम जीवन भर के साथी बन गए हैं। हमारा बंधन हर बीतते दिन के साथ और मजबूत हो!"],
    ["🔄 Replay Sacred Pheras", "🔄 पवित्र फेरे फिर से देखें"],
    ["Royal Photo Booth", "शाही फोटो बूथ"],
    ["Capture your special memory at Divya & Sunil's Wedding!", "दिव्या और सुनील के विवाह में अपनी खास याद कैद करें!"],
    ["Camera Access Required", "कैमरा अनुमति आवश्यक है"],
    ["Tap below to enable your camera and capture your memory!", "अपना कैमरा चालू करने और याद कैद करने के लिए नीचे टैप करें!"],
    ["Enable Camera", "कैमरा चालू करें"],
    ["📸 Turn Camera On", "📸 कैमरा चालू करें"],
    ["🔄 Flip Camera", "🔄 कैमरा पलटें"],
    ["📁 Upload Photo", "📁 फोटो अपलोड करें"],
    ["⬇️ Snap & Download", "⬇️ फोटो खींचें और डाउनलोड करें"],
    ["Camera is off.", "कैमरा बंद है।"],
    ["📹 Turn Camera On", "📹 कैमरा चालू करें"],
    ["📹 Turn Camera Off", "📹 कैमरा बंद करें"],
    ["Requesting camera permission...", "कैमरा की अनुमति माँगी जा रही है..."],
    ["Camera active! Pose and tap Snap & Download.", "कैमरा चालू है! पोज़ दें और फोटो खींचें और डाउनलोड करें पर टैप करें।"],
    ["Camera unavailable. You can tap 'Upload Photo' to select an image!", "कैमरा उपलब्ध नहीं है। आप 'फोटो अपलोड करें' पर टैप करके तस्वीर चुन सकते हैं!"],
    ["Switched to front camera.", "फ्रंट कैमरा चालू किया गया।"],
    ["Switched to rear camera.", "रियर कैमरा चालू किया गया।"],
    ["Failed to switch camera view.", "कैमरा बदलने में विफल।"],
    ["Camera is turned off.", "कैमरा बंद कर दिया गया है।"],
    ["Photo loaded! Tap 'Snap & Download' to generate your frame.", "फोटो लोड हो गई! फ्रेम बनाने के लिए 'फोटो खींचें और डाउनलोड करें' पर टैप करें।"],
    ["High-resolution royal photo downloaded successfully!", "उच्च गुणवत्ता वाली शाही फोटो सफलतापूर्वक डाउनलोड हो गई!"],
    ["11 December 2026 · Parv Resort", "11 दिसंबर 2026 · पार्व रिसॉर्ट"],
    ["We eagerly await your blessings and gracious presence", "हम आपके आशीर्वाद और गरिमामयी उपस्थिति की प्रतीक्षा करते हैं"],
    ["Crafted & Developed by", "डिज़ाइनर एवं निर्माता"],
    ["🎵 Play Music", "🎵 संगीत चलाएँ"],
    ["🎶 Pause Music", "🎶 संगीत रोकें"],
    ["⏹ Stop Music", "⏹ संगीत रोकें"],
    ["🎉 Congratulations! 🎉", "🎉 बधाई हो! 🎉"],
    ["❤️ Divya & Sunil ❤️", "❤️ दिव्या और सुनील ❤️"],
    ["Open Menu", "मेनू खोलें"],
    ["Previous", "पिछला"],
    ["Next", "अगला"],
    ["Havan Kund", "हवन कुंड"],
    ["Divya & Sunil Together", "दिव्या और सुनील साथ में"],
    ["Uploaded Preview", "अपलोड किया गया पूर्वावलोकन"],
    ["Royal Wedding Prop Frame", "शाही विवाह फ्रेम"],
    ["D&S | Divya & Sunil - Wedding Invitation", "डी एंड एस | दिव्या और सुनील - विवाह निमंत्रण"]
  ];

  // [English regex, Hindi replacement, Hindi regex, English replacement]
  const PATTERNS = [
    ["^SACRED PHERA (\\d) OF 7$", "पवित्र फेरा $1 / 7", "^पवित्र फेरा (\\d) / 7$", "SACRED PHERA $1 OF 7"],
    ["^Memory (\\d+)$", "यादें $1", "^यादें (\\d+)$", "Memory $1"]
  ].map(([a, b, c, d]) => [new RegExp(a), b, new RegExp(c), d]);

  const EN2HI = Object.create(null);
  const HI2EN = Object.create(null);
  PAIRS.forEach(([en, hi]) => { EN2HI[en] = hi; HI2EN[hi] = en; });

  let lang = 'en';
  try { if (localStorage.getItem(STORAGE_KEY) === 'hi') lang = 'hi'; } catch (e) {}

  const SKIP = 'script,style,#wbot-panel,#wbot-fab,#langToggle';

  function lookup(core, toHi) {
    const table = toHi ? EN2HI : HI2EN;
    if (table[core] !== undefined) return table[core];
    for (const p of PATTERNS) {
      const re = toHi ? p[0] : p[2];
      if (re.test(core)) return core.replace(re, toHi ? p[1] : p[3]);
    }
    // text shown inside straight quotes, e.g. the vows: "...."
    if (core.length > 2 && core[0] === '"' && core[core.length - 1] === '"') {
      const inner = table[core.slice(1, -1)];
      if (inner !== undefined) return '"' + inner + '"';
    }
    return undefined;
  }

  function translateString(raw, toHi) {
    const core = raw.replace(/\s+/g, ' ').trim();
    if (!core) return raw;
    const out = lookup(core, toHi);
    if (out === undefined) return raw;
    return raw.match(/^\s*/)[0] + out + raw.match(/\s*$/)[0];
  }

  // used by script.js and chatbot.js for text that is created while the page runs
  window.t = function (s) { return lang === 'hi' ? translateString(String(s), true) : s; };
  window.getLang = function () { return lang; };

  function translatePage() {
    const toHi = lang === 'hi';
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) {
      const parent = node.parentElement;
      if (!parent || parent.closest(SKIP)) continue;
      const next = translateString(node.nodeValue, toHi);
      if (next !== node.nodeValue) node.nodeValue = next;
    }
    document.querySelectorAll('[title],[alt],[aria-label]').forEach(el => {
      if (el.closest(SKIP)) return;
      ['title', 'alt', 'aria-label'].forEach(attr => {
        const v = el.getAttribute(attr);
        if (!v) return;
        const next = translateString(v, toHi);
        if (next !== v) el.setAttribute(attr, next);
      });
    });
    document.title = translateString(document.title, toHi);
  }

  let fontsRequested = false;
  function loadHindiFonts() {
    if (fontsRequested) return;
    fontsRequested = true;
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = FONT_URL;
    document.head.appendChild(link);
  }

  let button;
  function setLang(next, save, initial) {
    lang = next;
    const hi = lang === 'hi';
    document.documentElement.classList.toggle('lang-hi', hi);
    document.documentElement.lang = hi ? 'hi' : 'en';
    if (hi) loadHindiFonts();
    if (!(initial && !hi)) translatePage();
    if (button) {
      button.textContent = hi ? 'English' : 'हिन्दी';
      button.setAttribute('aria-label', hi ? 'Switch to English' : 'हिन्दी में बदलें');
    }
    if (save) { try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) {} }
    window.dispatchEvent(new Event('langchange'));
  }

  function init() {
    button = document.createElement('button');
    button.id = 'langToggle';
    button.type = 'button';
    button.onclick = () => setLang(lang === 'hi' ? 'en' : 'hi', true);
    document.body.appendChild(button);
    setLang(lang, false, true);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();