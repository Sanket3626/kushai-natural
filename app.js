(() => {
  'use strict';

  const WHATSAPP_NUMBER = '919356966488';
  const LANG_KEY = 'kushai_naturals_lang';
  const $ = (id) => document.getElementById(id);

  const TRANSLATIONS = {
    en: {
      pageTitle: 'Kushai Naturals | Thoughtful Food, Rooted in Nature',
      topTagline: 'Farm-led food and everyday pantry essentials · Jalgaon · FSSAI Lic. 21525073001214',
      brandName: 'KUSHAI',
      brandSub: 'NATURALS',
      navHome: 'Home',
      navProducts: 'Products',
      navCombos: 'Farm Packs',
      navStory: 'Our Story',
      navContact: 'Contact',
      langLabel: 'Language',
      basketBtn: 'Basket',
      heroEyebrow: 'GOOD FOOD · THOUGHTFUL FARMING',
      heroTitle: 'Closer to nature.<br><em>Better by choice.</em>',
      heroText: 'Kushai Naturals is a Jalgaon-based food and farming initiative bringing together farm-fresh produce, raw honey and everyday pantry spices with transparent WhatsApp ordering.',
      heroCta1: 'Explore Products',
      heroCta2: 'WhatsApp Catalog',
      heroPt1: '● Direct farm enquiries',
      heroPt2: '● Seasonal fresh harvest',
      heroPt3: '● Jalgaon, Maharashtra',
      hudBrand: 'KUSHAI NATURALS',
      hudFloatBadge: 'Pure · Farm Direct',
      hudFresh: 'Pure Pantry · Jalgaon',
      hudTitle: 'Grown with care, shared with you',
      hudSub: 'Mangoes · Spices · Wild & Pure Honey',
      hudDrag: 'Drag or tap in 3D ↻',
      heroBand: 'SEASONAL FRUITS <i>✳</i> GROUND SPICES <i>✳</i> NATURAL HONEY <i>✳</i> PICKLES &amp; GHEE <i>✳</i> FARM PANTRY',
      introEyebrow: 'A LITTLE ABOUT US',
      introTitle: 'Food with a story.<br><em>Farming with purpose.</em>',
      introP1: 'Kushai Naturals began with a passion for natural farming and a clear intention: to make thoughtfully produced farm food and pantry staples simple to discover and order.',
      introP2: 'From seasonal mangoes and fresh produce to honey, turmeric, chilli powder, pickles and ghee, we encourage customers to ask directly about harvest batch, pack size and delivery.',
      introLink: 'Read our story',
      prodEyebrow: 'THE KUSHAI SELECTION',
      prodTitle: 'From our farm<br><em>to your home.</em>',
      prodLead: 'Add products to your WhatsApp Order Basket to request multiple items in one tap, or enquire directly on any item. Prices and stock are confirmed on WhatsApp.',
      fltAll: 'All products',
      fltProduce: 'Fresh produce',
      fltSpices: 'Spices',
      fltHoney: 'Honey',
      tagSeasonal: 'SEASONAL · AMRAPALI',
      typeProduce: 'FRESH PRODUCE',
      typeSpices: 'SPICES',
      typeHoney: 'HONEY',
      p1Title: 'Farm Fresh Amrapali Mango',
      p1Desc: 'Farm-grown sweet Amrapali mangoes. Enquire for current harvest lot, box quantity and Jalgaon/outstation delivery.',
      p2Title: 'Turmeric Powder · 500 g',
      p2Desc: 'Pure Khandeshi ground turmeric (FSSAI Lic. 21525073001214). Confirm current batch and pack availability.',
      p3Title: 'Chilli Powder · 500 g',
      p3Desc: 'Pure Khandeshi red chilli powder (FSSAI Lic. 21525073001214). Ask about spice level and fresh batch stock.',
      p4Title: 'Kushai Natural Honey',
      p4Desc: 'Natural, unprocessed golden honey (250 g jar shown). Confirm current batch weight and availability on WhatsApp.',
      p5Title: 'Kushai Pure Honey',
      p5Desc: 'Family-size honey jars from Kushai Naturals. Enquire to confirm jar size, batch sourcing and availability.',
      p6Title: 'Honey · 50 g',
      p6Desc: 'Convenient 50 g trial or travel jar from Kushai Naturals. Ideal for tasting or gifting packs.',
      catalogPrice: 'catalog price*',
      btnAddBasket: '+ Add to Basket',
      comboEyebrow: 'CURATED FARM PACKS',
      comboTitle: 'Popular Kitchen Combos',
      comboLead: 'Pick a ready combination in one click and review your complete order inside the WhatsApp Basket.',
      c1Title: 'Essential Spice Duo',
      c1Desc: 'Turmeric Powder (500 g) + Chilli Powder (500 g)',
      c2Title: 'Honey Tasting Trio',
      c2Desc: 'Kushai Natural Honey + Pure Honey + 50 g Mini Pack',
      c3Title: 'Orchard Morning Box',
      c3Desc: 'Farm Fresh Mango + Kushai Natural Honey',
      btnAddPack: 'Add Pack +',
      moreText: 'Looking for seasonal fruits, vegetables, homemade pickles or ghee?',
      moreCta: 'Ask about other farm items',
      catalogNote: '*Prices above are transcribed from the shared WhatsApp catalog. Please confirm current price, pack size, stock, shipping and delivery charges directly with Kushai Naturals on WhatsApp. No payment is collected on this website.',
      storyCircle: 'GROW<br>WITH<br><b>CARE</b>',
      storyBadge: 'KUSHAI NATURALS · JALGAON',
      storyEyebrow: 'OUR ROOTS',
      storyTitle: 'A small beginning.<br><em>A meaningful journey.</em>',
      storyP1: 'We started Kushai Naturals with a deep interest in natural farming and producing honest pantry staples, seasonal fruits, vegetables, honey, pickles and ghee.',
      storyP2: 'We believe customers deserve clear, transparent details. Ask us directly about where each batch comes from, how it is prepared, its exact pack size, and applicable certifications.',
      pr1Title: 'Clear product details',
      pr1Sub: 'Ask about source, batch and pack size before ordering.',
      pr2Title: 'Seasonal availability',
      pr2Sub: 'Fresh orchard produce depends on natural harvest windows.',
      pr3Title: 'Direct WhatsApp connection',
      pr3Sub: 'Personal confirmation on stock, pricing and delivery.',
      valEyebrow: 'OUR APPROACH',
      valTitle: 'Know what you<br><em>bring home.</em>',
      v1Title: 'Transparency first',
      v1Desc: 'Clear product information and honest answers about ingredients, sourcing and seasonal stock.',
      v2Title: 'Rooted in farming',
      v2Desc: 'Built from an authentic connection with natural farming and everyday Indian kitchen essentials.',
      v3Title: 'Talk before you order',
      v3Desc: 'Confirm current batch price, pack weight and delivery area directly with us on WhatsApp.',
      certNote: '<b>About our brand &amp; claims:</b> “Kushai Naturals” is our brand name. Organic certification or chemical-free claims apply only where supported by product-specific documentation. Feel free to ask us for details on any product.',
      cntEyebrow: 'SAY HELLO',
      cntTitle: 'Questions about a product?<br><em>We’re one message away.</em>',
      cntLead: 'For current availability, bulk enquiries, pricing or delivery details, connect with Kushai Naturals directly on WhatsApp.',
      cntBtn: 'Chat on WhatsApp',
      lblAddress: 'BUSINESS ADDRESS',
      valAddress: '26, Tagore Nagar, near Bhaskar Market,<br>Jalgaon – 425001, Maharashtra, India<br>FSSAI Lic. No.: 21525073001214',
      linkMaps: 'Open in Google Maps ↗',
      lblPhone: 'PHONE / WHATSAPP',
      linkMsg: 'Send a message ↗',
      lblCatalog: 'WHATSAPP CATALOG',
      valCatalog: 'Browse current listings and enquire directly.',
      linkCatalog: 'View catalog ↗',
      footerTag: 'Thoughtful food. Clear information. Direct connection.',
      footerPrivacy: 'Privacy',
      footerCatalog: 'Catalog',
      footerRights: 'Kushai Naturals. All rights reserved.',
      footerPlace: 'Jalgaon, Maharashtra, India · Available in EN / मराठी / हिन्दी',
      footerDisclaimer: 'Product details and prices are indicative of the shared WhatsApp catalog and may change. Product availability, ingredients, pack size, certification, shipping and final price must be confirmed with Kushai Naturals. This website does not process online payments or store personal data.',
      drawerTitle: 'Your Order Basket',
      lblCustName: 'Your Name (Optional)',
      phCustName: 'Enter your name',
      lblCustCity: 'Delivery Area / City (Optional)',
      phCustCity: 'e.g. Jalgaon / Pune / Mumbai',
      lblDeliveryPref: 'Order Preference',
      optDelivery: 'Home delivery enquiry',
      optPickup: 'Pickup from Tagore Nagar, Jalgaon',
      estTotal: 'Estimated Catalog Total',
      btnSendOrder: 'Send Order Request on WhatsApp ↗',
      basketNote: 'No payment is collected here. Kushai Naturals confirms stock, final price & delivery charges on WhatsApp.',
      basketEmpty: 'Your basket is empty yet. Add mangoes, spices, honey, or a combo pack to send a single combined WhatsApp order!'
    },
    mr: {
      pageTitle: 'कुशाई नॅचरल्स (Kushai Naturals) | नैसर्गिक व शुद्ध अन्नपदार्थ',
      topTagline: 'शेतीतून थेट तुमच्या स्वयंपाकघरात · जळगाव · FSSAI परवाना क्र. 21525073001214',
      brandName: 'कुशाई',
      brandSub: 'नॅचरल्स',
      navHome: 'मुख्य पान',
      navProducts: 'उत्पादने',
      navCombos: 'कॉम्बो पॅक्स',
      navStory: 'आमची गोष्ट',
      navContact: 'संपर्क',
      langLabel: 'भाषा',
      basketBtn: 'बास्केट',
      heroEyebrow: 'शुद्ध अन्न · विचारपूर्वक शेती',
      heroTitle: 'निसर्गाच्या जवळ.<br><em>योग्य निवडीतून उत्तम आरोग्य.</em>',
      heroText: 'कुशाई नॅचरल्स हा जळगावमधील नैसर्गिक शेती व खाद्यपदार्थांचा उपक्रम आहे. ताजी फळे, मध आणि घरगुती मसाले थेट WhatsApp वरून मागवा.',
      heroCta1: 'उत्पादने पहा',
      heroCta2: 'WhatsApp कॅटलॉग',
      heroPt1: '● थेट शेतकरी संपर्क',
      heroPt2: '● हंगामी ताजे उत्पादन',
      heroPt3: '● जळगाव, महाराष्ट्र',
      hudBrand: 'कुशाई नॅचरल्स',
      hudFloatBadge: 'शुद्ध · थेट शेतातून',
      hudFresh: 'शुद्ध पॅन्ट्री · जळगाव',
      hudTitle: 'काळजीने पिकवलेले, प्रेमाने दिलेले',
      hudSub: 'आंबे · मसाले · नैसर्गिक व शुद्ध मध',
      hudDrag: '३D मध्ये फिरवण्यासाठी ड्रॅग करा ↻',
      heroBand: 'हंगामी फळे <i>✳</i> घरगुती मसाले <i>✳</i> नैसर्गिक मध <i>✳</i> लोणचे व तूप <i>✳</i> फार्म पॅन्ट्री',
      introEyebrow: 'आमच्याविषयी',
      introTitle: 'प्रत्येक पदार्थाची गोष्ट.<br><em>उद्देशपूर्ण नैसर्गिक शेती.</em>',
      introP1: 'कुशाई नॅचरल्सची सुरुवात नैसर्गिक शेतीच्या आवडीतून झाली—लोकांपर्यंत विश्वासार्ह, शुद्ध आणि दर्जेदार खाद्यपदार्थ सहज पोहोचावेत हा आमचा उद्देश आहे.',
      introP2: 'हंगामी आंबे, फळे, मध, हळद पावडर, मिरची पावडर, लोणचे आणि तूप याबद्दल तुम्ही बॅच, पॅक साइज आणि डिलिव्हरीची माहिती थेट विचारू शकता.',
      introLink: 'आमची गोष्ट वाचा',
      prodEyebrow: 'कुशाई निवड',
      prodTitle: 'आमच्या शेतापासून<br><em>तुमच्या घरापर्यंत.</em>',
      prodLead: 'एकापेक्षा जास्त उत्पादने एकत्र मागवण्यासाठी तुमच्या WhatsApp बास्केटमध्ये जोडा किंवा थेट चौकशी करा.',
      fltAll: 'सर्व उत्पादने',
      fltProduce: 'ताजी फळे',
      fltSpices: 'मसाले',
      fltHoney: 'मध',
      tagSeasonal: 'हंगामी · आम्रपाली',
      typeProduce: 'ताजी फळे',
      typeSpices: 'मसाले',
      typeHoney: 'मध',
      p1Title: 'फार्म ताजे आम्रपाली आंबे',
      p1Desc: 'स्वत:च्या फार्म हाऊसमधील गोड व रसाळ आम्रपाली आंबे. उपलब्ध लॉट, बॉक्स व डिलिव्हरीसाठी चौकशी करा.',
      p2Title: 'हळद पावडर · ५०० ग्रॅम',
      p2Desc: 'शुद्ध खानदेशी हळद पावडर (FSSAI क्र. 21525073001214). ताज्या बॅचची माहिती विचारा.',
      p3Title: 'मिरची पावडर · ५०० ग्रॅम',
      p3Desc: 'शुद्ध खानदेशी लाल मिरची पावडर (FSSAI क्र. 21525073001214). तिखटपणा व स्टॉकबद्दल खात्री करा.',
      p4Title: 'कुशाई नॅचरल मध',
      p4Desc: 'नैसर्गिक व प्रक्रिया न केलेले मध. पॅक वजन व बॅच तपशिलासाठी संपर्क साधा.',
      p5Title: 'कुशाई शुद्ध मध',
      p5Desc: 'कुटुंबासाठी उपयुक्त शुद्ध मधाचा पॅक. पॅक साइज व उपलब्धता तपासा.',
      p6Title: 'मध · ५० ग्रॅम',
      p6Desc: 'प्रवासासाठी किंवा चव पाहण्यासाठी सोयीस्कर ५० ग्रॅम मधाची बाटली.',
      catalogPrice: 'कॅटलॉग दर*',
      btnAddBasket: '+ बास्केटमध्ये टाका',
      comboEyebrow: 'लोकप्रिय फार्म पॅक्स',
      comboTitle: 'लोकप्रिय किचन कॉम्बोज',
      comboLead: 'फक्त एका क्लिकमध्ये तयार कॉम्बो बास्केटमध्ये जोडा आणि एकत्र WhatsApp ऑर्डर पाठवा.',
      c1Title: 'मसाला जोडी पॅक',
      c1Desc: 'हळद पावडर (५०० ग्रॅम) + मिरची पावडर (५०० ग्रॅम)',
      c2Title: 'हनी टेस्टिंग ट्रायो',
      c2Desc: 'कुशाई नॅचरल मध + शुद्ध मध + ५० ग्रॅम मिनी पॅक',
      c3Title: 'सकाळचा ऑर्चर्ड बॉक्स',
      c3Desc: 'ताजे फार्म आंबे + कुशाई नॅचरल मध',
      btnAddPack: 'पॅक जोडा +',
      moreText: 'हंगामी फळे, भाजीपाला, घरगुती लोणचे किंवा तूप हवे आहे का?',
      moreCta: 'इतर पदार्थांची चौकशी करा',
      catalogNote: '*वरील दर शेअर केलेल्या WhatsApp कॅटलॉगवरून घेतलेले आहेत. अंतिम दर, वजन, स्टॉक आणि डिलिव्हरी शुल्क कुशाई नॅचरल्ससोबत WhatsApp वर निश्चित करा.',
      storyCircle: 'निसर्गाची<br><b>काळजी</b>',
      storyBadge: 'कुशाई नॅचरल्स · जळगाव',
      storyEyebrow: 'आमची मुळे',
      storyTitle: 'छोटी सुरुवात.<br><em>विश्वासार्ह प्रवास.</em>',
      storyP1: 'नैसर्गिक शेती आणि शुद्ध अन्नपदार्थ, फळे, मध, लोणचे व तूप याबद्दलच्या आवडीतून आम्ही कुशाई नॅचरल्स सुरू केले.',
      storyP2: 'ग्राहकांना उत्पादनाची अचूक माहिती मिळाली पाहिजे यावर आमचा विश्वास आहे. ऑर्डर करण्यापूर्वी स्रोत, बॅच आणि पॅकिंगबद्दल निःसंकोच विचारा.',
      pr1Title: 'स्पष्ट उत्पादन माहिती',
      pr1Sub: 'ऑर्डरपूर्वी स्रोत, बॅच आणि पॅक साइज विचारा.',
      pr2Title: 'हंगामी उपलब्धता',
      pr2Sub: 'ताजी फळे नैसर्गिक हंगामावर अवलंबून असतात.',
      pr3Title: 'थेट WhatsApp संपर्क',
      pr3Sub: 'स्टॉक, किंमत आणि डिलिव्हरीची वैयक्तिक पुष्टी.',
      valEyebrow: 'आमचा दृष्टिकोन',
      valTitle: 'घरात काय आणताय,<br><em>ते जाणून घ्या.</em>',
      v1Title: 'पारदर्शकता प्रथम',
      v1Desc: 'घटक, स्रोत आणि हंगामी उपलब्धतेबद्दल प्रामाणिक आणि स्पष्ट उत्तरे.',
      v2Title: 'शेतीशी नाते',
      v2Desc: 'नैसर्गिक शेती आणि भारतीय स्वयंपाकघरातील दैनंदिन गरजांशी जोडलेले.',
      v3Title: 'ऑर्डरपूर्वी संवाद',
      v3Desc: 'WhatsApp वर थेट बोलून ताजा दर, वजन आणि डिलिव्हरी क्षेत्र निश्चित करा.',
      certNote: '<b>ब्रँड व दाव्यांबद्दल:</b> “कुशाई नॅचरल्स (Kushai Naturals)” हे आमचे ब्रँड नाव आहे. सेंद्रिय प्रमाणपत्र किंवा रसायनमुक्त दावे केवळ संबंधित प्रमाणित उत्पादनांपुरते लागू आहेत.',
      cntEyebrow: 'संपर्क साधा',
      cntTitle: 'उत्पादनाबाबत प्रश्न आहेत?<br><em>फक्त एक मेसेज करा.</em>',
      cntLead: 'ताजा स्टॉक, घाऊक मागणी, दर किंवा डिलिव्हरी माहितीसाठी कुशाई नॅचरल्सशी थेट WhatsApp वर बोला.',
      cntBtn: 'WhatsApp वर चॅट करा',
      lblAddress: 'पत्ता',
      valAddress: '२६, टागोर नगर, भास्कर मार्केट जवळ,<br>जळगाव – ४२५००१, महाराष्ट्र, भारत<br>FSSAI परवाना क्र.: 21525073001214',
      linkMaps: 'Google Maps वर पहा ↗',
      lblPhone: 'फोन / WHATSAPP',
      linkMsg: 'मेसेज पाठवा ↗',
      lblCatalog: 'WHATSAPP कॅटलॉग',
      valCatalog: 'सध्याची उत्पादने पहा आणि थेट विचारा.',
      linkCatalog: 'कॅटलॉग पहा ↗',
      footerTag: 'शुद्ध अन्न. स्पष्ट माहिती. थेट संपर्क.',
      footerPrivacy: 'गोपनीयता',
      footerCatalog: 'कॅटलॉग',
      footerRights: 'कुशाई नॅचरल्स (Kushai Naturals). सर्व हक्क राखीव.',
      footerPlace: 'जळगाव, महाराष्ट्र, भारत · EN / मराठी / हिन्दी मध्ये उपलब्ध',
      footerDisclaimer: 'उत्पादनांचे तपशील व दर कॅटलॉगनुसार सूचक आहेत. अंतिम दर, स्टॉक आणि डिलिव्हरी कुशाई नॅचरल्सकडून निश्चित केली जाईल.',
      drawerTitle: 'तुमची ऑर्डर बास्केट',
      lblCustName: 'तुमचे नाव (ऐच्छिक)',
      phCustName: 'तुमचे नाव लिहा',
      lblCustCity: 'डिलिव्हरी शहर / पत्ता (ऐच्छिक)',
      phCustCity: 'उदा. जळगाव / पुणे / मुंबई',
      lblDeliveryPref: 'ऑर्डर प्रकार',
      optDelivery: 'होम डिलिव्हरी चौकशी',
      optPickup: 'टागोर नगर, जळगाव येथून पिकअप',
      estTotal: 'अंदाजे कॅटलॉग एकूण',
      btnSendOrder: 'WhatsApp वर ऑर्डर पाठवा ↗',
      basketNote: 'येथे कोणतेही पेमेंट घेतले जात नाही. कुशाई नॅचरल्स WhatsApp वर स्टॉक व अंतिम रक्कम कळवेल.',
      basketEmpty: 'तुमची बास्केट रिकामी आहे. एकत्र ऑर्डर पाठवण्यासाठी आंबे, मसाले, मध किंवा कॉम्बो पॅक निवडा!'
    },
    hi: {
      pageTitle: 'कुशाई नेचरल्स (Kushai Naturals) | प्राकृतिक और शुद्ध खाद्य उत्पाद',
      topTagline: 'खेत से सीधे आपके घर तक · जलगांव · FSSAI लाइसेंस 21525073001214',
      brandName: 'कुशाई',
      brandSub: 'नेचरल्स',
      navHome: 'मुख्य पृष्ठ',
      navProducts: 'उत्पाद',
      navCombos: 'फार्म पैक्स',
      navStory: 'हमारी कहानी',
      navContact: 'संपर्क',
      langLabel: 'भाषा',
      basketBtn: 'बास्केट',
      heroEyebrow: 'शुद्ध भोजन · संवेदनशील खेती',
      heroTitle: 'प्रकृति के करीब.<br><em>बेहतर चुनाव से स्वस्थ जीवन.</em>',
      heroText: 'कुशाई नेचरल्स जलगांव स्थित एक प्राकृतिक कृषि पहल है, जहाँ से आप ताजे फल, शुद्ध शहद और रोजमर्रा के मसाले सीधे WhatsApp पर मंगवा सकते हैं।',
      heroCta1: 'उत्पाद देखें',
      heroCta2: 'WhatsApp कैटलॉग',
      heroPt1: '● सीधे फार्म से संपर्क',
      heroPt2: '● मौसमी ताजा उपज',
      heroPt3: '● जलगांव, महाराष्ट्र',
      hudBrand: 'कुशाई नेचरल्स',
      hudFloatBadge: 'शुद्ध · सीधे फार्म से',
      hudFresh: 'शुद्ध पैंट्री · जलगांव',
      hudTitle: 'देखभाल से उगाया, विश्वास से साझा',
      hudSub: 'आम · मसाले · प्राकृतिक व शुद्ध शहद',
      hudDrag: '3D में घुमाने के लिए ड्रैग करें ↻',
      heroBand: 'मौसमी फल <i>✳</i> पिसे मसाले <i>✳</i> प्राकृतिक शहद <i>✳</i> अचार व घी <i>✳</i> फार्म पैंट्री',
      introEyebrow: 'हमारे बारे में',
      introTitle: 'हर उत्पाद की एक कहानी.<br><em>उद्देश्यपूर्ण प्राकृतिक खेती.</em>',
      introP1: 'कुशाई नेचरल्स की शुरुआत प्राकृतिक खेती के प्रति लगाव और एक सरल उद्देश्य से हुई—ताकि शुद्ध व विश्वसनीय खाद्य उत्पाद आसानी से मिल सकें।',
      introP2: 'मौसमी आम, फल, शहद, हल्दी, मिर्च पाउडर, अचार और घी के लिए आप सीधे बैच, पैक साइज और डिलीवरी की जानकारी पूछ सकते हैं।',
      introLink: 'हमारी कहानी पढ़ें',
      prodEyebrow: 'कुशाई चयन',
      prodTitle: 'हमारे खेत से<br><em>आपके घर तक.</em>',
      prodLead: 'एक साथ कई उत्पाद ऑर्डर करने के लिए अपने WhatsApp बास्केट में जोड़ें, या किसी भी उत्पाद पर सीधे पूछताछ करें।',
      fltAll: 'सभी उत्पाद',
      fltProduce: 'ताजे फल',
      fltSpices: 'मसाले',
      fltHoney: 'शहद',
      tagSeasonal: 'मौसमी · आम्रपाली',
      typeProduce: 'ताजे फल',
      typeSpices: 'मसाले',
      typeHoney: 'शहद',
      p1Title: 'ताजे आम्रपाली आम',
      p1Desc: 'फार्म से सीधे रसीले और स्वादिष्ट आम्रपाली आम। उपलब्ध लॉट, बॉक्स और डिलीवरी के लिए पूछताछ करें।',
      p2Title: 'हल्दी पाउडर · 500 ग्राम',
      p2Desc: 'शुद्ध खानदेशी हल्दी पाउडर (FSSAI लाइसेंस 21525073001214)। ताजे बैच की जानकारी लें।',
      p3Title: 'मिर्च पाउडर · 500 ग्राम',
      p3Desc: 'शुद्ध खानदेशी लाल मिर्च पाउडर (FSSAI लाइसेंस 21525073001214)। ताजे स्टॉक के लिए संपर्क करें।',
      p4Title: 'कुशाई नेचरल शहद',
      p4Desc: 'हमारे कैटलॉग में प्राकृतिक, बिना प्रोसेस किया हुआ शहद। पैक वजन और बैच विवरण पूछें।',
      p5Title: 'कुशाई शुद्ध शहद',
      p5Desc: 'कुशाई नेचरल्स का पारिवारिक पैक। स्रोत, वजन और उपलब्धता की पुष्टि करें।',
      p6Title: 'शहद · 50 ग्राम',
      p6Desc: 'टेस्टिंग और यात्रा के लिए सुविधाजनक 50 ग्राम का छोटा जार।',
      catalogPrice: 'कैटलॉग मूल्य*',
      btnAddBasket: '+ बास्केट में जोड़ें',
      comboEyebrow: 'पसंदीदा फार्म पैक्स',
      comboTitle: 'लोकप्रिय किचन कॉम्बो',
      comboLead: 'एक क्लिक में तैयार कॉम्बो चुनें और WhatsApp बास्केट से पूरा ऑर्डर एक साथ भेजें।',
      c1Title: 'जरूरी मसाला जोड़ी',
      c1Desc: 'हल्दी पाउडर (500 ग्राम) + मिर्च पाउडर (500 ग्राम)',
      c2Title: 'शहद टेस्टिंग ट्रायो',
      c2Desc: 'कुशाई नेचरल शहद + शुद्ध शहद + 50 ग्राम मिनी पैक',
      c3Title: 'मॉर्निंग ऑर्चर्ड बॉक्स',
      c3Desc: 'ताजे फार्म आम + कुशाई नेचरल शहद',
      btnAddPack: 'पैक जोड़ें +',
      moreText: 'क्या आप मौसमी फल, सब्जियां, घर का अचार या घी ढूंढ रहे हैं?',
      moreCta: 'अन्य उत्पादों के बारे में पूछें',
      catalogNote: '*ऊपर दिए गए मूल्य साझा किए गए WhatsApp कैटलॉग पर आधारित हैं। वर्तमान मूल्य, स्टॉक और डिलीवरी शुल्क की पुष्टि कुशाई नेचरल्स से करें।',
      storyCircle: 'प्रकृति की<br><b>देखभाल</b>',
      storyBadge: 'कुशाई नेचरल्स · जलगांव',
      storyEyebrow: 'हमारी जड़ें',
      storyTitle: 'एक छोटी शुरुआत.<br><em>एक सार्थक यात्रा.</em>',
      storyP1: 'हमने प्राकृतिक खेती और शुद्ध खाद्य सामग्री, फल, सब्जियां, शहद, अचार व घी की उपलब्धता बढ़ाने के लिए कुशाई नेचरल्स शुरू किया।',
      storyP2: 'ग्राहकों को स्पष्ट जानकारी मिलनी चाहिए—ऑर्डर से पहले उत्पाद के स्रोत, पैक साइज और प्रमाणन के बारे में बेझिझक पूछें।',
      pr1Title: 'स्पष्ट उत्पाद विवरण',
      pr1Sub: 'ऑर्डर से पहले स्रोत, बैच और पैक आकार पूछें।',
      pr2Title: 'मौसमी उपलब्धता',
      pr2Sub: 'ताजे फल प्राकृतिक मौसम पर निर्भर करते हैं।',
      pr3Title: 'सीधा WhatsApp संवाद',
      pr3Sub: 'स्टॉक, कीमत और डिलीवरी की सीधी पुष्टि।',
      valEyebrow: 'हमारा दृष्टिकोण',
      valTitle: 'जानें कि आप घर<br><em>क्या ला रहे हैं.</em>',
      v1Title: 'पारदर्शिता पहले',
      v1Desc: 'सामग्री, स्रोत और मौसमी स्टॉक के बारे में स्पष्ट और ईमानदार जानकारी।',
      v2Title: 'खेती से जुड़ाव',
      v2Desc: 'प्राकृतिक खेती और भारतीय रसोई की रोजमर्रा की जरूरतों से जुड़ा।',
      v3Title: 'ऑर्डर से पहले बात करें',
      v3Desc: 'WhatsApp पर वर्तमान कीमत, पैक वजन और डिलीवरी क्षेत्र की पुष्टि करें।',
      certNote: '<b>ब्रांड व दावों के बारे में:</b> “कुशाई नेचरल्स (Kushai Naturals)” हमारा ब्रांड नाम है। ऑर्गेनिक प्रमाणन या केमिकल-मुक्त दावे केवल प्रमाणित उत्पादों पर ही लागू होते हैं।',
      cntEyebrow: 'संपर्क करें',
      cntTitle: 'उत्पाद के बारे में सवाल हैं?<br><em>बस एक संदेश दूर हैं।</em>',
      cntLead: 'ताजा उपलब्धता, थोक पूछताछ, कीमत या डिलीवरी जानकारी के लिए कुशाई नेचरल्स से WhatsApp पर जुड़ें।',
      cntBtn: 'WhatsApp पर चैट करें',
      lblAddress: 'व्यावसायिक पता',
      valAddress: '26, टैगोर नगर, भास्कर मार्केट के पास,<br>जलगांव – 425001, महाराष्ट्र, भारत<br>FSSAI लाइसेंस नं.: 21525073001214',
      linkMaps: 'Google Maps में खोलें ↗',
      lblPhone: 'फोन / WHATSAPP',
      linkMsg: 'संदेश भेजें ↗',
      lblCatalog: 'WHATSAPP कैटलॉग',
      valCatalog: 'वर्तमान उत्पाद देखें और सीधे पूछताछ करें।',
      linkCatalog: 'कैटलॉग देखें ↗',
      footerTag: 'सच्चा भोजन। स्पष्ट जानकारी। सीधा संपर्क।',
      footerPrivacy: 'गोपनीयता',
      footerCatalog: 'कैटलॉग',
      footerRights: 'कुशाई नेचरल्स (Kushai Naturals)। सर्वाधिकार सुरक्षित।',
      footerPlace: 'जलगांव, महाराष्ट्र, भारत · EN / मराठी / हिन्दी में उपलब्ध',
      footerDisclaimer: 'उत्पाद विवरण और मूल्य कैटलॉग के अनुसार सांकेतिक हैं। अंतिम कीमत, स्टॉक और डिलीवरी कुशाई नेचरल्स द्वारा पुष्टि के बाद तय होगी।',
      drawerTitle: 'आपका ऑर्डर बास्केट',
      lblCustName: 'आपका नाम (वैकल्पिक)',
      phCustName: 'अपना नाम लिखें',
      lblCustCity: 'डिलीवरी शहर / क्षेत्र (वैकल्पिक)',
      phCustCity: 'जैसे जलगांव / पुणे / मुंबई',
      lblDeliveryPref: 'ऑर्डर प्राथमिकता',
      optDelivery: 'होम डिलीवरी पूछताछ',
      optPickup: 'टैगोर नगर, जलगांव से पिकअप',
      estTotal: 'अनुमानित कैटलॉग कुल',
      btnSendOrder: 'WhatsApp पर ऑर्डर भेजें ↗',
      basketNote: 'यहां कोई ऑनलाइन भुगतान नहीं लिया जाता। कुशाई नेचरल्स WhatsApp पर स्टॉक व अंतिम शुल्क की पुष्टि करेगा।',
      basketEmpty: 'आपका बास्केट अभी खाली है। एक साथ ऑर्डर भेजने के लिए आम, मसाले, शहद या कोई कॉम्बो पैक जोड़ें!'
    }
  };

  const COMBOS = {
    'spice-duo': [
      { id: 'turmeric', product: 'Turmeric Powder (500 g)', price: 230, unit: '500 g' },
      { id: 'chilli', product: 'Chilli Powder (500 g)', price: 220, unit: '500 g' }
    ],
    'honey-trio': [
      { id: 'natural-honey', product: 'Kushai Natural Honey', price: 180, unit: 'Pack size to confirm' },
      { id: 'pure-honey', product: 'Kushai Pure Honey', price: 360, unit: 'Pack size to confirm' },
      { id: 'mini-honey', product: 'Honey (50 g)', price: 36, unit: '50 g' }
    ],
    'orchard-box': [
      { id: 'mango', product: 'Farm Fresh Amrapali Mango', price: 200, unit: 'Unit/box to confirm' },
      { id: 'natural-honey', product: 'Kushai Natural Honey', price: 180, unit: 'Pack size to confirm' }
    ]
  };

  let currentLang = 'en';
  const basket = new Map();

  // Language Switcher
  function getInitialLanguage() {
    try {
      const param = new URLSearchParams(window.location.search).get('lang');
      if (param && TRANSLATIONS[param]) return param;
      const saved = localStorage.getItem(LANG_KEY);
      if (saved && TRANSLATIONS[saved]) return saved;
    } catch (_) {}
    return 'en';
  }

  function applyLanguage(lang) {
    if (!TRANSLATIONS[lang]) lang = 'en';
    currentLang = lang;
    const dict = TRANSLATIONS[lang];
    document.documentElement.lang = lang;
    document.title = dict.pageTitle;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key] !== undefined) el.textContent = dict[key];
    });
    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const key = el.getAttribute('data-i18n-html');
      if (dict[key] !== undefined) el.innerHTML = dict[key];
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (dict[key] !== undefined) el.setAttribute('placeholder', dict[key]);
    });
    document.querySelectorAll('.lang-btn').forEach((btn) => {
      const active = btn.dataset.lang === lang;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', String(active));
    });
    renderBasket();
    try { localStorage.setItem(LANG_KEY, lang); } catch (_) {}
  }

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => applyLanguage(btn.dataset.lang));
  });

  // Product Category Filters
  const filters = document.querySelectorAll('.filter');
  const productCards = document.querySelectorAll('.product-card');
  filters.forEach((button) => {
    button.addEventListener('click', () => {
      const selected = button.dataset.filter;
      filters.forEach((item) => item.classList.toggle('active', item === button));
      productCards.forEach((card) => {
        card.hidden = selected !== 'all' && card.dataset.category !== selected;
      });
    });
  });

  // Direct Single-Product WhatsApp Enquiries
  document.querySelectorAll('.direct-wa-btn').forEach((button) => {
    button.addEventListener('click', () => {
      const product = button.dataset.product || 'a product';
      const price = button.dataset.price || 'price to confirm';
      const unit = button.dataset.unit || 'pack details to confirm';
      const message = `Hello Kushai Naturals, I would like to enquire about ${product}. Catalog price shown: ${price}. Pack size: ${unit}. Please confirm current price, stock, delivery availability and charges.`;
      window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
    });
  });

  // Interactive Order Basket Drawer
  const backdrop = $('basketBackdrop');
  const basketItemsEl = $('basketItems');
  const basketCountEl = $('basketCount');
  const basketTotalEl = $('basketTotal');

  function openBasket() {
    if (!backdrop) return;
    backdrop.hidden = false;
    $('basketCloseBtn').focus();
  }

  function closeBasket() {
    if (backdrop) backdrop.hidden = true;
  }

  if ($('basketOpenBtn')) $('basketOpenBtn').addEventListener('click', openBasket);
  if ($('basketCloseBtn')) $('basketCloseBtn').addEventListener('click', closeBasket);
  if (backdrop) {
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) closeBasket();
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && backdrop && !backdrop.hidden) closeBasket();
  });

  function addItemToBasket(item) {
    const existing = basket.get(item.id);
    if (existing) {
      existing.qty += 1;
    } else {
      basket.set(item.id, { ...item, qty: 1 });
    }
    renderBasket();
  }

  function renderBasket() {
    if (!basketItemsEl || !basketCountEl || !basketTotalEl) return;
    let totalCount = 0;
    let totalAmount = 0;
    basketItemsEl.innerHTML = '';

    if (basket.size === 0) {
      const emptyDiv = document.createElement('div');
      emptyDiv.className = 'basket-empty';
      emptyDiv.textContent = (TRANSLATIONS[currentLang] || TRANSLATIONS.en).basketEmpty;
      basketItemsEl.appendChild(emptyDiv);
    } else {
      basket.forEach((item, id) => {
        totalCount += item.qty;
        totalAmount += item.price * item.qty;

        const row = document.createElement('div');
        row.className = 'basket-item';

        const info = document.createElement('div');
        const title = document.createElement('strong');
        title.textContent = item.product;
        const meta = document.createElement('small');
        meta.textContent = `₹${item.price} × ${item.qty} = ₹${item.price * item.qty} · ${item.unit}`;
        info.append(title, meta);

        const controls = document.createElement('div');
        controls.className = 'qty-controls';

        const minus = document.createElement('button');
        minus.type = 'button';
        minus.className = 'qty-btn';
        minus.textContent = '−';
        minus.setAttribute('aria-label', `Decrease ${item.product}`);
        minus.addEventListener('click', () => {
          if (item.qty <= 1) basket.delete(id);
          else item.qty -= 1;
          renderBasket();
        });

        const qtyText = document.createElement('span');
        qtyText.textContent = String(item.qty);

        const plus = document.createElement('button');
        plus.type = 'button';
        plus.className = 'qty-btn';
        plus.textContent = '+';
        plus.setAttribute('aria-label', `Increase ${item.product}`);
        plus.addEventListener('click', () => {
          item.qty += 1;
          renderBasket();
        });

        controls.append(minus, qtyText, plus);
        row.append(info, controls);
        basketItemsEl.appendChild(row);
      });
    }

    basketCountEl.textContent = String(totalCount);
    basketTotalEl.textContent = `₹${totalAmount}`;
  }

  document.querySelectorAll('.add-basket-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      addItemToBasket({
        id: btn.dataset.id,
        product: btn.dataset.product,
        price: Number(btn.dataset.price || 0),
        unit: btn.dataset.unit || ''
      });
      openBasket();
    });
  });

  document.querySelectorAll('.add-combo-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const items = COMBOS[btn.dataset.combo];
      if (!items) return;
      items.forEach((it) => addItemToBasket(it));
      openBasket();
    });
  });

  if ($('sendBasketBtn')) {
    $('sendBasketBtn').addEventListener('click', () => {
      if (basket.size === 0) {
        const msg = 'Hello Kushai Naturals, I would like to enquire about your available farm products and prices.';
        window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
        return;
      }

      const lines = ['Hello Kushai Naturals, I would like to place an order enquiry:'];
      let estTotal = 0;
      basket.forEach((item) => {
        const sub = item.price * item.qty;
        estTotal += sub;
        lines.push(`• ${item.product} × ${item.qty} (Catalog ₹${item.price} each = ₹${sub})`);
      });
      lines.push(`Estimated Catalog Total: ₹${estTotal}`);
      lines.push(`Preference: ${$('deliveryPref').value}`);
      if ($('custName').value.trim()) lines.push(`Name: ${$('custName').value.trim()}`);
      if ($('custCity').value.trim()) lines.push(`Area/City: ${$('custCity').value.trim()}`);
      lines.push('', 'Please confirm current stock, final price and delivery charges.');

      window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`, '_blank', 'noopener,noreferrer');
    });
  }

  // Mobile navigation
  const menuToggle = $('menuToggle');
  const mainNav = $('mainNav');
  if (menuToggle && mainNav) {
    menuToggle.addEventListener('click', () => {
      const isOpen = mainNav.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
      menuToggle.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
    });
    mainNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mainNav.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.setAttribute('aria-label', 'Open menu');
      });
    });
  }

  $('year').textContent = new Date().getFullYear();

  applyLanguage(getInitialLanguage());
})();
