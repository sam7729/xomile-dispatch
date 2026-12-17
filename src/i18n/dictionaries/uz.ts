// Uzbek (Latin script) text for the website. Same shape as en.ts.
// Uses ‘ for o‘ and g‘, and ’ for the tutuq belgisi (e.g. qat’iy).
// Trucking terms drivers use in English (MC authority, W-9, rate confirmation, equipment names) stay in English.
import type { Dictionary } from "./en";

const uz: Dictionary = {
  meta: {
    title: "Xomile Dispatch | Owner-operatorlar uchun dispetcherlik — haftasiga $250",
    description:
      "AQShning 48 ta qit’a shtatida owner-operatorlar va kichik avtoparklar uchun dispetcherlik xizmati. Yuk topish va bron qilish, stavka bo‘yicha muzokaralar, broker hujjatlari va marshrutni rejalashtirish — har bir yuk mashinasi uchun haftasiga qat’iy $250, foizsiz, ulanish to‘lovisiz va uzoq muddatli shartnomasiz.",
    ogTitle: "Yuk mashinangiz uchun dispetcher — haftasiga qat’iy {price}",
    ogSubtitle: "Owner-operatorlar va kichik avtoparklar · 48 shtat · Foizsiz, shartnomasiz",
    ogAlt: "Xomile Dispatch: owner-operatorlar uchun dispetcherlik, har bir yuk mashinasi uchun haftasiga $250",
  },
  skipToContent: "Asosiy mazmunga o‘tish",
  nav: {
    services: "Xizmatlar",
    "how-it-works": "Qanday ishlaydi",
    equipment: "Uskunalar",
    pricing: "Narxlar",
    requirements: "Talablar",
    faq: "Savollar",
    contact: "Aloqa",
  },
  header: {
    home: "Xomile Dispatch — bosh sahifa",
    call: "Qo‘ng‘iroq qilish",
    openMenu: "Menyuni ochish",
    closeMenu: "Menyuni yopish",
    language: "Til",
    mainNav: "Asosiy menyu",
    mobileNav: "Mobil menyu",
  },
  hours: "Du–Sha, 7:00–19:00, Arizona vaqti (MST)",
  languagesSpoken: "Ingliz, o‘zbek, rus",
  photoAlt: {
    hero: "Faralari yoniq oq yuk mashinasi kechki payt cho‘l yo‘lida ketmoqda",
    driver: "Jingalak jigarrang it ko‘k yuk mashinasi kabinasining derazasidan qaramoqda",
    office: "Yorug‘ deraza yonida noutbuklar va quloqchinlar qo‘yilgan dispetcherlar stoli",
    dryVan: "Quyosh botayotganda yo‘lda oq dry van treylerini tortib ketayotgan yuk mashinasi",
    reefer: "Kechki payt ombor yuklash rampasi yonidagi refrijerator treylerli yuk mashinasi",
    flatbed: "Flatbed treylerga mahkamlangan po‘lat to‘sinlarni olib ketayotgan yuk mashinasi",
    stepDeck: "Pastki platformasiga ekskavator zanjir bilan mahkamlangan step deck treylerli yuk mashinasi",
    powerOnly: "Kechki payt maydonchada turgan treylerga ulanishga yaqinlashayotgan treylersiz tyagach",
    boxTruck: "Ombor yonida turgan oq box truck",
  },
  hero: {
    badge: "Owner-operatorlar va kichik avtoparklar uchun",
    title: "Yuk mashinangiz doim yuk bilan — haftasiga qat’iy {price}",
    body: "Yaxshi to‘lanadigan yuklarni topib, bron qilamiz, brokerlar bilan muzokara olib boramiz va hujjatlarni o‘z zimmamizga olamiz. Daromadingizdan foiz olinmaydi, ulanish to‘lovi yo‘q, uzoq muddatli shartnoma yo‘q.",
    ctaOnline: "Onlayn ariza qoldirish",
  },
  trust: [
    { big: "{price}", small: "har bir yuk mashinasi uchun haftasiga" },
    { big: "48 shtat", small: "AQShning qit’a qismi" },
    { big: "DAT + Truckstop", small: "biz foydalanadigan load boardlar" },
    { big: "3 til", small: "ingliz, o‘zbek, rus" },
  ],
  services: {
    eyebrow: "Xizmatlar",
    title: "Yaxshi dispetcher qilishi kerak bo‘lgan hamma narsa",
    intro: "Siz rulda bo‘lasiz. Qo‘ng‘iroqlar, load boardlar va hujjatlar — bizning zimmamizda.",
    items: [
      {
        title: "Yuk qidirish va bron qilish",
        body: "Har kuni DAT va Truckstop’da yo‘nalishlaringiz, uskunangiz va jadvalingizga mos yuklarni qidiramiz va sizning roziligingiz bilan bron qilamiz.",
      },
      {
        title: "Stavka bo‘yicha muzokaralar",
        body: "Brokerlardan har bir mil uchun eng yuqori stavkani olishga harakat qilamiz va siz rozi bo‘lmagan yukni hech qachon bron qilmaymiz.",
      },
      {
        title: "Broker hujjatlari",
        body: "Carrier packet, rate confirmation, W-9 va sug‘urta sertifikatlarini biz rasmiylashtiramiz, shuning uchun yangi brokerlar bilan ish tez boshlanadi.",
      },
      {
        title: "Marshrut va reysni rejalashtirish",
        body: "Keyingi yuklarni uyda bo‘lish vaqtingiz va ish soatlari (HOS) qoidalariga moslab rejalashtiramiz, bo‘sh yurish va bekor kunlarni kamaytiramiz.",
      },
      {
        title: "Brokerlar bilan aloqa",
        body: "Yuklash va yetkazib berish haqida brokerlarni xabardor qilib turamiz, siz esa telefonga emas, yo‘lga e’tibor qaratasiz.",
      },
      {
        title: "Haftalik hisobot",
        body: "Har juma haftaning yakunlarini emailga yuboramiz: yuklar, millar, umumiy daromad va bir mil uchun o‘rtacha stavka.",
      },
    ],
  },
  flatFee: {
    eyebrow: "Nega qat’iy to‘lov",
    title: "Yaxshi yuk dispetcherga emas, sizga ko‘proq daromad keltirishi kerak",
    intro: "Ko‘pchilik dispetcherlar har bir yukdan foiz oladi. Biz esa qancha ishlashingizdan qat’i nazar, har bir yuk mashinasi uchun haftasiga {price} olamiz.",
    example: "Misol: umumiy daromad {gross} bo‘lgan hafta",
    percentRow: "{percent}% oladigan dispetcher",
    youKeep: "Sizda qoladi",
  },
  steps: {
    eyebrow: "Qanday ishlaydi",
    title: "To‘rt qadamda yo‘lga chiqing",
    items: [
      {
        title: "Biz bilan bog‘laning",
        body: "Qo‘ng‘iroq qiling, email yozing yoki formani yuboring. Yuk mashinangiz, uskunangiz va qaysi yo‘nalishlarda ishlashni afzal ko‘rishingiz haqida aytib bering.",
      },
      {
        title: "Hujjatlaringizni yuboring",
        body: "MC authority, sug‘urta sertifikati va W-9 ni yuboring hamda oddiy dispetcherlik shartnomasini imzolang.",
      },
      {
        title: "Biz yuk topib, bron qilamiz",
        body: "Sizga stavka, millar va tafsilotlar bilan yuk variantlarini yuboramiz. Siz tasdiqlaysiz — biz bron qilamiz va hujjatlarni rasmiylashtiramiz.",
      },
      {
        title: "Siz haydaysiz va pul olasiz",
        body: "Broker yoki factoring kompaniyangiz sizga to‘g‘ridan-to‘g‘ri to‘laydi. Qat’iy haftalik to‘lovimiz uchun har juma hisob yuboramiz.",
      },
    ],
  },
  equipment: {
    eyebrow: "Uskunalar",
    title: "Qaysi uskunalar bilan ishlaymiz",
    intro: "AQShning barcha 48 ta qit’a shtatida ushbu treyler va yuk mashinasi turlari bilan ishlaymiz.",
    items: {
      dryVan: "Oddiy yuklar uchun 53 futlik yopiq furgonlar.",
      reefer: "Harorat nazorati talab qilinadigan yuklar: meva-sabzavot va oziq-ovqat.",
      flatbed: "Qurilish materiallari, metall va texnika.",
      stepDeck: "Past platforma kerak bo‘ladigan baland yuklar.",
      powerOnly: "Shipper va brokerlarning tayyor yuklangan treylerlarini tortish.",
      boxTruck: "O‘z authority’siga ega box truck va straight truck’lar.",
    },
  },
  pricing: {
    eyebrow: "Narxlar",
    title: "Bitta oddiy, qat’iy narx",
    body: "Foiz yo‘q, ulanish to‘lovi yo‘q va uzoq muddatli shartnoma yo‘q. 7 kun oldin ogohlantirib, istalgan vaqtda bekor qilishingiz mumkin.",
    billing: "Hisob har juma yuboriladi. ACH, Zelle yoki karta orqali to‘lash mumkin.",
    cardLabel: "Dispetcherlik xizmati",
    unit: "har bir yuk mashinasi uchun haftasiga",
    includes: [
      "DAT va Truckstop’da yuk qidirish va bron qilish",
      "Brokerlar bilan stavka bo‘yicha muzokaralar",
      "Carrier packet va brokerlarda ro‘yxatdan o‘tish",
      "Rate confirmation va boshqa hujjatlar",
      "Marshrut va keyingi yuklarni rejalashtirish",
      "Har juma emailga haftalik hisobot",
      "Ingliz, o‘zbek va rus tillarida yordam",
    ],
    cta: "Boshlash",
  },
  requirements: {
    eyebrow: "Talablar",
    title: "Boshlash uchun nimalar kerak",
    intro: "Bularni tayyorlab qo‘ysangiz, odatda siz uchun yuk bron qilishni tez boshlay olamiz.",
    items: [
      "Amaldagi MC va USDOT authority",
      "Joriy sug‘urta sertifikati (auto liability va cargo)",
      "Imzolangan W-9 shakli",
      "Imzolangan dispetcherlik shartnomasi",
      "Factoring kompaniyasidan foydalansangiz, Notice of Assignment",
    ],
  },
  faq: {
    eyebrow: "Savollar",
    title: "Ko‘p beriladigan savollar",
    more: "Savolingizga javob topmadingizmi? Qo‘ng‘iroq qiling:",
    items: [
      {
        q: "Xomile Dispatch xizmati qancha turadi?",
        a: "Har bir yuk mashinasi uchun haftasiga qat’iy $250. Daromadingizdan foiz olinmaydi, ulanish to‘lovi va uzoq muddatli shartnoma yo‘q.",
      },
      {
        q: "Uzoq muddatli shartnoma imzolashim kerakmi?",
        a: "Yo‘q. 7 kun oldin ogohlantirib, istalgan vaqtda bekor qilishingiz mumkin.",
      },
      { q: "Qanday va qachon to‘layman?", a: "Hisobni har juma yuboramiz. ACH, Zelle yoki karta orqali to‘lashingiz mumkin." },
      {
        q: "Siz topgan har bir yukni olishim shartmi?",
        a: "Yo‘q. Biz faqat siz tasdiqlagan yuklarni bron qilamiz. Qayerga borish va qachon uyga qaytishni o‘zingiz hal qilasiz.",
      },
      {
        q: "Qaysi load boardlardan foydalanasiz?",
        a: "Biz DAT va Truckstop’dan foydalanamiz, shuningdek brokerlar bilan to‘g‘ridan-to‘g‘ri ishlaymiz.",
      },
      { q: "Qayerlarda ishlaysiz?", a: "AQShning barcha 48 ta qit’a shtatida." },
      {
        q: "Boshlash uchun nima kerak?",
        a: "Amaldagi MC va USDOT authority, joriy sug‘urta sertifikati, W-9 shakli va imzolangan dispetcherlik shartnomasi. Agar factoring kompaniyasidan foydalansangiz, Notice of Assignment ham kerak bo‘ladi.",
      },
      {
        q: "Yuklar uchun menga kim to‘laydi?",
        a: "Broker yoki factoring kompaniyangiz sizga to‘g‘ridan-to‘g‘ri to‘laydi. Biz hech qachon pulingizni ushlab turmaymiz.",
      },
      { q: "Qaysi tillarda gaplashasiz?", a: "Dispetcherlarimiz ingliz, o‘zbek va rus tillarida gaplashadi." },
      { q: "Ish vaqtingiz qanday?", a: "Dushanbadan shanbagacha, Arizona vaqti bilan (MST) 7:00 dan 19:00 gacha." },
    ],
  },
  contact: {
    eyebrow: "Aloqa",
    title: "Yuk mashinangizni doim yuk bilan ta’minlashga tayyormisiz?",
    body: "Qo‘ng‘iroq qiling, email yozing yoki formani yuboring — dispetcher ish vaqtida siz bilan bog‘lanadi.",
  },
  form: {
    name: "Ism va familiya",
    phone: "Telefon",
    email: "Email",
    mcNumber: "MC raqami",
    trucks: "Yuk mashinalari soni",
    equipment: "Uskuna turi",
    message: "Xabar",
    optional: "Ixtiyoriy",
    choose: "Tanlang",
    other: "Boshqa",
    messagePlaceholder: "Yo‘nalishlaringiz, qayerda joylashganingiz va biz bilishimiz kerak bo‘lgan boshqa narsalar",
    submit: "Yuborish",
    sending: "Yuborilmoqda…",
    consent: "Formani yuborish orqali dispetcherlik xizmatlari bo‘yicha siz bilan bog‘lanishimizga rozilik bildirasiz. Batafsil:",
    privacyLink: "Maxfiylik siyosati (ingliz tilida)",
    sentTitle: "Rahmat! Xabaringiz yuborildi.",
    sentBody: "Dispetcher ish vaqtida siz bilan bog‘lanadi.",
    errors: {
      name: "Iltimos, ismingizni kiriting.",
      phone: "Telefon raqamini hudud kodi bilan kiriting.",
      email: "To‘g‘ri email manzilini kiriting.",
      mcNumber: "MC raqami 4–8 ta raqamdan iborat bo‘lishi kerak.",
      trucks: "Yuk mashinalari sonini kiriting (1 yoki undan ko‘p).",
      equipment: "Uskuna turini tanlang.",
    },
    server: {
      rateLimited: "Xabarlar juda ko‘p. Bir necha daqiqa kuting yoki bizga qo‘ng‘iroq qiling.",
      unavailable: "Forma hozir ishlamayapti. {phone} raqamiga qo‘ng‘iroq qiling yoki {email} manziliga yozing.",
      sendFailed: "Xabaringizni yuborib bo‘lmadi. {phone} raqamiga qo‘ng‘iroq qiling yoki {email} manziliga yozing.",
      invalid: "Noto‘g‘ri so‘rov.",
      network: "Tarmoq xatosi. Internetni tekshiring yoki bizga qo‘ng‘iroq qiling yoxud yozing.",
      generic: "Nimadir xato ketdi. Iltimos, qo‘ng‘iroq qiling yoki yozing.",
    },
  },
  footer: {
    tagline: "Owner-operatorlar va kichik avtoparklar uchun dispetcherlik xizmati.",
    contact: "Aloqa",
    legal: "Huquqiy ma’lumot",
    privacy: "Maxfiylik siyosati",
    terms: "Foydalanish shartlari",
    legalNote: "(ingliz tilida)",
    mailing: "Pochta manzili",
    rights: "Barcha huquqlar himoyalangan.",
  },
};

export default uz;
