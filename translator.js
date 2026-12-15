// translator.js - GAVAR REALTY 100% Ամբողջական Թարգմանիչ (HY / RU / EN)
const GAVAR_DICT = {
    // Ընդհանուր տերմիններ և քարտեր
    "Բոլոր առաջարկները": { ru: "Все предложения", en: "All Properties" },
    "Բնակարաններ": { ru: "Квартиры", en: "Apartments" },
    "Առանձնատներ": { ru: "Частные дома", en: "Private Houses" },
    "Վարձակալություն": { ru: "Аренда", en: "For Rent" },
    "Կոմերցիոն տարածքներ": { ru: "Коммерческая недвижимость", en: "Commercial Spaces" },
    "Կոմերցիոն": { ru: "Коммерческая", en: "Commercial" },
    "Բոլորը": { ru: "Все", en: "All" },
    "Կապ մեզ հետ": { ru: "Связаться с нами", en: "Contact Us" },
    "ԱՆՇԱՐԺ ԳՈՒՅՔԻ ԳՈՐԾԱԿԱԼՈՒԹՅՈՒՆ": { ru: "АГЕНТСТВО НЕДВИЖИМОСТИ", en: "REAL ESTATE AGENCY" },
    "🎄 Ամանորին մնաց՝": { ru: "🎄 До Нового Года:", en: "🎄 New Year Countdown:" },
    "Օր": { ru: "Дней", en: "Days" },
    "Ժամ": { ru: "Часов", en: "Hours" },
    "Րոպե": { ru: "Минут", en: "Mins" },
    "Վրկ": { ru: "Сек", en: "Secs" },
    "Սենյակներ": { ru: "Комнаты", en: "Rooms" },
    "Առավելագույն գին ($)": { ru: "Макс. цена ($)", en: "Max Price ($)" },
    "Մաքրել": { ru: "Сбросить", en: "Reset" },
    "1 սենյակ": { ru: "1 комната", en: "1 Room" },
    "2 սենյակ": { ru: "2 комнаты", en: "2 Rooms" },
    "3 սենյակ": { ru: "3 комнаты", en: "3 Rooms" },
    "4+ սենյակ": { ru: "4+ комнат", en: "4+ Rooms" },
    "Նշված պայմաններով գույք չի գտնվել։": { ru: "По выбранным параметрам ничего не найдено.", en: "No properties found matching your criteria." },
  
    // Բեջեր և բնութագրեր
    "🎄 Տոնական գին": { ru: "🎄 Праздничная цена", en: "🎄 Holiday Price" },
    "Վաճառվում է": { ru: "Продается", en: "For Sale" },
    "Ավտոտնակով": { ru: "С гаражом", en: "With Garage" },
    "Կահավորված": { ru: "С мебелью", en: "Furnished" },
    "Առևտրային տարածք": { ru: "Торговая площадь", en: "Retail Space" },
    "Առաջին գիծ": { ru: "Первая линия", en: "First Line" },
    "Առանձին մուտք": { ru: "Отдельный вход", en: "Private Entrance" },
  
    // Property.html բնութագրեր և հարմարություններ
    "Մակերես": { ru: "Площадь", en: "Area" },
    "Հարկ": { ru: "Этаж", en: "Floor" },
    "Շինության տիպ": { ru: "Тип здания", en: "Building Type" },
    "Վերանորոգում": { ru: "Ремонт", en: "Renovation" },
    "Առավելություն": { ru: "Преимущество", en: "Advantage" },
    "Կահույք": { ru: "Мебель", en: "Furniture" },
    "Տեխնիկա": { ru: "Техника", en: "Appliances" },
    "Ժամկետ": { ru: "Срок", en: "Term" },
    "Նշանակությունը": { ru: "Назначение", en: "Purpose" },
    "Ընդհանուր մակերես": { ru: "Общая площадь", en: "Total Area" },
    "Առաստաղի բարձրություն": { ru: "Высота потолков", en: "Ceiling Height" },
    "Վիճակ": { ru: "Состояние", en: "Condition" },
    "Ավտոկայանատեղի": { ru: "Парковка", en: "Parking" },
  
    // Արժեքներ (Specs values & Features)
    "Քարե": { ru: "Каменное", en: "Stone" },
    "Պանելային": { ru: "Панельное", en: "Panel" },
    "Նորակառույց": { ru: "Новостройка", en: "New Building" },
    "Կոսմետիկ": { ru: "Косметический", en: "Cosmetic" },
    "Կապիտալ": { ru: "Капитальный", en: "Capital" },
    "Վերանորոգված": { ru: "Отремонтировано", en: "Renovated" },
    "Մաքուր վիճակ": { ru: "Чистое состояние", en: "Clean Condition" },
    "Առկա է": { ru: "Есть", en: "Available" },
    "Երկարաժամկետ": { ru: "Долгосрочно", en: "Long-term" },
    "Մեծ մակերես": { ru: "Большая площадь", en: "Large Area" },
    "Մշտական ջուր": { ru: "Постоянная вода", en: "Constant Water" },
    "Բնական գազ": { ru: "Природный газ", en: "Natural Gas" },
    "Էլեկտրականություն": { ru: "Электричество", en: "Electricity" },
    "Ավտոտնակ": { ru: "Гараж", en: "Garage" },
    "Արևկողմ դիրք": { ru: "Солнечная сторона", en: "Sunny Side" },
    "Արևկողմ": { ru: "Солнечная сторона", en: "Sunny" },
    "Բաց պատշգամբ": { ru: "Открытый балкон", en: "Open Balcony" },
    "Անհատական ջեռուցում": { ru: "Индивидуальное отопление", en: "Individual Heating" },
    "Ընդարձակ հյուրասենյակ": { ru: "Просторная гостиная", en: "Spacious Living Room" },
    "Անվճար խորհրդատվություն": { ru: "Бесплатная консультация", en: "Free Consultation" },
    "Կենցաղային տեխնիկա": { ru: "Бытовая техника", en: "Household Appliances" },
    "Մշտական ջուր և գազ": { ru: "Постоянная вода и газ", en: "Constant Water & Gas" },
    "Ջեռուցման համակարգ": { ru: "Система отопления", en: "Heating System" },
    "Առանձին մուտք փողոցից": { ru: "Отдельный вход с улицы", en: "Separate Street Entrance" },
    "Վիտրաժային պատուհաններ": { ru: "Витражные окна", en: "Stained-Glass Windows" },
    "Եռաֆազ հոսանք": { ru: "Трехфазное электричество", en: "Three-Phase Power" },
    "Սանհանգույց": { ru: "Санузел", en: "Bathroom" },
    "Անվտանգության համակարգ": { ru: "Система безопасности", en: "Security System" },
    "Առևտրային / Գրասենյակային": { ru: "Торговое / Офисное", en: "Retail / Office" },
  
    // Footer & Modal
    "✨ ՕՐՎԱ ՀԱՋՈՂԱԿ ԱՌԱՋԱՐԿԸ ✨": { ru: "✨ ПРЕДЛОЖЕНИЕ ДНЯ ✨", en: "✨ LUCKY OFFER OF THE DAY ✨" },
    "ԴԻՏԵԼ ԱՅՍ ԳՈՒՅՔԸ": { ru: "ПОСМОТРЕТЬ ОБЪЕКТ", en: "VIEW THIS PROPERTY" },
    "Անշարժ գույքի առք, վաճառք և վարձակալություն Գավառում և հարակից գյուղերում՝ առանց միջնորդավճարի և կանխավճարի։": {
      ru: "Покупка, продажа и аренда недвижимости в Гаваре и близлежащих селах — без комиссии и предоплаты.",
      en: "Buying, selling, and renting real estate in Gavar and nearby villages — with no agency fee or upfront payment."
    },
    "📍 Գավառ, Կենտրոնական Հրապարակ 4": {
      ru: "📍 Гавар, Центральная площадь 4",
      en: "📍 Gavar, Central Square 4"
    }
  };
  
  // Ֆունկցիա, որը թարգմանում է ցանկացած հայերեն տեքստ կամ նախադասություն
  function translateText(text, lang) {
    if (!text || lang === "hy") return text;
    const trimmed = text.trim();
  
    // 1. Եթե ճիշտ համընկնում կա բառարանում
    if (GAVAR_DICT[trimmed] && GAVAR_DICT[trimmed][lang]) {
      return GAVAR_DICT[trimmed][lang];
    }
  
    // 2. Եթե նախադասության կամ քարտի տեքստի մեջ կան բառեր/չափումներ (օր․՝ "3 Սենյակ, 78 քմ, 5-րդ հարկ")
    let res = text;
  
    // Կարգավորում ենք բառակապակցությունները
    const replacements = lang === "ru" ? [
      [/Անշարժ գույքի առք, վաճառք և վարձակալություն Գավառում և հարակից գյուղերում՝ առանց միջնորդավճարի և կանխավճարի։/g, "Покупка, продажа и аренда недвижимости в Гаваре и близлежащих селах — без комиссии и предоплаты."],
      [/Կենտրոնական Հրապարակ/g, "Центральная площадь"],
      [/Ա\.\s*Ոսկանյան\s*Փողոց/gi, "ул. А. Восканяна"],
      [/Զորավար\s*Անդրանիկի\s*փողոց/gi, "ул. Зоравара Андраника"],
      [/Արծրունի\s*Եղբայրների\s*Փողոց/gi, "ул. Братьев Арцруни"],
      [/Սայադյան\s*փողոց/gi, "ул. Саядяна"],
      [/Գավառի կենտրոնում/g, "в центре Гавара"],
      [/Գավառում/g, "в Гаваре"],
      [/Գավառ/g, "Гавар"],
      [/Փողոց|փողոց/g, "улица"],
      [/Սենյականոց բնակարան/gi, "комн. квартира"],
      [/սենյականոց բնակարան/gi, "комн. квартира"],
      [/ընդարձակ բնակարան/gi, "просторная квартира"],
      [/Կոմերցիոն տարածք/gi, "Коммерческое помещение"],
      [/Առանձնատուն/gi, "Частный дом"],
      [/Ավտոտնակով/gi, "с гаражом"],
      [/\(Վարձով\)/gi, "(Аренда)"],
      [/Սենյակ|սենյակ/g, "комн."],
      [/քմ/g, "кв.м"],
      [/\-րդ հարկ|\-րդ Հարկ/g, "-й этаж"],
      [/հարկ/g, "этаж"],
      [/\/ ամիս/g, "/ мес."],
      [/գույք/g, "объектов"],
      [/Բնակարան • Վաճառք/g, "Квартира • Продажа"],
      [/Բնակարան • Վարձակալություն/g, "Квартира • Аренда"],
      [/Կոմերցիոն • Վաճառք/g, "Коммерческая • Продажа"],
      [/Կոմերցիոն • Վարձակալություն/g, "Коммерческая • Аренда"],
      [/Առանձնատուն • Վաճառք/g, "Дом • Продажа"],
      [/Վաճառվում է/g, "Продается"],
      [/Երկարաժամկետ վարձակալության է տրվում/g, "Сдается в долгосрочную аренду"],
      [/Առանց միջնորդավճարի։/g, "Без комиссии агентства."],
      [/Գնի մեջ ներառված է նաև ավտոտնակը։/g, "В стоимость также включен гараж."],
      [/լուսավոր և ընդարձակ բնակարան/g, "светлая и просторная квартира"],
      [/ունի հարմարավետ դասավորվածություն, մշտական ջուր և գազ։/g, "имеет удобную планировку, постоянную воду и газ."],
      [/Հարմար է մեծ ընտանիքի համար, սենյակները առանձին են և լուսավոր։/g, "Подходит для большой семьи, комнаты раздельные и светлые."],
      [/Ապահովված է անհրաժեշտ կահույքով և կոմունալ բոլոր հարմարություններով։/g, "Обеспечена необходимой мебелью и всеми коммунальными удобствами."],
      [/բազմաֆունկցիոնալ կոմերցիոն տարածք/g, "многофункциональное коммерческое помещение"],
      [/ամենաբանուկ հատվածում՝ առաջին գծում։/g, "в самой оживленной части — на первой линии."]
    ] : [
      [/Անշարժ գույքի առք, վաճառք և վարձակալություն Գավառում և հարակից գյուղերում՝ առանց միջնորդավճարի և կանխավճարի։/g, "Buying, selling, and renting real estate in Gavar and nearby villages — with no agency fee or upfront payment."],
      [/Կենտրոնական Հրապարակ/g, "Central Square"],
      [/Ա\.\s*Ոսկանյան\s*Փողոց/gi, "A. Voskanyan St."],
      [/Զորավար\s*Անդրանիկի\s*փողոց/gi, "Zoravar Andranik St."],
      [/Արծրունի\s*Եղբայրների\s*Փողոց/gi, "Artsruni Brothers St."],
      [/Սայադյան\s*փողոց/gi, "Sayadyan St."],
      [/Գավառի կենտրոնում/g, "in the center of Gavar"],
      [/Գավառում/g, "in Gavar"],
      [/Գավառ/g, "Gavar"],
      [/Փողոց|փողոց/g, "Street"],
      [/Սենյականոց բնակարան/gi, "-Room Apartment"],
      [/սենյականոց բնակարան/gi, "-Room Apartment"],
      [/ընդարձակ բնակարան/gi, "Spacious Apartment"],
      [/Կոմերցիոն տարածք/gi, "Commercial Space"],
      [/Առանձնատուն/gi, "Private House"],
      [/Ավտոտնակով/gi, "with Garage"],
      [/\(Վարձով\)/gi, "(For Rent)"],
      [/Սենյակ|սենյակ/g, "rooms"],
      [/քմ/g, "sqm"],
      [/\-րդ հարկ|\-րդ Հարկ/g, "th floor"],
      [/հարկ/g, "floor"],
      [/\/ ամիս/g, "/ month"],
      [/գույք/g, "properties"],
      [/Բնակարան • Վաճառք/g, "Apartment • For Sale"],
      [/Բնակարան • Վարձակալություն/g, "Apartment • For Rent"],
      [/Կոմերցիոն • Վաճառք/g, "Commercial • For Sale"],
      [/Կոմերցիոն • Վարձակալություն/g, "Commercial • For Rent"],
      [/Առանձնատուն • Վաճառք/g, "House • For Sale"],
      [/Վաճառվում է/g, "For sale:"],
      [/Երկարաժամկետ վարձակալության է տրվում/g, "Available for long-term rent:"],
      [/Առանց միջնորդավճարի։/g, "No agency fee."],
      [/Գնի մեջ ներառված է նաև ավտոտնակը։/g, "A garage is also included in the price."],
      [/լուսավոր և ընդարձակ բնակարան/g, "bright and spacious apartment"],
      [/ունի հարմարավետ դասավորվածություն, մշտական ջուր և գազ։/g, "features a comfortable layout, constant water, and natural gas."],
      [/Հարմար է մեծ ընտանիքի համար, սենյակները առանձին են և լուսավոր։/g, "Ideal for a large family, with separate and bright rooms."],
      [/Ապահովված է անհրաժեշտ կահույքով և կոմունալ բոլոր հարմարություններով։/g, "Equipped with necessary furniture and all utility amenities."],
      [/բազմաֆունկցիոնալ կոմերցիոն տարածք/g, "multifunctional commercial space"],
      [/ամենաբանուկ հատվածում՝ առաջին գծում։/g, "in the busiest area — on the first line."]
    ];
  
    replacements.forEach(([regex, val]) => {
      res = res.replace(regex, val);
    });
  
    // Ամեն բառարանային բառ փոխարինում ենք նաև տեքստի ներսում
    Object.entries(GAVAR_DICT).forEach(([hyKey, translations]) => {
      if (translations[lang] && res.includes(hyKey)) {
        res = res.split(hyKey).join(translations[lang]);
      }
    });
  
    return res;
  }
  
  // Թարգմանում է էջի բոլոր տեքստային հանգույցները (DOM Walker)
  function translateEntirePage(lang) {
    localStorage.setItem("gavar_lang", lang);
  
    // Պահպանում ենք բնօրինակ հայերեն տեքստերը data-hy ատրիբուտում, որ հետ վերադառնալիս չկորչեն
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null, false);
    let node;
    while ((node = walker.nextNode())) {
      const parent = node.parentElement;
      if (!parent || parent.tagName === "SCRIPT" || parent.tagName === "STYLE" || parent.closest(".lang-switcher")) {
        continue;
      }
      const raw = node.nodeValue;
      if (!raw || !raw.trim()) continue;
  
      if (!parent.hasAttribute("data-orig-text") && parent.childNodes.length === 1) {
        parent.setAttribute("data-orig-text", raw);
      }
  
      const baseText = parent.hasAttribute("data-orig-text") ? parent.getAttribute("data-orig-text") : raw;
      node.nodeValue = lang === "hy" ? baseText : translateText(baseText, lang);
    }
  
    // Թարգմանում ենք input placeholder-ները
    document.querySelectorAll("input[placeholder]").forEach(inp => {
      if (!inp.hasAttribute("data-orig-ph")) {
        inp.setAttribute("data-orig-ph", inp.getAttribute("placeholder"));
      }
      const origPh = inp.getAttribute("data-orig-ph");
      if (lang === "hy") inp.setAttribute("placeholder", origPh);
      else if (lang === "ru") inp.setAttribute("placeholder", origPh.replace("Օր․", "Напр."));
      else inp.setAttribute("placeholder", origPh.replace("Օր․", "E.g."));
    });
  
    // Ակտիվացնում ենք համապատասխան կոճակը
    document.querySelectorAll(".lang-btn").forEach(btn => {
      btn.classList.toggle("active", btn.getAttribute("data-lang") === lang);
    });
  }
  
  // Միացնում ենք լեզվի կոճակներին
  document.addEventListener("DOMContentLoaded", () => {
    const savedLang = localStorage.getItem("gavar_lang") || "hy";
  
    document.querySelectorAll(".lang-btn").forEach(btn => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const chosen = btn.getAttribute("data-lang");
        translateEntirePage(chosen);
      });
    });
  
    // Եթե արդեն ռուսերեն կամ անգլերեն է ընտրված, էջը բացվելուց մի քանի միլիվայրկյան հետո թարգմանում է ամեն ինչ
    if (savedLang !== "hy") {
      setTimeout(() => translateEntirePage(savedLang), 80);
    }
  });