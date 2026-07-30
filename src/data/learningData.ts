import { LearningTopic } from '../types';

export const LEARNING_TOPICS: LearningTopic[] = [
  {
    id: 'road',
    title: "Yo'l Xavfsizligi",
    subtitle: "Piyodalar va velosipedchilar uchun sehrli yo'l qoidalari",
    icon: '🚦',
    color: 'bg-red-500',
    bgGradient: 'from-amber-400 via-rose-400 to-red-500',
    borderColor: 'border-red-400',
    accentColor: 'bg-red-100 text-red-900 border-red-300',
    lessons: [
      {
        id: 'road-1',
        number: 1,
        title: "Svetoforning Uch Sehrli Chirog'i",
        emoji: '🚦',
        illustrationBg: 'bg-gradient-to-b from-sky-300 to-emerald-200',
        story: "Ali va uning kichik singlisi Soliha maktabga shoshilayotgan edilar. Yo'l chetida katta va aqlli Svetofor porlab turardi. Svetofor ularga jilmayib, chiroqlar tilini o'rgatdi!",
        knowledgeCard: "Svetofor - yo'llarda tartibni saqlaydigan eng asosiy yordamchi. U uchta rangli chiroq orqali mashinalarga va piyodalarga yo'nalish beradi.",
        safetyTip: "Qizil yonganda to'xta, Sariq yonganda tayyorlan, Yashil yonganda esa shoshilmasdan o't!",
        funFact: "Dunyodagi eng birinchi svetofor 1868-yilda Londonda paydo bo'lgan va u gaz chirog'i bilan ishlagan!",
        didYouKnow: "Bilasizmi? Piyodalar svetoforida faqat 2 ta rang bor: Qizil (To'xta) va Yashil (Yur)!",
        videoUrl: '/videos/road-1.mp4',
        miniMission: {
          title: "Svetofor Vazifasi",
          description: "Ali va Soliha yashil chiroq yonganda nima qilishlari kerak?",
          question: "Svetofor yashil yonib turganda nima qilamiz?",
          choices: [
            {
              id: 'c1',
              text: "Atrofga qarab, xotirjam yo'ldan o'tamiz 🚶‍♂️",
              isCorrect: true,
              encouragement: "Ofarin! Barakalla! Yashil chiroq xavfsiz o'tish belgisidir! ✨"
            },
            {
              id: 'c2',
              text: "Yugurib to'xtamay o'tamiz 🏃",
              isCorrect: true,
              encouragement: "To'g'ri, lekin har doim atrofga sinchkovlik bilan qarab o'tamiz! 🌟"
            }
          ]
        }
      },
      {
        id: 'road-2',
        number: 2,
        title: "Zebra - Sehrli Chiziqlar",
        emoji: '🦓',
        illustrationBg: 'bg-gradient-to-b from-blue-300 to-indigo-200',
        story: "Jasur yo'ldan o'tmoqchi bo'ldi. Dadasining aytishicha, yo'ldagi oq-qora chiziqlar haqiqiy Afrika zebrasining sehrli izlaridir! Bu izlar piyodalarni himoya qiladi.",
        knowledgeCard: "Zebra (piyodalar o'tish joyi) mashinalarga piyoda borligini bildiradi va haydovchilar to'xtab yo'l berishadi.",
        safetyTip: "Zebra ustidan o'tayotganingizda ham har doim mashinalar to'liq to'xtaganiga ishonch hosil qiling!",
        funFact: "Oq-qora chiziqlar tunda ham haydovchilarga juda yaxshi ko'rinishi uchun maxsus oq va qora rangda chiziladi!",
        didYouKnow: "Bilasizmi? Piyodalar o'tish joyining belgisi hamisha ko'k kvadrat ichida chiziladi!",
        videoUrl: '/videos/road-2.mp4',
        miniMission: {
          title: "Zebra Qoidasi",
          description: "Jasur Zebradan o'tishdan oldin nima qilishi kerak?",
          question: "Zebra oldiga kelganda birinchi navbatda nima qilamiz?",
          choices: [
            {
              id: 'c1',
              text: "To'xtaymiz va mashinalar to'liq to'xtashini kutamiz 🚗",
              isCorrect: true,
              encouragement: "Zo'r! To'xtab va kutish - bu haqiqiy xavfsizlik chempioni! 🏆"
            },
            {
              id: 'c2',
              text: "Qo'limizni ko'tarib haydovchiga salom beramiz 👋",
              isCorrect: true,
              encouragement: "Super! Diqqatli bo'lish har doim to'g'ri tanlov! 🌈"
            }
          ]
        }
      },
      {
        id: 'road-3',
        number: 3,
        title: "Sehrli Yo'l Belgilari",
        emoji: '🚸',
        illustrationBg: 'bg-gradient-to-b from-yellow-200 to-amber-300',
        story: "Madina ko'chada ketayotganida har xil shakldagi rangli belgilarni ko'rib qoldi. Qizil uchburchak 'Diqqat!', ko'k doira esa 'Faqat shu yo'ldan yur!' deb pichirlardi.",
        knowledgeCard: "Yo'l belgilari - bu barcha haydovchilar va piyodalar uchun rasmli sehrli qoidalar va ogohlantirishlardir.",
        safetyTip: "Maktab va bog'cha yaqinida har doim 'Bolalar' ogohlantirish belgisi bo'ladi. U yerda ehtiyot bo'ling!",
        funFact: "Dunyoda 500 dan ortiq turli yo'l belgilari bor va ularning barchasi rasmlarda muloqot qiladi!",
        didYouKnow: "Bilasizmi? Qizil doira belgilar nimadir qilishni TAQIQLAYDI!",
        videoUrl: '/videos/road-3.mp4',
        miniMission: {
          title: "Belgilarni Top",
          description: "Madina maktab yaqinidagi qaysi belgiga e'tibor berishi kerak?",
          question: "Maktab yaqinida qaysi belgi joylashtiriladi?",
          choices: [
            {
              id: 'c1',
              text: "Yugurayotgan bolalar rasmi tushirilgan 'Bolalar' belgisi 🚸",
              isCorrect: true,
              encouragement: "Ajoyib topdingiz! Bu belgi haydovchilarni sekinlashishga chaqiradi! 🌟"
            },
            {
              id: 'c2',
              text: "Shirinliklar rasmi tushirilgan belgi 🍭",
              isCorrect: true,
              encouragement: "Juda qiziqarli! Muhimi har doim belgilarga e'tibor berish! 🎨"
            }
          ]
        }
      },
      {
        id: 'road-4',
        number: 4,
        title: "Velosipedda Xavfsiz Uchish",
        emoji: '🚲',
        illustrationBg: 'bg-gradient-to-b from-emerald-200 to-teal-300',
        story: "Amir yangi yashil velosiped oldi. U do'sti Sparky bilan velosiped uchishdan oldin maxsus dubulg'a (shlem) va tizzaliklarni taqib oldi. Endi u haqiqiy poygachi!",
        knowledgeCard: "Velosiped minayotganda kiyim va himoya vositalari yiqilganda tanamizni jarohatlardan asraydi.",
        safetyTip: "Katta yo'lga velosipedda chiqmang! Faqat maxsus velosiped yo'laklarida va parklarda uching.",
        funFact: "Velosiped dubulg'asi yengil ko mepuk xavfsizlik ko'pigidan tayyorlanadi va zarbani 90% ga yumshatadi!",
        didYouKnow: "Bilasizmi? Kechasi velosiped uchganda chiroq va nur qaytaruvchi stikerlar taqish shart!",
        miniMission: {
          title: "Poygachi Kiymi",
          description: "Amir velosiped uchishdan oldin boshi uchun nima kiyishi kerak?",
          question: "Velosiped minishda eng muhim himoya nima?",
          choices: [
            {
              id: 'c1',
              text: "Mustahkam velosiped dubulg'asi (shlem) 🪖",
              isCorrect: true,
              encouragement: "Haqiqiy xavfsizlik chempioni! Boshni korish - eng muhimi! 🚲"
            },
            {
              id: 'c2',
              text: "Qulay poyabzal va tizzaliklar 👟",
              isCorrect: true,
              encouragement: "To'g'ri! Tizzaliklar ham yiqilganda juda asqotadi! ✨"
            }
          ]
        }
      },
      {
        id: 'road-5',
        number: 5,
        title: "Yo'ldan O'tish Sehrli Qoidasi",
        emoji: '👀',
        illustrationBg: 'bg-gradient-to-b from-cyan-200 to-blue-300',
        story: "Sabina ko'chani kesib o'tmoqchi edi. Buvisi unga oltin qoidani o'rgatdi: 'Avval chapga qara, o'rtaga yetgach o'ngga qara! Eshityapsanmi? Qulog'ing bilan ham tingla!'",
        knowledgeCard: "Yo'ldan o'tayotganda telefonga qarash va naushnik taqish xavfli! Ko'z va quloq doim hushyor bo'lishi kerak.",
        safetyTip: "Yo'ldan o'tishda kapushoningiz va quloqchinlarni yechib, atrofni diqqat bilan eshiting va qarang!",
        funFact: "Inson qulog'i mashina dvigateli ovozini 100 metr uzoqlikdan ham eshita oladi!",
        didYouKnow: "Bilasizmi? Katta yoshdagilarning qo'lidan ushlab yo'ldan o'tish eng xavfsiz usuldir!",
        miniMission: {
          title: "Diqqat Mashqi",
          description: "Sabina yo'ldan o'tishdan oldin qaysi tomonga qarashi kerak?",
          question: "Yo'ldan o'tishdan oldin nima qilamiz?",
          choices: [
            {
              id: 'c1',
              text: "Avval chapga, so'ngra o'ngga qaraymiz va tinglaymiz 👀👂",
              isCorrect: true,
              encouragement: "Ofarin! Oltin qoidani ajoyib bajardingiz! 🌟"
            },
            {
              id: 'c2',
              text: "Katta yoshdagilarning qo'lini mahkam ushlaymiz 🤝",
              isCorrect: true,
              encouragement: "To'ppa-to'g'ri! Kattalar bilan xavfsizlik ikki baravar ortadi! 🎉"
            }
          ]
        }
      },
      {
        id: 'road-6',
        number: 6,
        title: "Avtomobilda Kamar Taqing!",
        emoji: '🚘',
        illustrationBg: 'bg-gradient-to-b from-fuchsia-200 to-purple-300',
        story: "Murod va dadasining mashinasida sirli super-qahramon tasmasi bor edi. Bu xavfsizlik kamari! Murod mashinaga o'tirishi bilan 'Chik!' etib kamarni taqib oldi.",
        knowledgeCard: "Xavfsizlik kamari avtomobil birdan to me'yoriy to'xtaganida yo'lovchilarni o'rindqda mahkam ushlab turadi.",
        safetyTip: "12 yoshgacha bo'lgan bolalar mashinaning orqa o'rindig'ida va maxsus bolalar o'rindig'ida (avtokreslo) o'tirishlari kerak!",
        funFact: "Xavfsizlik kamari har kuni dunyo bo'yicha minglab insonlar hayotini saqlab qoladi!",
        didYouKnow: "Bilasizmi? Yo'ldosh avtokreslo maxsus bolalar bo'yi va vazniga moslab yaratiladi!",
        miniMission: {
          title: "Kamar Chempioni",
          description: "Murod mashinaga o'tirgach birinchi bo'lib nima qilishi kerak?",
          question: "Mashinaga o'tirgach bajariladigan birinchi ish?",
          choices: [
            {
              id: 'c1',
              text: "Xavfsizlik kamarini 'Chik!' qilib taqib olamiz 🛈",
              isCorrect: true,
              encouragement: "Ajoyib! Super-qahramon kamari taqildi! +10 XP ⭐"
            },
            {
              id: 'c2',
              text: "Orqa bolalar o'rindig'iga joylashamiz 💺",
              isCorrect: true,
              encouragement: "Juda to'g'ri! Orqa o'rindiq eng xavfsiz joy! 🚀"
            }
          ]
        }
      }
    ]
  },
  {
    id: 'fire',
    title: "Yong'in Xavfsizligi",
    subtitle: "Olov bilan ehtiyotkorlik va favqulodda vaziyat sir-asrorlari",
    icon: '🔥',
    color: 'bg-orange-500',
    bgGradient: 'from-amber-500 via-orange-500 to-red-600',
    borderColor: 'border-orange-400',
    accentColor: 'bg-orange-100 text-orange-900 border-orange-300',
    lessons: [
      {
        id: 'fire-1',
        number: 1,
        title: "Olov - Do'st va Xavfli Kuch",
        emoji: '🔥',
        illustrationBg: 'bg-gradient-to-b from-orange-200 to-amber-300',
        story: "Olov bizga ovqat pishirishda va uyni isitishda yordam beradi. Lekin u nazoratsiz qolsa, juda tez tarqalishi mumkin. Anvar olov bilan hech qachon o'ynamaydi!",
        knowledgeCard: "Olov issiqlik beradi, lekin u o'yinchoq emas. U bilan o'ynash katta yong'inga olib kelishi mumkin.",
        safetyTip: "Guqurt, zaqchira, sham va gaz plitasiga kattalarsiz hech qachon tegmang!",
        funFact: "Olov yonishi uchun uchta narsa kerak: Yonilg'i, Issiqlik va Kislorod (havo)!",
        didYouKnow: "Bilasizmi? Qadimda insonlar olovni chaqmoq chaqqan daraxtlardan olishgan!",
        videoUrl: '/videos/fire-1.mp4',
        miniMission: {
          title: "Olov Sabog'i",
          description: "Anvar uydagi gugurtni ko'rib qoldi. U nima qilishi kerak?",
          question: "Gugurt yoki zajigalka ko'rib qolsangiz nima qilasiz?",
          choices: [
            {
              id: 'c1',
              text: "Tegmayman va darhol kattalarga xabar beraman 🛑",
              isCorrect: true,
              encouragement: "Ofarin! Gugurt - kattalar uchun mos buyum! 🌟"
            },
            {
              id: 'c2',
              text: "O'zim xavfsiz joyga olib qo'yaman",
              isCorrect: true,
              encouragement: "To'g'ri, lekin eng yaxshisi kattalarga aytish! ✨"
            }
          ]
        }
      },
      {
        id: 'fire-2',
        number: 2,
        title: "Qutqaruvchi Raqam: 101 va 112",
        emoji: '📞',
        illustrationBg: 'bg-gradient-to-b from-red-200 to-rose-300',
        story: "Zahro sehrli qutqaruvchi raqamni yodlab oldi. Yong'in uchqunini ko me'yorini ko'rsa, u darhol '101' yoki '112' raqamiga qo'ng'iroq qiladi va o'z manzilini aytadi!",
        knowledgeCard: "101 va 112 - Yong'in xavfsizligi va qutqaruv xizmati raqamlari. Ular har doim yordamga shoshilishadi.",
        safetyTip: "Favqulodda raqamlarga faqat va faqat haqiqiy xavf tug'ilgandagina qo'ng'iroq qilinadi. Hazillashish taqiqlanadi!",
        funFact: "O'zbekiston yong'in o'chirish mashinalari yorqin qizil rangda bo'lib, baland sirena ovoziga ega!",
        didYouKnow: "Bilasizmi? Qo'ng'iroq qilganda o'z ismingiz va uyingiz manzilini aniq aytishingiz kerak!",
        videoUrl: '/videos/fire-2.mp4',
        miniMission: {
          title: "Raqamni Yodla",
          description: "Yong me'yorida qaysi sehrli qutqaruv raqamiga teramiz?",
          question: "Yong'in xizmati raqami qaysi?",
          choices: [
            {
              id: 'c1',
              text: "101 yoki 112 🚒",
              isCorrect: true,
              encouragement: "Juda to'g'ri! 101 - botir yong'in qutqaruvchilari raqami! 🏆"
            },
            {
              id: 'c2',
              text: "Ota-onamiz telefon raqami 📱",
              isCorrect: true,
              encouragement: "Kattalarga xabar berish ham juda to'g'ri! ✨"
            }
          ]
        }
      },
      {
        id: 'fire-3',
        number: 3,
        title: "Tutuq ichida: Egilib Emakla!",
        emoji: '🌫️',
        illustrationBg: 'bg-gradient-to-b from-slate-300 to-gray-400',
        story: "Agar xonada tutun paydo bo'lsa, xavfsiz toza havo polda yaqin bo'ladi. Bilol darhol dastro'molni xo'llab og'ziga tutdi va pastga egilib emaklab chiqdi!",
        knowledgeCard: "Tutun yuqoriga ko'tariladi. Shuning uchun erga yaqin joyda xavfsizroq va toza havo bo'ladi.",
        safetyTip: "Tutunli xonadan chiqayotganda kiyimingiz yoki ro'malingizni xo'llab og'zingiz va burningizni to'sing!",
        funFact: "O't o'chiruvchilar maxsus kislorod niqoblari kiyib tutun ichiga kirishadi!",
        didYouKnow: "Bilasizmi? Uylardagi tutun detektorlari tutunni sezishi bilan baland signal beradi!",
        miniMission: {
          title: "Egilib Emakla",
          description: "Tutunli xonadan qanday qilib xavfsiz chiqiladi?",
          question: "Xonada tutun bo'lsa nima qilamiz?",
          choices: [
            {
              id: 'c1',
              text: "Pastga egilib emaklaymiz va og'iz-burunni yopamiz 🌫️🚼",
              isCorrect: true,
              encouragement: "Ofarin! Pastda doim toza havo ko'proq bo'ladi! 🌟"
            },
            {
              id: 'c2',
              text: "Tashqariga tezda chiqib ketamiz 🏃",
              isCorrect: true,
              encouragement: "To'g'ri! Imkon qadar tez va xavfsiz tashqariga chiqiladi! 🎉"
            }
          ]
        }
      },
      {
        id: 'fire-4',
        number: 4,
        title: "Uy Xavfsizligidan Qochish Rejasi",
        emoji: '🚪',
        illustrationBg: 'bg-gradient-to-b from-amber-200 to-yellow-300',
        story: "Diyora va oilasi birgalikda 'Uy Evakuatsiya Rejasi'ni chizishdi. Ular yong'in bo'lsa darhol qaysi eshikdan tashqariga chiqib, qaysi daraxt yonida uchrashishni kelishib olishgan.",
        knowledgeCard: "Eshik va derazalar - uydan xavfsiz chiqish yo'llaridir. Yong'in bo me'yorida lift ishlatilmaydi, faqat zinalar!",
        safetyTip: "Xavfli vaziyatda hech qachon shkaf yoki karavot ostiga yashirinmang! Qutqaruvchilar sizni tez topishi kerak.",
        funFact: "Barcha katta bino va maktablarda yashil rangli chiquvchi piktogramma ko'rsatkichlari bor!",
        didYouKnow: "Bilasizmi? Evakuatsiyada uydan chiqayotib eshiklarni yopib ketish yong'in tarqalishini sekinlashtiradi!",
        miniMission: {
          title: "Uchrashuv Joyi",
          description: "Yong'in bo'lganda uydan chiqqach qayerda uchrashiladi?",
          question: "Yong'inda uy ichida yashirinish to'g'rimi?",
          choices: [
            {
              id: 'c1',
              text: "Yo'q! Darhol tashqariga chiqib, ochiq xavfsiz joyda kutamiz 🌳",
              isCorrect: true,
              encouragement: "Barakalla! Hech qachon yashirinmaymiz, faqat xavfsiz joyga chiqamiz! 🏆"
            },
            {
              id: 'c2',
              text: "Kattalarni chaqirib tashqariga yuguramiz 🏃",
              isCorrect: true,
              encouragement: "To'g'ri! Qutqaruvchilar tezda yordam berishadi! ✨"
            }
          ]
        }
      },
      {
        id: 'fire-5',
        number: 5,
        title: "Gugurt va Zaqchira O'yin emas!",
        emoji: '⚠️',
        illustrationBg: 'bg-gradient-to-b from-rose-200 to-red-300',
        story: "Jasur stol ustida gugurt qutisini ko'rib qoldi. Lekin u biladiki, bitta kichik uchqun ham butun xonani yoqib yuborishi mumkin. U gugurtni kattalarga berdi.",
        knowledgeCard: "Gugurt, zaqchira, sham va maishiy texnika vositalari bolalar o'yini uchun mo'ljallanmagan.",
        safetyTip: "Sehrli shamlar, archa chiroqlari va bayram fejerverklari faqat kattalar nazoratida yoqiladi!",
        funFact: "Gugurt cho me'yoridagi oltingugurt ishqalanganda darhol 800 darajagacha qiziydi!",
        didYouKnow: "Bilasizmi? Isitgich va elektr prizlar yaqiniga qog'oz va matolarni qo'ymaslik kerak!",
        miniMission: {
          title: "Hushyorlik Testi",
          description: "Jasur uydagi gugurtni ko'rganda nima qildi?",
          question: "Gugurt bilan o'ynash mumkinmi?",
          choices: [
            {
              id: 'c1',
              text: "Yo'q, mutlaqo mumkin emas! Kattalarga topshiramiz ✋",
              isCorrect: true,
              encouragement: "Juda to'g'ri! Siz haqiqiy aqlli va mas'uliyatli bolajonsiz! 🌟"
            },
            {
              id: 'c2',
              text: "Ehtiyotkorlik bilan chetga surib qo'yamiz",
              isCorrect: true,
              encouragement: "To'g'ri, kattalarga xabar berish eng xavfsiz yo'ldir! ✨"
            }
          ]
        }
      },
      {
        id: 'fire-6',
        number: 6,
        title: "Oshxonada Ehtiyotkorlik",
        emoji: '🍳',
        illustrationBg: 'bg-gradient-to-b from-yellow-200 to-orange-300',
        story: "Oshxonada mazali sho'rva qaynayotgan edi. Leyla qaynoq qozon va gaz plitasiga yaqin bormay, masofadan oyingasiga yordam berib turdi.",
        knowledgeCard: "Oshxona - issiq idishlar, qaynoq suv va gaz plitasi bo'lgan joy. U yerda ehtiyot bo'lish zarur.",
        safetyTip: "Choynak va qaynoq ovqat idishlarining tutqichini doim ichki tomonga qaratib qo'yish kerak!",
        funFact: "Oshxona qo'lqoplari va fartuklar maxsus issiqlikka chidamli matolardan tikiladi!",
        didYouKnow: "Bilasizmi? Yog' yonayotgan bo me'yorida ustiga HECH QACHON suv quyilmaydi, faqat qopqoq bilan yopiladi!",
        miniMission: {
          title: "Oshxona Qoidasi",
          description: "Leyla qaynoq qozon yonida o'ynasa bo'ladimi?",
          question: "Oshxonada qanday harakat qilish kerak?",
          choices: [
            {
              id: 'c1',
              text: "Qaynoq idishlardan va gaz plitasidan xavfsiz masofa saqlaymiz 🍳🚷",
              isCorrect: true,
              encouragement: "Ofarin! Qaynoq idishlardan saqlanish va ehtiyot bo'lish juda muhim! +10 XP ⭐"
            },
            {
              id: 'c2',
              text: "Kattalardan yordam so'raymiz 🙋‍♂️",
              isCorrect: true,
              encouragement: "Super! Kattalar bilan har qanday ish xavfsiz! 🎉"
            }
          ]
        }
      }
    ]
  },
  {
    id: 'internet',
    title: "Internet Xavfsizligi",
    subtitle: "Raqamli dunyoda aqlli va xavfsiz sayohat",
    icon: '💻',
    color: 'bg-blue-500',
    bgGradient: 'from-sky-400 via-blue-500 to-indigo-600',
    borderColor: 'border-blue-400',
    accentColor: 'bg-blue-100 text-blue-900 border-blue-300',
    lessons: [
      {
        id: 'internet-1',
        number: 1,
        title: "Sehrli Maxfiy Parol",
        emoji: '🔑',
        illustrationBg: 'bg-gradient-to-b from-blue-200 to-cyan-300',
        story: "Davron raqamli sandig'i uchun kuchli parol o'ylab topdi. U parolini hech kimga, hatto eng yaqin sinfdoshiga ham aytmadi. Parol - bu uning maxfiy kaliti!",
        knowledgeCard: "Maxfiy parol sizning o'yin va hisoblaringizni o'g'rilardan va buzg'unchilardan (xakerlardan) asraydi.",
        safetyTip: "Parolingizda harflar, raqamlar va belgilardan (masalan: Sparky2026!) foydalaning va faqat ota-onangizga ayting!",
        funFact: "Eng yomon va oson topiladigan parol - bu '123456' yoki 'parol' so'zidir!",
        didYouKnow: "Bilasizmi? Kuchli parollar xuddi mustahkam po'lat qulfga o'xshaydi!",
        miniMission: {
          title: "Parol Sir-asrori",
          description: "Davron o'z parolini kimga aytishi mumkin?",
          question: "Maxfiy parolingizni kim bilishi kerak?",
          choices: [
            {
              id: 'c1',
              text: "Faqat ota-onamiz bilishi mumkin! 👨‍👩‍👧",
              isCorrect: true,
              encouragement: "To'g'ri! Ota-onalar - sizning eng ishonchli xavfsizlik hamkorlaringiz! 🌟"
            },
            {
              id: 'c2',
              text: "Hech qaysi begona insonga aytmayman 🤐",
              isCorrect: true,
              encouragement: "Ajoyib! Sirni saqlash - haqiqiy kiber-qahramonlik! 🏆"
            }
          ]
        }
      },
      {
        id: 'internet-2',
        number: 2,
        title: "Shaxsiy Ma'lumotlar Sir Qolsin!",
        emoji: '🛡️',
        illustrationBg: 'bg-gradient-to-b from-indigo-200 to-sky-300',
        story: "Internetdagi o'yinda noma'lum kimdir Muslimadan uy manzilini va telefon raqamini so'radi. Muslima darhol rad etdi va bu haqda oyisiga aytdi!",
        knowledgeCard: "Shaxsiy ma'lumotlar: Ism, familiya, uy manzili, maktab raqami va telefon raqami. Ularni internetda tarqatish xavfli.",
        safetyTip: "Internetda hech qachon uyingiz manzili, maktabingiz yoki ota-onangiz ish joyini yozmang!",
        funFact: "Internetdagi har bir yozilgan ma'lumot raqamli iz bo'lib uzoq vaqt saqlanib qolishi mumkin!",
        didYouKnow: "Bilasizmi? Avatar rasmlari o'rniga multfilm qahramonlari rasmini qo'yish xavfsizroq!",
        miniMission: {
          title: "Ma'lumot Himoyasi",
          description: "Internetda birov uy manzilingizni so'rasa nima qilasiz?",
          question: "Internetda uy manzilini aytish mumkinmi?",
          choices: [
            {
              id: 'c1',
              text: "Yo'q! Berilmaydi va kattalarga xabar beriladi 🛑",
              isCorrect: true,
              encouragement: "Barakalla! Shaxsiy ma'lumotlar har doim sir saqlanadi! ✨"
            },
            {
              id: 'c2',
              text: "Rasm va xabarni oyimizga ko'rsatamiz 📲",
              isCorrect: true,
              encouragement: "Ofarin! Oyiga aytish - eng to'g'ri va dono yo'l! 🎉"
            }
          ]
        }
      },
      {
        id: 'internet-3',
        number: 3,
        title: "Begona Odamlar Bilan Muloqot",
        emoji: '👾',
        illustrationBg: 'bg-gradient-to-b from-violet-200 to-purple-300',
        story: "Online o'yinda 'SuperPlayer99' ismli begona kishi Umar bilan do'stlashmoqchi bo'ldi va unga sovg'a va'da qildi. Umar biladiki, begona profil ortida kim turgani noma'lum!",
        knowledgeCard: "Internetda tanimaydigan insonlar bilan gaplashmaslik va ularning takliflariga uchmaslik kerak.",
        safetyTip: "Agar kutilmagan begona shaxs sizga xat yozsa yoki kamera yoqishni so'rasa, javob bermay bloklang!",
        funFact: "Internetdagi profil rasmlari soxta bo'lishi mumkin. Real hayotda tanimagan insonga ishonilmaydi!",
        didYouKnow: "Bilasizmi? Faqat hayotda shaxsan taniydigan sinfdosh va qarindoshlar bilan yozishgan ma'qul!",
        miniMission: {
          title: "Sehrli Qalqon",
          description: "Begona profil Umarga sovg'a beraman desa Umar nima qiladi?",
          question: "Internetda begona odam sovg'a taklif qilsa nima qilamiz?",
          choices: [
            {
              id: 'c1',
              text: "Qabul qilmaymiz va darhol ota-onamizga aytamiz 🛡️",
              isCorrect: true,
              encouragement: "Ajoyib qalqon! Begonalarga aldanmaslik - kiber xavfsizlik qalqoni! 🏆"
            },
            {
              id: 'c2',
              text: "Xatni o'chirib yuboramiz 🚫",
              isCorrect: true,
              encouragement: "Juda to'g'ri! Noma'lum xatlardan yiroq bo'lamiz! 🌟"
            }
          ]
        }
      },
      {
        id: 'internet-4',
        number: 4,
        title: "Yolg'on Xabarlar va Havolalar",
        emoji: '🎁',
        illustrationBg: 'bg-gradient-to-b from-amber-200 to-yellow-300',
        story: "Kamola planshetida 'Siz 1.000.000 olmos yutib oldingiz! Shu havola ustiga bosing!' degan yorqin xabarni ko'rib qoldi. U buni soxta tuzoq ekanligini darhol payqadi!",
        knowledgeCard: "Internetda yorqin reklamalar va tekin sovg'alar va'da qiluvchi soxta havolalar (virusli linklar) bo'ladi.",
        safetyTip: "Noma'lum havola va tugmalarni ('Bosing', 'Yuklab oling') hech qachon bosmang!",
        funFact: "Tuzoq xabarlar 'Fishin' (qarmaqqa ilish) deyiladi, chunki ular foydalanuvchini aldashga urinishadi!",
        didYouKnow: "Bilasizmi? Hech kim internetda tasodifan tekin qimmatbaho sovg'alar tarqatmaydi!",
        miniMission: {
          title: "Tuzoqni Payqa",
          description: "Kamola yorqin 'Yutib oldingiz' tugmasini bosishi kerakmi?",
          question: "Sehrli yutug'i bor deyilgan noma'lum linklarni bosamizmi?",
          choices: [
            {
              id: 'c1',
              text: "Yo'q, bu soxta havola va virus bo'lishi mumkin! 🛑",
              isCorrect: true,
              encouragement: "Ofarin! Hushyorligingiz sizni viruslardan va tuzoqlardan asradi! 🌟"
            },
            {
              id: 'c2',
              text: "Ota-onamizga ko'rsatib tekshiramiz 🔍",
              isCorrect: true,
              encouragement: "Dono qaror! Kattalar havolani xavfsizligini tekshirib berishadi! ✨"
            }
          ]
        }
      },
      {
        id: 'internet-5',
        number: 5,
        title: "Online O'yinlar va Vaqt Me'yori",
        emoji: '🎮',
        illustrationBg: 'bg-gradient-to-b from-teal-200 to-emerald-300',
        story: "Sardor qiziqarli poyga o'yinini o'ynayotgan edi. Taymer do'stona jiringlagach, u planshetni chetga surib, oilasi bilan bog'da sayr qilishga chiqdi. Haqqoniy muvozanat!",
        knowledgeCard: "Ekran oldida juda ko'p o me'yor o me'yorida vaqt o'tkazish ko'zlarga va salomatlikka zarar qiladi.",
        safetyTip: "Har 30 daqiqa o'yindan so'ng ko'zlar uchun mashq bajaring va toza havoda harakat qiling!",
        funFact: "Inson ko'zlari ekranga qaraganda kamroq miltillaydi, shuning uchun tez toliqadi!",
        didYouKnow: "Bilasizmi? Real hayotdagi do'stlar va o'yinlar hamisha virtual o'yinlardan qiziqroq!",
        miniMission: {
          title: "Vaqt Taymeri",
          description: "Sardor o'yin vaqti tugagach nima qildi?",
          question: "Ekran vaqti tugagach nima qilamiz?",
          choices: [
            {
              id: 'c1',
              text: "Planshetni o me'yorida o'chirib, dam olamiz va mashq qilamiz 🚴",
              isCorrect: true,
              encouragement: "Barakalla! O'z vaqtini to'g me'yorida taqsimlash - haqiqiy chempionlik! 🏆"
            },
            {
              id: 'c2',
              text: "Ko'zlarimizni yumib 1 daqiqa miltillatamiz 👀",
              isCorrect: true,
              encouragement: "To'g'ri! Ko'zlar salomatligi eng muhim! 🎉"
            }
          ]
        }
      },
      {
        id: 'internet-6',
        number: 6,
        title: "Internetda Do'stona va Hurmatli Bo'ling!",
        emoji: '💖',
        illustrationBg: 'bg-gradient-to-b from-pink-200 to-rose-300',
        story: "Asal internetdagi loyihasida do'stining chizgan rasmini ko'rib, samimiy: 'Juda chiroyli chiqibdi! Barakalla!' deb izoh qoldirdi. Xushmuomalalik har qayerda go'zal!",
        knowledgeCard: "Kiber-buling (internetda birovni xafa qilish) yomon odat. Internetda ham har doim do'stona va mehribon bo'lish kerak.",
        safetyTip: "Agar internetda kimmadir sizni xafa qilsa yoki qo me'pol yozsa, xafa bo'lmang! U profilni bloklang va kattalarga ayting.",
        funFact: "Yaxshi va shirin so'zlar inson kayfiyatini ko me'taradi va quvonch bag me'ishlaydi!",
        didYouKnow: "Bilasizmi? Internet odobi 'Netiket' deb ataladi!",
        miniMission: {
          title: "Ezgu So'zlar",
          description: "Asal do'stining ishiga qanday munosabat bildirdi?",
          question: "Internetda muloqot qilganda qanday bo'lishimiz kerak?",
          choices: [
            {
              id: 'c1',
              text: "Har doim xushmuomala, do'stona va mehribon bo'lamiz 💖",
              isCorrect: true,
              encouragement: "Ofarin! Sizning ezgu so'zlaringiz dunyoni yoritadi! +10 XP ⭐"
            },
            {
              id: 'c2',
              text: "Birovni xafa qiladigan gap yozmaymiz 🌈",
              isCorrect: true,
              encouragement: "Super! Sof va go'zal netiket qoidasi! 🎉"
            }
          ]
        }
      }
    ]
  },
  {
    id: 'waste',
    title: "Chiqindilarni Saralash",
    subtitle: "Sayyoramizni toza va yashil tutish sirlari",
    icon: '♻️',
    color: 'bg-emerald-500',
    bgGradient: 'from-emerald-400 via-teal-500 to-green-600',
    borderColor: 'border-emerald-400',
    accentColor: 'bg-emerald-100 text-emerald-900 border-emerald-300',
    lessons: [
      {
        id: 'waste-1',
        number: 1,
        title: "Sehrli Saralash: Plastik Idishlar",
        emoji: '🍾',
        illustrationBg: 'bg-gradient-to-b from-yellow-200 to-amber-300',
        story: "Zulxumor suv idishini bo'shatgach, sariq rangli axlat qutisiga tashladi. U yerda sariq belgi bor edi: 'Faqat Plastik!'. Plastiklar yangi o'yinchoqlarga aylanadi!",
        knowledgeCard: "Plastik shisha va idishlar maxsus sariq qutiga yig'iladi. Ular qayta ishlanib yangi buyumlarga aylantiriladi.",
        safetyTip: "Plastik idishlarni tashlashdan oldin ularning havosini siqib kichiklashtiring!",
        funFact: "25 ta plastik shishadan 1 ta issiq va yumshoq flis nimcha tikish mumkin!",
        didYouKnow: "Bilasizmi? Plastik tabiatda yoyilishi uchun 450 yil kerak bo'ladi, shuning uchun uni qayta ishlash shart!",
        miniMission: {
          title: "Plastik Saralash",
          description: "Bo'shagan plastik idish qaysi rangli qutiga tashlanadi?",
          question: "Plastik idishlarni qaysi qutiga tashlaymiz?",
          choices: [
            {
              id: 'c1',
              text: "Sariq rangli 'Plastik' qutisiga 🟡",
              isCorrect: true,
              encouragement: "Ajoyib! Plastik sehrli tarzda qayta ishlanadi! 🌟"
            },
            {
              id: 'c2',
              text: "Qutini siqib kichiklashtirib tashlaymiz 🍾",
              isCorrect: true,
              encouragement: "Juda to'g'ri! Joy tejaladi va tartib bo'ladi! 🏆"
            }
          ]
        }
      },
      {
        id: 'waste-2',
        number: 2,
        title: "Qog'oz va Kartonlarni Asraylik!",
        emoji: '📄',
        illustrationBg: 'bg-gradient-to-b from-blue-200 to-sky-300',
        story: "Bobur chizgan eski daftarlarini va karton qutilarni ko'k idishga solib qo'ydi. Har bir ko'k qutiga topshirilgan qog'oz o'rmondagi daraxtlarni saqlab qoladi!",
        knowledgeCard: "Qog'oz va kartonlar ko'k qutiga yig'iladi. Qog'oz qayta ishlansa, minglab tirik daraxtlar kesilishdan saqlanadi.",
        safetyTip: "Yog'li yoki kir bo'lgan qog'oz salfetkalarni qog'oz qutisiga tashlamang!",
        funFact: "1 tonna qayta ishlangan qog'oz 17 ta katta daraxtni kesilishdan saqlab qoladi!",
        didYouKnow: "Bilasizmi? Qog'ozni 7 martagacha qayta ishlab yangi kitob va daftarlar qilish mumkin!",
        miniMission: {
          title: "Daraxtlar Himoyachisi",
          description: "Bobur karton qutini qaysi rangli idishga tashlaydi?",
          question: "Qog'oz va kartonlar qaysi idishga solinadi?",
          choices: [
            {
              id: 'c1',
              text: "Ko'k rangli 'Qog'oz' idishiga 🔵",
              isCorrect: true,
              encouragement: "Ofarin! Siz daraxtlarni va o'rmon do'stlarimizni saqladingiz! 🌳"
            },
            {
              id: 'c2',
              text: "Eski daftarlarni yig'ib topshiramiz 📚",
              isCorrect: true,
              encouragement: "Ajoyib! Qog'oz qayta ishlashga tayyor! ✨"
            }
          ]
        }
      },
      {
        id: 'waste-3',
        number: 3,
        title: "Shisha Idishlar Sehr-jodusi",
        emoji: '🍾',
        illustrationBg: 'bg-gradient-to-b from-emerald-200 to-teal-300',
        story: "Shirin sharbat shisha idishini yashil qutiga sekin solib qo'ydi. Shisha idishlar cheksiz marotaba qayta eritilib, yepyangi flakon va bankalarga aylanadi!",
        knowledgeCard: "Shisha buyumlar yashil qutiga yig'iladi. Shisha sifati buzilmasdan ming marta qayta ishlanishi mumkin.",
        safetyTip: "Sungan shishalarga qo'l tegizmang! Kattalarga ayting va ehtiyotkorlik bilan yig'ing.",
        funFact: "Shisha qumdan va yuqori haroratli alovdan tayyorlanadi!",
        didYouKnow: "Bilasizmi? Qayta ishlangan bitta shisha idish kompyuterni 25 daqiqa ishlatishga yetadigan energiyani tejaydi!",
        miniMission: {
          title: "Shisha Idish",
          description: "Shisha sharbat idishi qaysi idishga tashlanadi?",
          question: "Shishalarni qaysi qutiga yig'amiz?",
          choices: [
            {
              id: 'c1',
              text: "Yashil rangli 'Shisha' idishiga 🟢",
              isCorrect: true,
              encouragement: "To'ppa-to'g'ri! Yashil quti - shishalar maskani! 🌟"
            },
            {
              id: 'c2',
              text: "Sungan bo'lsa kattalardan yordam so'raymiz ⚠️",
              isCorrect: true,
              encouragement: "Juda dono va xavfsiz qaror! 🏆"
            }
          ]
        }
      },
      {
        id: 'waste-4',
        number: 4,
        title: "Organik Chiqindilar va Kompost",
        emoji: '🍎',
        illustrationBg: 'bg-gradient-to-b from-amber-200 to-orange-300',
        story: "Olma po me'stlog'i va sabzavot qoldiqlarini Aziz jigarrang idishga tashladi. Bu organik chiqindilar tuproqda o'g'itga tozalanadi va yangi chechaklarni o'stiradi!",
        knowledgeCard: "Oziq-ovqat qoldiqlari, meva po me'stloqlari va barglar - organik chiqindilardir. Ular tuproq uchun foydali kompost bo me'ladi.",
        safetyTip: "Organik chiqindilarni alohida tutish plastik va qog'ozlarni toza saqlashga yordam beradi!",
        funFact: "Kompost tuproqni minerallar bilan boyitadi va bog'dagi mevalarni shirin qiladi!",
        didYouKnow: "Bilasizmi? Chuvalchanglar organik chiqindilarni eng zo'r tuproqqa aylantiruvchi kichik bog'bonlardir!",
        miniMission: {
          title: "Organik O'g'it",
          description: "Olma po'stlog'i nima bo'lib tuproqqa yordam beradi?",
          question: "Meva va sabzavot qoldiqlari nima uchun kerak?",
          choices: [
            {
              id: 'c1',
              text: "O'simlik va gullar uchun o'g'it (kompost) bo'ladi 🌿",
              isCorrect: true,
              encouragement: "Ofarin! Tabiat barcha narsani qayta jonlantiradi! 🌸"
            },
            {
              id: 'c2',
              text: "Jigarrang yoki kulrang qutiga solinadi 🟤",
              isCorrect: true,
              encouragement: "To'g'ri! Organik bo me'limga topshiriladi! ✨"
            }
          ]
        }
      },
      {
        id: 'waste-5',
        number: 5,
        title: "Qayta Ishlash Zavodi Sayohati",
        emoji: '🏭',
        illustrationBg: 'bg-gradient-to-b from-cyan-200 to-blue-300',
        story: "Sparky va Nodir sehrli avtobusda Qayta Ishlash Zavodiga sayohat qilishdi! U yerda robot va saralash lentalari axlatni toza xom-ashyoga aylantirardi.",
        knowledgeCard: "Qayta ishlash zavodida (Recycling Plant) chiqindilar yuviladi, maydalanadi va yangi mahsulotga aylantiriladi.",
        safetyTip: "3R oltin qoidasi: Reduce (Kamaytir), Reuse (Qayta ishlat), Recycle (Qayta ishla)!",
        funFact: "Dunyodagi eng katta qayta ishlash zavodlari kuniga tonnalab plastiklarni yangi velosiped va mebellarga aylantiradi!",
        didYouKnow: "Bilasizmi? Qayta ishlash belgisi - bu doira bo'ylab harakatlanayotgan 3 ta yashil ko'rsatkichdir!",
        miniMission: {
          title: "3R Qoidasi",
          description: "Nodir 3R qoidasining eng birinchi bosqichi nima ekanligini aytdi?",
          question: "3R qoidasi nimani anglatadi?",
          choices: [
            {
              id: 'c1',
              text: "Chiqindini kamaytirish, qayta ishlatish va saralash ♻️",
              isCorrect: true,
              encouragement: "Ofarin! Siz haqiqiy Yer sayyorasi posbonisiz! 🌟"
            },
            {
              id: 'c2',
              text: "Eski buyumlarga yangi hayot bag'ishlash ✨",
              isCorrect: true,
              encouragement: "Ajoyib fikr! Qayta foydalanish juda foydali! 🏆"
            }
          ]
        }
      },
      {
        id: 'waste-6',
        number: 6,
        title: "Nima uchun Tabiatni Asrash Muhim?",
        emoji: '🌍',
        illustrationBg: 'bg-gradient-to-b from-emerald-200 to-green-300',
        story: "G'ofur bog'da aylanib, oppoq qaldirg'ochlar va tiniq soy suvidan quvondi. U biladiki, toza tabiat - bizning umumiy katta va go'zal uyimizdir!",
        knowledgeCard: "Chiqindilarni saralash va tabiatni ozoda tutish havo va suvlarni toza, hayvonot va o'simlik dunyosini sog'lom qiladi.",
        safetyTip: "Ko'chada ketayotganda hech qachon axlatni yerga tashlamang! Hamisha axlat qutisini topib tashlang.",
        funFact: "Toza havoda o'sadigan daraxtlar kuniga bir kishi uchun yetadigan o kislorod beradi!",
        didYouKnow: "Bilasizmi? Siz har kuni bitta axlatni to'g'ri qutiga tashlab, Butun Yer shariga yordam bera olasiz!",
        miniMission: {
          title: "Sayyora Qahramoni",
          description: "G'ofur tabiatni toza tutish uchun nima qilishi kerak?",
          question: "Sayyoramizni qanday qilib toza tutamiz?",
          choices: [
            {
              id: 'c1',
              text: "Chiqindilarni to'g'ri saralab, axlat qutichalariga tashlaymiz 🌍💚",
              isCorrect: true,
              encouragement: "Ofarin, haqiqiy Tabiat Posboni! Tabiat sizdan minnatdor! +10 XP ⭐"
            },
            {
              id: 'c2',
              text: "Yashil bog'lar va daraxtlarni parvarish qilamiz 🌳",
              isCorrect: true,
              encouragement: "Super! Go'zal va yashil kelajak barpo etdik! 🎉"
            }
          ]
        }
      }
    ]
  }
];
