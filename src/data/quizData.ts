import { QuizQuestion } from '../types';

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  // ==========================================
  // 1. YO'L QOIDALARI (ROAD SAFETY) - 10 QUESTIONS
  // ==========================================
  {
    id: 'road-q1',
    topicId: 'road',
    questionType: 'multiple_choice',
    questionText: "Piyodalar svetoforining yashil chirog'i yonganda nima qilish kerak?",
    animationType: 'traffic_lights',
    animationTitle: "Svetofor Chiroqlari Sayohati",
    animationEmoji: '🚦',
    options: [
      { id: 'opt1', text: "O'ng va chapga qarab, xotirjam yo'ldan o'tamiz 🚶‍♂️", emoji: '🟢', isCorrect: true },
      { id: 'opt2', text: "Ko'zni yumib tezda yugurib o'tamiz 🏃", emoji: '🏃', isCorrect: false },
      { id: 'opt3', text: "Yo'l o'rtasida to'xtab telefonga qaraymiz 📱", emoji: '📱', isCorrect: false },
      { id: 'opt4', text: "Velosipedda tezlikni oshirib o'tamiz 🚲", emoji: '🚲', isCorrect: false }
    ],
    explanation: "Yashil chiroq yonganda ham, albatta avval chapga, keyin o'ngga qarab mashinalar to'xtaganiga ishonch hosil qilib, so'ngra xotirjam o'tiladi!",
    explanationIllustration: '🚦'
  },
  {
    id: 'road-q2',
    topicId: 'road',
    questionType: 'image_choice',
    questionText: "Qaysi belgi piyodalar o'tish joyi (Zebra)ni ko'rsatadi?",
    animationType: 'zebra_crossing',
    animationTitle: "Zebra Sehrli Chiziqlari",
    animationEmoji: '🦓',
    options: [
      { id: 'opt1', text: "Ko'k kvadrat ichida piyoda va zebra chiziqlari 🚶‍♂️", emoji: '🚸', isCorrect: true },
      { id: 'opt2', text: "Qizil doira ichida velosiped rasmi 🚲", emoji: '🚫', isCorrect: false },
      { id: 'opt3', text: "Sariq uchburchak ichida samolyot rasmi ✈️", emoji: '⚠️', isCorrect: false },
      { id: 'opt4', text: "Yashil doira ichida muzqaymoq rasmi 🍦", emoji: '🍦', isCorrect: false }
    ],
    explanation: "Ko'k tusli kvadrat belgida oq-qora zebra chiziqlaridan o'tayotgan piyoda tasvirlangan bo'ladi. Bu belgi piyodalarga xavfsiz yo'l beradi!",
    explanationIllustration: '🚸'
  },
  {
    id: 'road-q3',
    topicId: 'road',
    questionType: 'true_false',
    questionText: "Rostmi yoki Yolg'on: Tunda yuraganda kiyimda nur qaytaruvchi (flesher) stikerlar taqish xavfsizlikni oshiradi.",
    animationType: 'night_reflector',
    animationTitle: "Tungi Nur Qaytaruvchi Mo'jiza",
    animationEmoji: '✨',
    options: [
      { id: 'opt1', text: "To'g'ri (Rost) 🌟", emoji: '✅', isCorrect: true },
      { id: 'opt2', text: "Noto'g'ri (Yolg'on) ❌", emoji: '❌', isCorrect: false }
    ],
    explanation: "Rost! Nur qaytaruvchi elementlar haydovchiga tunda piyodani 150 metr uzoqlikdan aniq ko'rish imkonini beradi!",
    explanationIllustration: '✨'
  },
  {
    id: 'road-q4',
    topicId: 'road',
    questionType: 'scenario',
    questionText: "Jasur va Malika maktabdan qaytayotganda koptoklari yo'lning qatnov qismiga dumalab ketdi. Ular nima qilishlari kerak?",
    scenarioContext: "Yo'ldan tez-tez mashinalar o'tib turibdi.",
    animationType: 'scenario_road',
    animationTitle: "Koptok va Xavfsiz Tanlov",
    animationEmoji: '⚽',
    options: [
      { id: 'opt1', text: "Yo'lga birdaniga yugurib chiqmaydi, kattalardan yordam so'raydi 🤝", emoji: '🙋‍♂️', isCorrect: true },
      { id: 'opt2', text: "Koptok ketidan birdaniga yo'lga yugurib chiqadi 🏃‍♂️", emoji: '⚠️', isCorrect: false },
      { id: 'opt3', text: "Mashina haydovchisiga baqirib koptokni to'xtatishni so'raydi 📢", emoji: '🚗', isCorrect: false },
      { id: 'opt4', text: "Yo'lga tosh otib koptokni qaytarishga urinadi 🪨", emoji: '❌', isCorrect: false }
    ],
    explanation: "Esdan chiqarmang: Yo'lga hech qachon birdan yugurib chiqilmaydi! Koptokni olish uchun doimo kattalardan yordam so'rash kerak.",
    explanationIllustration: '⚽'
  },
  {
    id: 'road-q5',
    topicId: 'road',
    questionType: 'multiple_choice',
    questionText: "Avtomobilning oldi yoki orqa o'rindig'ida o'tirganda birinchi navbatda nima qilish shart?",
    animationType: 'seatbelt_hero',
    animationTitle: "Xavfsizlik Kamari Qahramoni",
    animationEmoji: '🛡️',
    options: [
      { id: 'opt1', text: "Xavfsizlik kamarini taqib olish 🎗️", emoji: '🎗️', isCorrect: true },
      { id: 'opt2', text: "Oynadan qo'lni chiqarib osilish 🪟", emoji: '🚫', isCorrect: false },
      { id: 'opt3', text: "Musiqani baland qo'yib sakrash 🎵", emoji: '🔊', isCorrect: false },
      { id: 'opt4', text: "Xavfsizlik kamarini taqmay o'tirish 🪑", emoji: '❌', isCorrect: false }
    ],
    explanation: "Xavfsizlik kamari har qanday kutilmagan to'xtashda va burilishda bolalarni jarohatdan ishonchli saqlaydi!",
    explanationIllustration: '🎗️'
  },
  {
    id: 'road-q6',
    topicId: 'road',
    questionType: 'image_choice',
    questionText: "Piyodalar yo'lakchasi bo'lmagan joyda yo'lning qaysi tomonidan yurish kerak?",
    animationType: 'pedestrian_walk',
    animationTitle: "Piyoda Yo'lakchasi Qoidasi",
    animationEmoji: '🚶‍♀️',
    options: [
      { id: 'opt1', text: "Mashinalar kelayotgan yo'nalishga qarama-qarshi tomondan (chap chetdan) 🚶‍♀️", emoji: '⬅️', isCorrect: true },
      { id: 'opt2', text: "Mashinalar orqasidan keladigan tomondan (o'ng chetdan) 🚗", emoji: '➡️', isCorrect: false },
      { id: 'opt3', text: "Yo'lning aynan o'rtasidagi ajratuvchi chiziqdan 🛣️", emoji: '⚠️', isCorrect: false },
      { id: 'opt4', text: "Zovur ichidan emaklab 🌿", emoji: '🌿', isCorrect: false }
    ],
    explanation: "Piyodalar mashina kelayotgan tomonga qarab yurishsa, haydovchini ham, mashinani ham yaqqol ko'rib turishadi!",
    explanationIllustration: '🚶‍♀️'
  },
  {
    id: 'road-q7',
    topicId: 'road',
    questionType: 'true_false',
    questionText: "Rostmi yoki Yolg'on: Velosiped yoki samokatda yo'ldan o'tayotganda undan tushib, piyoda yetaklab o'tish kerak.",
    animationType: 'scooter_safety',
    animationTitle: "Velosiped va Samokat Qoidasi",
    animationEmoji: '🚲',
    options: [
      { id: 'opt1', text: "To'g'ri (Rost) 🚲", emoji: '✅', isCorrect: true },
      { id: 'opt2', text: "Noto'g'ri (Yolg'on) ❌", emoji: '❌', isCorrect: false }
    ],
    explanation: "Rost! Zebradan o'tayotganda velosiped yoki samokatdan tushib, uni yonida yetaklab o'tish shart!",
    explanationIllustration: '🚲'
  },
  {
    id: 'road-q8',
    topicId: 'road',
    questionType: 'scenario',
    questionText: "Anvar avtobusdan tushdi va yo'lning narigi tomoniga o'tmoqchi. U avtobusni qanday aylanib o'tishi kerak?",
    scenarioContext: "Avtobus bekatda to'xtab turibdi.",
    animationType: 'bus_safety',
    animationTitle: "Avtobus Bekati Qoidasi",
    animationEmoji: '🚌',
    options: [
      { id: 'opt1', text: "Avtobus ketishini kutadi yoki ortidan aylanib, yo'lni ko'rib o'tadi 🚌", emoji: '🚌', isCorrect: true },
      { id: 'opt2', text: "Avtobusning oldidan birdan yugurib o'tadi 🏃‍♂️", emoji: '⚠️', isCorrect: false },
      { id: 'opt3', text: "Avtobus ostidan emaklab o'tadi 🚍", emoji: '🚫', isCorrect: false },
      { id: 'opt4', text: "Avtobus oynasiga urib haydovchidan to'xtashni so'raydi 🛑", emoji: '🛑', isCorrect: false }
    ],
    explanation: "Avtobus oldidan o'tsangiz, orqadan kelayotgan boshqa mashinalar sizni ko'rmay qolishi mumkin. Avtobus jo'nab ketishini kutish eng xavfsizidir!",
    explanationIllustration: '🚌'
  },
  {
    id: 'road-q9',
    topicId: 'road',
    questionType: 'multiple_choice',
    questionText: "Qaysi joyda koptok o'ynash va yugurish Mutlaqo Xavfsiz hisoblanadi?",
    animationType: 'playground_safe',
    animationTitle: "Bolalar Maydonchasi",
    animationEmoji: '🛝',
    options: [
      { id: 'opt1', text: "Maxsus bolalar o'yingohi va stadionda ⚽", emoji: '🛝', isCorrect: true },
      { id: 'opt2', text: "Mashinalar to'xtaydigan stoyankada 🚘", emoji: '🚗', isCorrect: false },
      { id: 'opt3', text: "Katta yo'l chetidagi trotuarda 🛣️", emoji: '🛣️', isCorrect: false },
      { id: 'opt4', text: "Piyodalar o'tish joyida 🚸", emoji: '🚸', isCorrect: false }
    ],
    explanation: "O'yinlar va sport uchun eng xavfsiz joy - bu atrofi o'ralgan bolalar maydonchasi hamda bog'lardir!",
    explanationIllustration: '🛝'
  },
  {
    id: 'road-q10',
    topicId: 'road',
    questionType: 'multiple_choice',
    questionText: "Yo'ldan o'tayotganda qaysi harakat XAVFLI hisoblanadi?",
    animationType: 'distraction_danger',
    animationTitle: "Chalg'imaslik Qoidasi",
    animationEmoji: '🎧',
    options: [
      { id: 'opt1', text: "Naushnikda musiqani baland eshitib, telefonga qarab yurish 🎧", emoji: '🎧', isCorrect: true },
      { id: 'opt2', text: "Svetoforning yashil chirog'ini kutish 🚦", emoji: '🟢', isCorrect: false },
      { id: 'opt3', text: "Kattalarning qo'lidan ushlab o'tish 🤝", emoji: '🤝', isCorrect: false },
      { id: 'opt4', text: "Atrofga sinchkovlik bilan qarash 👀", emoji: '👀', isCorrect: false }
    ],
    explanation: "Yo'ldan o'tayotganda naushnik va telefon diqqatni chalg'itadi. Quloqlarimiz va ko'zlarimiz yo'lda bo'lishi shart!",
    explanationIllustration: '🎧'
  },

  // ==========================================
  // 2. YONG'IN XAVFSIZLIGI (FIRE SAFETY) - 10 QUESTIONS
  // ==========================================
  {
    id: 'fire-q1',
    topicId: 'fire',
    questionType: 'multiple_choice',
    questionText: "Yong'in chiqsa yoki tutun paydo bo'lsa, qaysi qutqaruv raqamiga qo'ng'iroq qilish kerak?",
    animationType: 'fire_number',
    animationTitle: "Qutqaruvchi Xizmat Raqami",
    animationEmoji: '🚨',
    options: [
      { id: 'opt1', text: "101 (Yong'in xavfsizligi xizmati) 🚒", emoji: '📞', isCorrect: true },
      { id: 'opt2', text: "000 (Muzqaymoq yetkazish) 🍦", emoji: '🍦', isCorrect: false },
      { id: 'opt3', text: "777 (O'yinlar markazi) 🎮", emoji: '🎮', isCorrect: false },
      { id: 'opt4', text: "100 (Soat ma'lumoti) ⏰", emoji: '⏰', isCorrect: false }
    ],
    explanation: "O'zbekistonda yong'in o'chirish va qutqaruv xizmati raqami - 101! Bu raqamni har bir bola bilishi shart.",
    explanationIllustration: '🚒'
  },
  {
    id: 'fire-q2',
    topicId: 'fire',
    questionType: 'image_choice',
    questionText: "Xonada tutun to'planganda qanday harakat qilish to'g'ri?",
    animationType: 'smoke_escape',
    animationTitle: "Tutundan Qutulish Usuli",
    animationEmoji: '🌫️',
    options: [
      { id: 'opt1', text: "Egilib, polga yaqin joydan emaklab eshikka harakat qilish 🧎‍♂️", emoji: '🧎‍♂️', isCorrect: true },
      { id: 'opt2', text: "Kravat ostiga yoki shkafga berkinish 🛏️", emoji: '🙈', isCorrect: false },
      { id: 'opt3', text: "Baland sakrab tutunni hidlash 🦘", emoji: '🦘', isCorrect: false },
      { id: 'opt4', text: "Xonada o'tirib o'yin o'ynash 🎲", emoji: '🎲', isCorrect: false }
    ],
    explanation: "Tutun har doim yuqoriga ko'tariladi. Polga yaqin joyda toza havo bo'ladi, shuning uchun emaklab chiqib ketish kerak!",
    explanationIllustration: '🧎‍♂️'
  },
  {
    id: 'fire-q3',
    topicId: 'fire',
    questionType: 'true_false',
    questionText: "Rostmi yoki Yolg'on: Gugurt va zazhigalka bolalar uchun o'yinchoq emas!",
    animationType: 'matches_danger',
    animationTitle: "Gugurt O'yinchoq Emas",
    animationEmoji: '🔥',
    options: [
      { id: 'opt1', text: "To'g'ri (Rost) 🛑", emoji: '✅', isCorrect: true },
      { id: 'opt2', text: "Noto'g'ri (Yolg'on) ❌", emoji: '❌', isCorrect: false }
    ],
    explanation: "Rost! Bitta kichkina gugurt cho'pi butun uyni yondirib yuborishi mumkin. Gugurt bilan faqat kattalar ishlashadi!",
    explanationIllustration: '🛑'
  },
  {
    id: 'fire-q4',
    topicId: 'fire',
    questionType: 'scenario',
    questionText: "Sardor oshxonada gaz plitasi oldida yolg'iz qoldi. U plita ustidagi qaynab turgan choynak bilan nima qilishi kerak?",
    scenarioContext: "Kattalar qo'shni xonada so'zlashmoqda.",
    animationType: 'kitchen_stove',
    animationTitle: "Oshxona va Gaz Plitasi",
    animationEmoji: '🫖',
    options: [
      { id: 'opt1', text: "Choynakka tegmaydi va kattalarni chaqiradi 👨‍👩‍👧", emoji: '🗣️', isCorrect: true },
      { id: 'opt2', text: "Choynakni o'zi ko'tarib olmoqchi bo'ladi 🫖", emoji: '⚠️', isCorrect: false },
      { id: 'opt3', text: "Gaz murvatlarini burab o'ynaydi 🌀", emoji: '🚫', isCorrect: false },
      { id: 'opt4', text: "Choynak ustiga qog'oz tashlaydi 📄", emoji: '🔥', isCorrect: false }
    ],
    explanation: "Issiq idishlar va gaz plitasiga hech qachon kattalarsiz tegib bo'lmaydi. Darhol kattalarga xabar berish kerak!",
    explanationIllustration: '🫖'
  },
  {
    id: 'fire-q5',
    topicId: 'fire',
    questionType: 'multiple_choice',
    questionText: "Electr rozetkasiga nimalarni tiqish MUMKIN?",
    animationType: 'electric_socket',
    animationTitle: "Elektr Rozetkasi Qoidasi",
    animationEmoji: '🔌',
    options: [
      { id: 'opt1', text: "Faqat kattalar nazoratidagi soz maishiy texnika vilkasini 🔌", emoji: '🔌', isCorrect: true },
      { id: 'opt2', text: "Temir sim va mixlarni 🔩", emoji: '⚠️', isCorrect: false },
      { id: 'opt3', text: "Xo'l barmoq va simlarni 💦", emoji: '🚫', isCorrect: false },
      { id: 'opt4', text: "Qalam va qaychining uchini ✂️", emoji: '❌', isCorrect: false }
    ],
    explanation: "Elektr rozetkalariga sim, mix va boshqa buyumlarni suqish juda xavfli! Tok urishi oqibatida yong'in kelib chiqishi mumkin.",
    explanationIllustration: '🔌'
  },
  {
    id: 'fire-q6',
    topicId: 'fire',
    questionType: 'image_choice',
    questionText: "Yong'in xabarchisi (Tutun datchigi) ovozi eshitilganda birinchi navbatda nima qilish kerak?",
    animationType: 'alarm_siren',
    animationTitle: "Tutun Datchigi Bong Urganda",
    animationEmoji: '🔔',
    options: [
      { id: 'opt1', text: "Zudlik bilan uydan tashqariga xavfsiz joyga chiqish 🏃‍♀️", emoji: '🚪', isCorrect: true },
      { id: 'opt2', text: "Karavot ostiga berkinib uxlash 😴", emoji: '🛏️', isCorrect: false },
      { id: 'opt3', text: "Kompyuter o'yinini o'ynashda davom etish 🎮", emoji: '🎮', isCorrect: false },
      { id: 'opt4', text: "O'yinchoqlarni sumkaga yig'ish 🧸", emoji: '🧸', isCorrect: false }
    ],
    explanation: "Yong'in bong urganida o'yinchoq va kiyimlarni yig'ishga vaqt sarflamay, dahliz orqali zudlik bilan tashqariga chiqiladi!",
    explanationIllustration: '🏃‍♀️'
  },
  {
    id: 'fire-q7',
    topicId: 'fire',
    questionType: 'true_false',
    questionText: "Rostmi yoki Yolg'on: Yong'in paytida lift (liftdan foydalanish) mutlaqo TAQIQLANADI!",
    animationType: 'elevator_danger',
    animationTitle: "Yong'inda Lift Xavfi",
    animationEmoji: '🛗',
    options: [
      { id: 'opt1', text: "To'g'ri (Rost - zina orqali tushiladi) 🪜", emoji: '✅', isCorrect: true },
      { id: 'opt2', text: "Noto'g me'morchilik (Yolg'on) ❌", emoji: '❌', isCorrect: false }
    ],
    explanation: "Rost! Yong'in paytida elektr o'chib, lift to'xtab qolishi mumkin. Har doim zinapoya orqali pastga tushish kerak!",
    explanationIllustration: '🪜'
  },
  {
    id: 'fire-q8',
    topicId: 'fire',
    questionType: 'scenario',
    questionText: "Nodiraning kiyimida tasodifan kichik alanga paydo bo'ldi. U qanday harakat qilishi kerak?",
    scenarioContext: "O'zingizni yo'qotmang - 'To'xta, Yiqil, Dumala' qoidasi!",
    animationType: 'stop_drop_roll',
    animationTitle: "To'xta, Yiqil, Dumala Qoidasi",
    animationEmoji: '🔄',
    options: [
      { id: 'opt1', text: "To'xtaydi, yerga yiqilib dumalaydi! (Stop, Drop, Roll) 🔄", emoji: '🔄', isCorrect: true },
      { id: 'opt2', text: "Shamol qarshisida yugurib baqiradi 🏃‍♀️", emoji: '⚠️', isCorrect: false },
      { id: 'opt3', text: "Daraxtga chiqa boshlaydi 🌳", emoji: '🌳', isCorrect: false },
      { id: 'opt4', text: "Pardalarga o'ralib oladi 🖼️", emoji: '🚫', isCorrect: false }
    ],
    explanation: "Olov alangasini o'chirish uchun: To'xtash, yerga yiqilish va dumalash kerak. Yugurish esa alanganing kuchayishiga sabab bo'ladi!",
    explanationIllustration: '🔄'
  },
  {
    id: 'fire-q9',
    topicId: 'fire',
    questionType: 'multiple_choice',
    questionText: "O't o'chiruvchilar kiyadigan maxsus formaning rangi qanday?",
    animationType: 'firefighter_hero',
    animationTitle: "Qahramon O't O'chiruvchilar",
    animationEmoji: '👨‍🚒',
    options: [
      { id: 'opt1', text: "Yorqin qizil/sariq nur qaytaruvchi maxsus forma 👨‍🚒", emoji: '👨‍🚒', isCorrect: true },
      { id: 'opt2', text: "Oddiy oq ko'ylak va galstuk 👔", emoji: '👔', isCorrect: false },
      { id: 'opt3', text: "Qora suzish kiyimi 🏊‍♂️", emoji: '🩳', isCorrect: false },
      { id: 'opt4', text: "Muzqaymoqchi fartugi 🍦", emoji: '🍦', isCorrect: false }
    ],
    explanation: "O't o'chiruvchilar issiqlikdan saqlaydigan yorqin va mustahkam kiyim hamda kaska kiyib yurishadi!",
    explanationIllustration: '👨‍🚒'
  },
  {
    id: 'fire-q10',
    topicId: 'fire',
    questionType: 'multiple_choice',
    questionText: "Tutunli xonadan chiqayotganda burun va og'izni nima bilan yopish foydali?",
    animationType: 'damp_cloth',
    animationTitle: "Nam Dastmol Bilan Himoya",
    animationEmoji: '🧼',
    options: [
      { id: 'opt1', text: "Nam (suvlangan) ro'molcha yoki mato bilan 🧼", emoji: '🧼', isCorrect: true },
      { id: 'opt2', text: "Quruq plastik xalta bilan 🛍️", emoji: '🛍️', isCorrect: false },
      { id: 'opt3', text: "Qog'oz konvert bilan ✉️", emoji: '✉️', isCorrect: false },
      { id: 'opt4', text: "Shokolad qog'ozi bilan 🍫", emoji: '🍫', isCorrect: false }
    ],
    explanation: "Namlangan ro'molcha tutun va zararli gazlarni filtrlashga va nafas yo'llarini kuymay saqlashga yordam beradi!",
    explanationIllustration: '🧼'
  },

  // ==========================================
  // 3. INTERNET XAVFSIZLIGI (INTERNET SAFETY) - 10 QUESTIONS
  // ==========================================
  {
    id: 'net-q1',
    topicId: 'internet',
    questionType: 'multiple_choice',
    questionText: "Internetda parolingizni (parol) kimlarga aytishingiz MUMKIN?",
    animationType: 'password_shield',
    animationTitle: "Siringiz va Mustahkam Parol",
    animationEmoji: '🔐',
    options: [
      { id: 'opt1', text: "Faqat ota-onangizga (boshqa hech kimga aytilmaydi) 👨‍👩‍👧", emoji: '🔐', isCorrect: true },
      { id: 'opt2', text: "Internetdagi notanish o'yinchilarga 🎮", emoji: '🎮', isCorrect: false },
      { id: 'opt3', text: "Sinfdagi barcha o'quvchilarga 🏫", emoji: '🗣️', isCorrect: false },
      { id: 'opt4', text: "Telegram guruhlariga yozib qo'yish 📱", emoji: '💬', isCorrect: false }
    ],
    explanation: "Parol - bu sizning shaxsiy sandig'ingiz kalitidir! Uni faqat ota-onangiz bilishi mumkin.",
    explanationIllustration: '🔐'
  },
  {
    id: 'net-q2',
    topicId: 'internet',
    questionType: 'image_choice',
    questionText: "Internetda tanimaydigan odam do'stlik yuborsa va manzilingizni so'rasa, nima qilasiz?",
    animationType: 'stranger_chat',
    animationTitle: "Notanish Onlayn Muloqot",
    animationEmoji: '🛡️',
    options: [
      { id: 'opt1', text: "Javob bermayman va darhol ota-onamga ko'rsataman 🛑", emoji: '👨‍👩‍👧', isCorrect: true },
      { id: 'opt2', text: "Uy manzilim va maktabimni yozib yuboraman 🏡", emoji: '🏡', isCorrect: false },
      { id: 'opt3', text: "U bilan ko'chada uchrashuvga kelishaman 🤝", emoji: '🤝', isCorrect: false },
      { id: 'opt4', text: "Unga barcha rasmlarimni jo'nataman 📸", emoji: '📸', isCorrect: false }
    ],
    explanation: "Internetda notanishlar bilan muloqot qilish va shaxsiy ma'lumot berish xavfli! Buni ota-onaga xabar qilish to'g'ri tanlovdir.",
    explanationIllustration: '🛑'
  },
  {
    id: 'net-q3',
    topicId: 'internet',
    questionType: 'true_false',
    questionText: "Rostmi yoki Yolg'on: Internetda birovni xafa qilish, haqoratli so'zlar yozish (kiberbullying) yomon va taqiqlangan harakatdir.",
    animationType: 'cyber_kindness',
    animationTitle: "Kiber-Mehr va Xushfidoylik",
    animationEmoji: '💖',
    options: [
      { id: 'opt1', text: "To'g'ri (Rost - odobli bo'lish kerak) 💖", emoji: '✅', isCorrect: true },
      { id: 'opt2', text: "Noto'g'ri (Yolg'on) ❌", emoji: '❌', isCorrect: false }
    ],
    explanation: "Rost! Internetda ham, hayotda ham hamrohlarga nisbatan muloyim va xushfe'l bo'lish lozim!",
    explanationIllustration: '💖'
  },
  {
    id: 'net-q4',
    topicId: 'internet',
    questionType: 'scenario',
    questionText: "Feruza internetda 'Siz 1 000 000 so'm yutib oldingiz! Shu havolani bosing' degan xabar ko'rib qoldi. U nima qilishi kerak?",
    scenarioContext: "Shubhali reklama va fiking silkasi.",
    animationType: 'phishing_link',
    animationTitle: "Sehrli Havola va Firibgarlik",
    animationEmoji: '🎣',
    options: [
      { id: 'opt1', text: "Havolani bosmaydi va sahifani yopib, kattalarga aytadi 🛡️", emoji: '🛡️', isCorrect: true },
      { id: 'opt2', text: "Shoshilib havolani bosadi va plastik karta raqamini kiritadi 💳", emoji: '⚠️', isCorrect: false },
      { id: 'opt3', text: "Do'stlarining hammasiga bu havolani yuboradi 📩", emoji: '📩', isCorrect: false },
      { id: 'opt4', text: "Telegramda parolini kiritadi 📲", emoji: '🔑', isCorrect: false }
    ],
    explanation: "Bunday yolg'on xabarlar va tekin sovg'a va'dalari firibgarlar tuzog'idir. Shubhali havolalarga hech qachon kirmang!",
    explanationIllustration: '🎣'
  },
  {
    id: 'net-q5',
    topicId: 'internet',
    questionType: 'multiple_choice',
    questionText: "Kompyuter va telefon ekraniga kuniga necha soatdan ortiq qarash ko'zlarga va sog'liqqa zarar yetkazadi?",
    animationType: 'screen_time',
    animationTitle: "Ekranda Vaqtni Boshqarish",
    animationEmoji: '⏰',
    options: [
      { id: 'opt1', text: "Belgilangan vaqtdan ko'p o'tirish va tanaffussiz qarash 👓", emoji: '⏳', isCorrect: true },
      { id: 'opt2', text: "Xonada chiroqni yoqib o'tirish 💡", emoji: '💡', isCorrect: false },
      { id: 'opt3', text: "Ota-ona ajratgan 30-40 daqiqalik vaqt ⏱️", emoji: '⏱️', isCorrect: false },
      { id: 'opt4', text: "Har 20 daqiqada ko'z mashqini qilish 👀", emoji: '👀', isCorrect: false }
    ],
    explanation: "Uzoq vaqt ekranga qarash ko'zni toliqtiradi. Har 20-30 daqiqada tanaffus qilib, ochiq havoda sayr qilish juda muhim!",
    explanationIllustration: '⏰'
  },
  {
    id: 'net-q6',
    topicId: 'internet',
    questionType: 'image_choice',
    questionText: "Qaysi xabar shaxsiy ma'lumot hisoblanadi va uni internetga ochiq joylamaslik kerak?",
    animationType: 'private_data',
    animationTitle: "Shaxsiy Ma'lumot Qal'asi",
    animationEmoji: '🔒',
    options: [
      { id: 'opt1', text: "Uy manzili, telefon raqami va maktab raqami 🏠", emoji: '📞', isCorrect: true },
      { id: 'opt2', text: "Muzqaymoqning yaxshi ko'rgan ta'mi 🍦", emoji: '🍦', isCorrect: false },
      { id: 'opt3', text: "Sevimli multfilm nomi 🎬", emoji: '🎬', isCorrect: false },
      { id: 'opt4', text: "Sevimli rang rasmi 🎨", emoji: '🎨', isCorrect: false }
    ],
    explanation: "Uy manzili, telefon va maktab joylashuvi shaxsiy ma'lumotdir. Ularni internetga joylash xavfli!",
    explanationIllustration: '🔒'
  },
  {
    id: 'net-q7',
    topicId: 'internet',
    questionType: 'true_false',
    questionText: "Rostmi yoki Yolg'on: Internetda yangi o'yin yuklab olishdan oldin har doim ota-onadan ruxsat so'rash kerak.",
    animationType: 'download_permission',
    animationTitle: "Dastur Yuklash Qoidasi",
    animationEmoji: '📲',
    options: [
      { id: 'opt1', text: "To'g'ri (Rost) 📲", emoji: '✅', isCorrect: true },
      { id: 'opt2', text: "Noto'g'ri (Yolg'on) ❌", emoji: '❌', isCorrect: false }
    ],
    explanation: "Rost! Ba'zi o'yin va ilovalarda viruslar bo'lishi mumkin. Ota-onangiz o'yin xavfsizligini tekshirib berishadi.",
    explanationIllustration: '📲'
  },
  {
    id: 'net-q8',
    topicId: 'internet',
    questionType: 'scenario',
    questionText: "Akmal o'yin o'ynayotganda ekranda qo'rqinchli yoki tushunarsiz video paydo bo'lib qoldi. U nima qilishi kerak?",
    scenarioContext: "Kutilmagan vizual kontent.",
    animationType: 'scary_content',
    animationTitle: "Xotirjamlik va Yordam",
    animationEmoji: '🙈',
    options: [
      { id: 'opt1', text: "Ekranni yopadi va darhol ota-onasiga aytadi 👨‍👩‍👦", emoji: '🗣️', isCorrect: true },
      { id: 'opt2', text: "Qo'rqib yig'laydi va hech kimga aytmaydi 😢", emoji: '😢', isCorrect: false },
      { id: 'opt3', text: "Videoni qayta-qayta tomosha qiladi 👁️", emoji: '👁️', isCorrect: false },
      { id: 'opt4', text: "Telefonni yerga otib yuboradi 📱", emoji: '💥', isCorrect: false }
    ],
    explanation: "Nomaqbul video ko'rsangiz, aslo qo'rqmang! Ekranni yopib, kattalarga aytsangiz, ular uni bloklab berishadi.",
    explanationIllustration: '👨‍👩‍👦'
  },
  {
    id: 'net-q9',
    topicId: 'internet',
    questionType: 'multiple_choice',
    questionText: "Mustahkam va xavfsiz parol qanday tuziladi?",
    animationType: 'strong_password',
    animationTitle: "Sehrli Parol Yaratish",
    animationEmoji: '🔑',
    options: [
      { id: 'opt1', text: "Harflar, raqamlar va belgilardan iborat murakkab so'z 🔑", emoji: '🔑', isCorrect: true },
      { id: 'opt2', text: "Faqat '123456' raqami 🔢", emoji: '❌', isCorrect: false },
      { id: 'opt3', text: "Faqat o'zingizning ismingiz 📛", emoji: '📛', isCorrect: false },
      { id: 'opt4', text: "Tug'ilgan yilingiz xolos 📅", emoji: '📅', isCorrect: false }
    ],
    explanation: "Kuchli parol kamida 8 ta belgidan iborat bo'lib, unda harflar, raqamlar va '!' kabi belgilar aralash bo'ladi!",
    explanationIllustration: '🔑'
  },
  {
    id: 'net-q10',
    topicId: 'internet',
    questionType: 'multiple_choice',
    questionText: "Internetdagi eng yaxshi va eng xavfsiz qoida qaysi?",
    animationType: 'internet_golden_rule',
    animationTitle: "Kiber Qahramon Qoidasi",
    animationEmoji: '👑',
    options: [
      { id: 'opt1', text: "Haqiqiy hayotda qilmaydigan yomon ishni internetda ham qilmaslik 👑", emoji: '👑', isCorrect: true },
      { id: 'opt2', text: "Kechasi bilan uxlmay o'yin o'ynash 🌙", emoji: '🌙', isCorrect: false },
      { id: 'opt3', text: "Notanish do'stlar bilan doimiy gaplashish 💬", emoji: '💬', isCorrect: false },
      { id: 'opt4', text: "Hamma sirlarni post qilib qoldirish 📜", emoji: '📜', isCorrect: false }
    ],
    explanation: "Internet - bu haqiqiy dunyoning aksidir. Odob, ehtiyotkorlik va samimiyat har qaerda muvaffaqiyat kalitidir!",
    explanationIllustration: '👑'
  },

  // ==========================================
  // 4. CHIQINDILARNI SARALASH (WASTE SORTING) - 10 QUESTIONS
  // ==========================================
  {
    id: 'waste-q1',
    topicId: 'waste',
    questionType: 'multiple_choice',
    questionText: "Plastik idishlar (yelim idishlar) qaysi rangli maxsus qutiga tashlanishi kerak?",
    animationType: 'recycling_bins',
    animationTitle: "Sehrli Saralash Idishlari",
    animationEmoji: '♻️',
    options: [
      { id: 'opt1', text: "Sariq/Moviy plastik qayta ishlash idishiga 🟨", emoji: '🍾', isCorrect: true },
      { id: 'opt2', text: "Daryo yoki ariq ichiga 🌊", emoji: '🚫', isCorrect: false },
      { id: 'opt3', text: "O'rmondagi daraxt tagiga 🌳", emoji: '🌲', isCorrect: false },
      { id: 'opt4', text: "Ko'chaning ortiga uloqtirish 💨", emoji: '❌', isCorrect: false }
    ],
    explanation: "Plastik idishlar 400 yil davomida chirimaydi! Ularni maxsus plastik idishga topshirsak, yangi o'yinchoq va kiyimlar yasaladi.",
    explanationIllustration: '♻️'
  },
  {
    id: 'waste-q2',
    topicId: 'waste',
    questionType: 'image_choice',
    questionText: "Qaysi chiqindi turi OZUQA/ORGANIK chiqindi hisoblanadi (kompost qilish mumkin)?",
    animationType: 'compost_garden',
    animationTitle: "Tabiiy Kompost Organika",
    animationEmoji: '🍎',
    options: [
      { id: 'opt1', text: "Oma va meva po'choqlari, ovqat qoldiqlari 🍎", emoji: '🍌', isCorrect: true },
      { id: 'opt2', text: "Eski batareykalar va batareya 🔋", emoji: '🔋', isCorrect: false },
      { id: 'opt3', text: "Plastik paketlar va g'iloflar 🛍️", emoji: '🛍️', isCorrect: false },
      { id: 'opt4', text: "Shisha idish bo'laklari 🍾", emoji: '🍾', isCorrect: false }
    ],
    explanation: "Oma, olma va sabzavot po'choqlari tabiiy organikadir. Ular tuproqqa aralashib, o'simliklarga foydali o'g'it bo'ladi!",
    explanationIllustration: '🍎'
  },
  {
    id: 'waste-q3',
    topicId: 'waste',
    questionType: 'true_false',
    questionText: "Rostmi yoki Yolg'on: Ishlatilgan eski batareykalar o'simlik va tuproq uchun juda zaharli, ularni alohida qutiga topshirish kerak.",
    animationType: 'battery_hazard',
    animationTitle: "Batareyka Xavfsizligi",
    animationEmoji: '🔋',
    options: [
      { id: 'opt1', text: "To'g'ri (Rost - alohida yig'iladi) 🔋", emoji: '✅', isCorrect: true },
      { id: 'opt2', text: "Noto'g'ri (Yolg'on) ❌", emoji: '❌', isCorrect: false }
    ],
    explanation: "Rost! Bitta dona kichkina batareyka 20 kvadrat metr tuproqni zaharli kimyoviy moddalar bilan zararlashi mumkin!",
    explanationIllustration: '🔋'
  },
  {
    id: 'waste-q4',
    topicId: 'waste',
    questionType: 'scenario',
    questionText: "Ali do'kondan bir necha mahsulot xarid qildi. U tabiatni plastik xaltalardan saqlash uchun nima ishlatishi kerak?",
    scenarioContext: "Xaridlar va ekologiya.",
    animationType: 'eco_bag',
    animationTitle: "Eko-Sumka Qahramoni",
    animationEmoji: '🛍️',
    options: [
      { id: 'opt1', text: "Ko'p marta ishlatiladigan matoli Eko-sumka 🛍️", emoji: '🛍️', isCorrect: true },
      { id: 'opt2', text: "10 ta yupqa bir martalik plastik paket 🛒", emoji: '⚠️', isCorrect: false },
      { id: 'opt3', text: "Mahsulotlarni cho'ntagiga tiqib teshish 🕳️", emoji: '🚫', isCorrect: false },
      { id: 'opt4', text: "Har bir olma uchun alohida paket olish 🍎", emoji: '❌', isCorrect: false }
    ],
    explanation: "Matoli eko-sumka bitta o'zi yuzlab plastik paketlarning ortiqcha chiqindi bo'lishining oldini oladi!",
    explanationIllustration: '🛍️'
  },
  {
    id: 'waste-q5',
    topicId: 'waste',
    questionType: 'multiple_choice',
    questionText: "Qog'ozlarni qayta ishlashga (makulatura) topshirish orqali nimani asrab qolamiz?",
    animationType: 'save_trees',
    animationTitle: "Yashil Daraxtlar Najoti",
    animationEmoji: '🌲',
    options: [
      { id: 'opt1', text: "O'rmondagi yam-yashil daraxtlarni 🌲", emoji: '🌲', isCorrect: true },
      { id: 'opt2', text: "Okeandagi qumlarni 🏖️", emoji: '🏖️', isCorrect: false },
      { id: 'opt3', text: "Kosmik raketalarni 🚀", emoji: '🚀', isCorrect: false },
      { id: 'opt4', text: "Avtomobil g'ildiraklarini 🛞", emoji: '🛞', isCorrect: false }
    ],
    explanation: "1 tonna qog'ozni qayta ishlash 17 ta katta daraxtni kesilishdan saqlab qoladi va qushlarga uy bo'ladi!",
    explanationIllustration: '🌲'
  },
  {
    id: 'waste-q6',
    topicId: 'waste',
    questionType: 'image_choice',
    questionText: "Qaysi xatti-harakat tabiatga va suv havzalariga SEHRGA TENG YORDAM beradi?",
    animationType: 'clean_water',
    animationTitle: "Toza Suv va Sohil",
    animationEmoji: '🌊',
    options: [
      { id: 'opt1', text: "Ayniqsa sohil va bog'da o'zingizdan keyin axlat qoldirmay yig'ish 🧹", emoji: '🧺', isCorrect: true },
      { id: 'opt2', text: "Plastik shishalarni suvga otib suzdirish 🍾", emoji: '🌊', isCorrect: false },
      { id: 'opt3', text: "Axlatlarni gulzorlar ichiga ko'mish 🌸", emoji: '🌸', isCorrect: false },
      { id: 'opt4', text: "Paketlarni shamolga uchirish 🎈", emoji: '🎈', isCorrect: false }
    ],
    explanation: "Atrof-muhitni toza tutish - balalardan tortib barcha insonlarning tabiatga bo'lgan eng go'zal sevgisidir!",
    explanationIllustration: '🧺'
  },
  {
    id: 'waste-q7',
    topicId: 'waste',
    questionType: 'true_false',
    questionText: "Rostmi yoki Yolg'on: Shisha idishlar va bankalar eritilib, cheksiz marta yangi shisha qilinishi mumkin.",
    animationType: 'glass_recycling',
    animationTitle: "Sehrli Shisha Qayta Ishlash",
    animationEmoji: '🍾',
    options: [
      { id: 'opt1', text: "To'g'ri (Rost - 100% qayta ishlanadi) 🍾", emoji: '✅', isCorrect: true },
      { id: 'opt2', text: "Noto'g'ri (Yolg'on) ❌", emoji: '❌', isCorrect: false }
    ],
    explanation: "Rost! Shisha o'z sifatini yo'qotmagan holda cheksiz marta eritilib, yangi foydali idishlarga aylantiriladi.",
    explanationIllustration: '🍾'
  },
  {
    id: 'waste-q8',
    topicId: 'waste',
    questionType: 'scenario',
    questionText: "Soliha maktabda daftarning bo'sh varaqlarini ko'rib qoldi. U bu varaqlar bilan nima qilgani maqsadga muvofiq?",
    scenarioContext: "Qog'oz tejamkorligi.",
    animationType: 'paper_reuse',
    animationTitle: "Tejamkor Dafter va Qog'oz",
    animationEmoji: '📝',
    options: [
      { id: 'opt1', text: "Qoralama va rasmlar chizish uchun oxirigacha ishlatadi 🎨", emoji: '🎨', isCorrect: true },
      { id: 'opt2', text: "Barcha bo'sh varaqlarni yirtib axlatga tashlaydi 🗑️", emoji: '⚠️', isCorrect: false },
      { id: 'opt3', text: "Varaqlarni yoqib kul qiladi 🔥", emoji: '🔥', isCorrect: false },
      { id: 'opt4', text: "Varaqlardan samolyot yasab derazadan otadi ✈️", emoji: '✈️', isCorrect: false }
    ],
    explanation: "Daftar va qog'oz varaqlardan unumli foydalanish tabiat boyliklarini asrashning eng oson yo'lidir!",
    explanationIllustration: '🎨'
  },
  {
    id: 'waste-q9',
    topicId: 'waste',
    questionType: 'multiple_choice',
    questionText: "'3R' xavfsiz ekologik qoidasi nimani anglatadi? (Reduce, Reuse, Recycle)",
    animationType: 'three_rs',
    animationTitle: "Uch Sehrli Eko Qoida",
    animationEmoji: '♻️',
    options: [
      { id: 'opt1', text: "Kamroq ishlatish, Qayta ishlatish, Qayta ishlash ♻️", emoji: '♻️', isCorrect: true },
      { id: 'opt2', text: "Yugurish, Sakrash va Baqirish 🏃‍♂️", emoji: '🏃‍♂️', isCorrect: false },
      { id: 'opt3', text: "Uxlash, O'ynash va Ovqatlanish 🍕", emoji: '🍕', isCorrect: false },
      { id: 'opt4', text: "Sotib olish, Tashlab yuborish va Yoqish 🔥", emoji: '🔥', isCorrect: false }
    ],
    explanation: "Reduce (Kamaytirish), Reuse (Qayta foydalanish), Recycle (Qayta ishlash) - bu Ona Tabiatni qutqaruvchi 3 oltin qoidadir!",
    explanationIllustration: '♻️'
  },
  {
    id: 'waste-q10',
    topicId: 'waste',
    questionType: 'multiple_choice',
    questionText: "Chiqindilarni to'g'ri saralagan bolaga qanday unvon va uning jamiyatga foydasi beriladi?",
    animationType: 'eco_hero_badge',
    animationTitle: "Tabiat Himoyachisi Qahramon",
    animationEmoji: '🥇',
    options: [
      { id: 'opt1', text: "Haqiqiy Eko-Qahramon va Tabiat Qutqaruvchisi 🥇", emoji: '🌿', isCorrect: true },
      { id: 'opt2', text: "Dangasa o'quvchi 😴", emoji: '😴', isCorrect: false },
      { id: 'opt3', text: "Shirinliklar ustasi 🍩", emoji: '🍩', isCorrect: false },
      { id: 'opt4', text: "Kosmik astronavt 🚀", emoji: '🚀', isCorrect: false }
    ],
    explanation: "Chiqindini to me'yorida saralagan har bir bola Yer sharimizni va hayvonot olamini asrab qoluvchi haqiqiy qahramondir!",
    explanationIllustration: '🥇'
  }
];

export const ENCOURAGEMENT_MESSAGES_CORRECT = [
  "Zo'r! Baraka toping!",
  "Ajoyib! Siz haqiqiy bilimdonsiz!",
  "Sen juda aqlli ekansan!",
  "Daho! Muvaffaqiyatli topshiriq!",
  "Super! Yana bitta yulduz!",
  "Ofarin, xavfsizlik chempioni!",
  "Barakalla! Mukammal javob!"
];

export const ENCOURAGEMENT_MESSAGES_WRONG = [
  "Yaxshi urinish! Bilim izlashda bu doim uchraydi.",
  "Keling, yana bir bor sinab ko'ramiz!",
  "Hechqisi yo'q, bilimlarni birga mustahkamlaymiz!",
  "Siz deyarli topgan edingiz! Davom etamiz!",
  "G'ayratingizga balli! O'rganishda davom etamiz!"
];
