import { Badge, CuriosityFact, Story } from '../types';

export const INITIAL_BADGES: Badge[] = [
  {
    id: 'first-spark',
    title: 'Birinchi Uchqun ⚡',
    icon: '⚡',
    description: 'Sparky AI ga birinchi savolingizni berdingiz!',
    category: 'wonder',
    unlocked: false,
    color: 'bg-amber-400 text-amber-900 border-amber-300'
  },
  {
    id: 'space-cadet',
    title: 'Koinot Iztopari 🚀',
    icon: '🚀',
    description: 'Koinot sayohatida barcha 8 ta planetani o\'rgandingiz!',
    category: 'space',
    unlocked: false,
    color: 'bg-indigo-400 text-indigo-900 border-indigo-300'
  },
  {
    id: 'story-crafter',
    title: 'Sehrli Ertakchi 📖',
    icon: '📖',
    description: 'Sparky bilan birgalikda sehrli ertak yaratdingiz!',
    category: 'story',
    unlocked: false,
    color: 'bg-emerald-400 text-emerald-900 border-emerald-300'
  },
  {
    id: 'music-maestro',
    title: 'Musiqa Ustasi 🎵',
    icon: '🎵',
    description: 'Musiqa bo\'limida qo\'shiqli videoni tomosha qildingiz!',
    category: 'music',
    unlocked: false,
    color: 'bg-purple-400 text-purple-900 border-purple-300'
  },
  {
    id: 'animal-whisperer',
    title: 'Hayvonlar Do\'sti 🦁',
    icon: '🦁',
    description: '5 ta hayvonning sirli ovozlarini tingladingiz!',
    category: 'wonder',
    unlocked: false,
    color: 'bg-orange-400 text-orange-900 border-orange-300'
  },
  {
    id: 'kindness-hero',
    title: 'Mehribon Qahramon 💖',
    icon: '💖',
    description: 'Ertakda do\'stona va g\'amxo\'r qaror qabul qildingiz!',
    category: 'social',
    unlocked: false,
    color: 'bg-pink-400 text-pink-900 border-pink-300'
  },
  {
    id: 'badge-creator',
    title: 'Nishon Rassomi 🎨',
    icon: '🎨',
    description: 'O\'zingizning shaxsiy nishon stikeringizni yaratdingiz!',
    category: 'wonder',
    unlocked: false,
    color: 'bg-cyan-400 text-cyan-900 border-cyan-300'
  },
  {
    id: 'super-curious',
    title: 'Bilimdon Zukko 🧠',
    icon: '🧠',
    description: 'Sparky AI ga 5 ta qiziqarli savol berdingiz!',
    category: 'wonder',
    unlocked: false,
    color: 'bg-yellow-400 text-yellow-900 border-yellow-300'
  },
  {
    id: 'lesson-starter',
    title: 'Birinchi Qadam 📚',
    icon: '📚',
    description: 'Birinchi saboqni muvaffaqiyatli tugatdingiz!',
    category: 'wonder',
    unlocked: false,
    color: 'bg-sky-400 text-sky-900 border-sky-300'
  },
  {
    id: 'road-master',
    title: 'Yo\'l Xavfsizligi Ustasi 🚦',
    icon: '🚦',
    description: 'Barcha yo\'l xavfsizligi saboqlarini tamomladingiz!',
    category: 'social',
    unlocked: false,
    color: 'bg-red-400 text-red-900 border-red-300'
  },
  {
    id: 'quiz-whiz',
    title: 'Viktorina Chempioni 🏆',
    icon: '🏆',
    description: 'Kamida bitta viktorinani yakunladingiz!',
    category: 'wonder',
    unlocked: false,
    color: 'bg-amber-400 text-amber-900 border-amber-300'
  },
  {
    id: 'star-collector',
    title: 'Yulduz Yig\'uvchi ⭐',
    icon: '⭐',
    description: '50 ta yulduz to\'pladingiz! Zo\'r natija!',
    category: 'wonder',
    unlocked: false,
    color: 'bg-yellow-400 text-yellow-900 border-yellow-300'
  },
  {
    id: 'game-master',
    title: 'O\'yin Qahramoni 🎮',
    icon: '🎮',
    description: 'O\'yinlar bo\'limida o\'yin o\'ynadingiz!',
    category: 'social',
    unlocked: false,
    color: 'bg-emerald-400 text-emerald-900 border-emerald-300'
  }
];

export const CURIOSITY_FACTS: CuriosityFact[] = [
  {
    id: 'fact-1',
    question: 'Nima uchun osmon mos-moviy bo\'lib ko\'rinadi? 🌤️',
    answer: 'Quyosh nuri kamalakning barcha ranglaridan tashkil topgan! Nur Havodagi mitti gaz zarralariga urilganda, ko\'k nur har tomonga sochilib, osmonni chiroyli moviy ko\'rsatadi!',
    category: 'science',
    funFact: 'Havo bo\'lmagan ochiq koinotda osmon hatto Quyosh porlab turganda ham qop-qora bo\'ladi!',
    icon: '🌤️',
    color: 'from-blue-400 to-cyan-300'
  },
  {
    id: 'fact-2',
    question: 'Qushlar qanday qilib baland uchishadi? 🐦',
    answer: 'Qushlarning qanotlari maxsus egilgan shaklga ega! Havo qanot ustidan tezroq o\'tib, ostidan ko\'taradi. Bu ularga shamolda xuddi arg\'imchoq uchgandek yordam beradi!',
    category: 'animals',
    funFact: 'Kolibri qushi orqaga qarab ham ucha oladi va sekundiga 80 marta qanot qoqadi!',
    icon: '🐦',
    color: 'from-amber-400 to-orange-300'
  },
  {
    id: 'fact-3',
    question: 'Nega kuzda daraxt barglari sariq-qizil bo\'ladi? 🍁',
    answer: 'Bahor va yozda barglar quyosh nuridan yashil oziq tayyorlaydi. Kuzda daraxtlar qishki hordiqqa tayyorlanganda, yashil pigment ostidagi yashiringan sariq va olovrang jilolar ko\'rinadi!',
    category: 'nature',
    funFact: 'O\'zbekistonda Yashil Makon loyihasi doirasida har yili millionlab yangi ko\'chatlar ekiladi!',
    icon: '🍁',
    color: 'from-red-400 to-amber-300'
  },
  {
    id: 'fact-4',
    question: 'Sovun pufakchalari nega har doim yumaloq bo\'ladi? 🫧',
    answer: 'Suv zarrachalari bir-birining qo\'lidan mahkam tutishni yaxshi ko\'radi! Yumaloq shar shakli havoni eng kichik sirt maydoni bilan ushlab turadi!',
    category: 'science',
    funFact: 'Qishda sovun pufakchasini muzlatib, muzli muz-kristall sharchaga aylantirish mumkin!',
    icon: '🫧',
    color: 'from-teal-400 to-emerald-300'
  },
  {
    id: 'fact-5',
    question: 'Mushuklar qorong\'ida qanday qilib yaxshi ko\'rishadi? 🐱',
    answer: 'Mushuklarning ko\'zi orqasida maxsus \'tapetum\' ko\'zgusi bor! U hatto eng mitti nur zarrasini ham aks ettirib, tungi qahramonlardek ko\'rishga yordam beradi!',
    category: 'animals',
    funFact: 'Mushuk mo\'ylovlari ularga eshik yoki teshikdan sig\'ish-sig\'maslikni aytib beradigan sezgichdir!',
    icon: '🐱',
    color: 'from-purple-400 to-pink-300'
  },
  {
    id: 'fact-6',
    question: 'Kamalak qanday paydo bo\'ladi? 🌈',
    answer: 'Yomg\'ir tomchilari mitti oyna prizmalari kabidir! Quyosh nuri yomg\'ir orasidan o\'tganda egilib, qizil, sariq, yashil, ko\'k va binafsha ranglarga ajraladi!',
    category: 'nature',
    funFact: 'Kamalak aslida to\'liq yumaloq doiradir! Samolyotdan qaraganda to\'liq dairesel kamalakni ko\'rish mumkin!',
    icon: '🌈',
    color: 'from-pink-400 to-yellow-300'
  }
];

export const PLANETS_DATA = [
  {
    name: 'Quyosh ☀️',
    color: 'from-amber-400 to-yellow-500',
    type: 'Yulduz',
    funFact: 'Quyosh shunchalik ulkanki, uning ichiga 1 millionta Yer sig\'adi! U butun Yerni issiqlik va nur bilan ta\'minlaydi.',
    temp: '5,500°C',
    size: 'Ulkan Yulduz',
    funEmoji: '☀️'
  },
  {
    name: 'Merkuriy 🪨',
    color: 'from-slate-400 to-stone-500',
    type: 'Tosh Sayyora',
    funFact: 'Merkuriy Quyosh tizimidagi eng tezkor sayyora! U Quyosh atrofini atigi 88 kunda aylanib chiqadi.',
    temp: '430°C / -180°C',
    size: 'Kichik',
    funEmoji: '🪨'
  },
  {
    name: 'Venera ⚡',
    color: 'from-orange-300 to-amber-500',
    type: 'Bulutli Sayyora',
    funFact: 'Venera qalin sariq bulutlar bilan o\'ralgan bo\'lib, u issiqlikni ko\'rpa kabi ushlab turadi!',
    temp: '465°C',
    size: 'Yer hajmiday',
    funEmoji: '⚡'
  },
  {
    name: 'Yer 🌍',
    color: 'from-blue-500 to-emerald-400',
    type: 'Bizning Makon',
    funFact: 'Bizning go\'zal ko\'k sayyoramiz! Unda okeanlar, toza havo, bag\'rikenlik va O\'zbekiston bor!',
    temp: '15°C',
    size: 'Jonajon Uy',
    funEmoji: '🌍'
  },
  {
    name: 'Mars 🔴',
    color: 'from-red-500 to-orange-600',
    type: 'Qizil Sayyora',
    funFact: 'Mars yuzi qizil temir changi bilan qoplangan! Hozirda unda qiziqarli rover robotlar tadqiqot olib bormoqda.',
    temp: '-60°C',
    size: 'O\'rtacha',
    funEmoji: '🔴'
  },
  {
    name: 'Yupiter 🌀',
    color: 'from-amber-600 to-yellow-700',
    type: 'Gaz Giganti',
    funFact: 'Yupiter - sayyoralar qiroli! Unda 300 yildan beri aylanib yurgan ulkan Qizil Dovo bo\'roni bor.',
    temp: '-110°C',
    size: 'Judayam Ulkan',
    funEmoji: '🌀'
  },
  {
    name: 'Saturn 🪐',
    color: 'from-amber-300 to-yellow-400',
    type: 'Xalqali Sayyora',
    funFact: 'Saturn muz va porloq kometa zarralaridan tashkil topgan muhtasham zanjirli xalqalarga ega!',
    temp: '-140°C',
    size: 'Katta',
    funEmoji: '🪐'
  },
  {
    name: 'Uran ❄️',
    color: 'from-cyan-300 to-blue-400',
    type: 'Muzli Sayyora',
    funFact: 'Uran xuddi sharcha kabi yonboshlab aylanadi! U juda sovuq va chiroyli moviy rangda.',
    temp: '-195°C',
    size: 'Katta',
    funEmoji: '❄️'
  },
  {
    name: 'Neptun 🌊',
    color: 'from-blue-600 to-indigo-700',
    type: 'Moviy Okean Giganti',
    funFact: 'Neptunda kuchli shamollar shunchalik tez esadiki, u Yerdagi eng kuchli dovuldan 5 barobar tezroq!',
    temp: '-200°C',
    size: 'Katta',
    funEmoji: '🌊'
  }
];

export const ANIMALS_DATA = [
  {
    name: 'Sher Bobo 🦁',
    sound: 'Rrrr-Oar!',
    funFact: 'Sherlar kuch yig\'ish uchun kuniga 20 soatgacha uxlashadi!',
    action: 'Qo\'lini ko\'tarib salom beradi!',
    bg: 'bg-amber-100 border-amber-300 text-amber-900',
    freq: 180
  },
  {
    name: 'Filvoy 🐘',
    sound: 'Tooooot!',
    funFact: 'Fillar xartumlarini ulkan suv naychasi kabi ishlatib suv ichishadi!',
    action: 'Favvora qilib suv purkaydi!',
    bg: 'bg-slate-100 border-slate-300 text-slate-900',
    freq: 220
  },
  {
    name: 'Delfinbek 🐬',
    sound: 'Chik-chik chug\'ur!',
    funFact: 'Delfinlar bir-birini do\'stona hushtak kuylari orqali ism bilan chaqirishadi!',
    action: 'To\'lqin ustidan sakrab o\'tadi!',
    bg: 'bg-cyan-100 border-cyan-300 text-cyan-900',
    freq: 880
  },
  {
    name: 'Boyqush Bobo 🦉',
    sound: 'Huu-huu!',
    funFact: 'Boyqushlarning patlari juda yumshoq bo\'lib, ular havoda ovozsiz uchishadi!',
    action: 'Sizga donolik bilan ko\'z qisadi!',
    bg: 'bg-amber-50 border-amber-200 text-amber-900',
    freq: 330
  },
  {
    name: 'Pinchik Pingvin 🐧',
    sound: 'Kvak-kvak!',
    funFact: 'Pingvinlarning ustki patlari muzli suvlarda ham tanasini issiq tutadi!',
    action: 'Muz ustida quvnoq sirpanadi!',
    bg: 'bg-blue-100 border-blue-300 text-blue-900',
    freq: 440
  },
  {
    name: 'Baqa Batir 🐸',
    sound: 'Qur-qur!',
    funFact: 'Daraxt baqalari panjalarida yopishqoq so\'rg\'ichlarga ega bo\'lib bargda uxlay olishadi!',
    action: 'Barg ustiga baland sakraydi!',
    bg: 'bg-emerald-100 border-emerald-300 text-emerald-900',
    freq: 520
  }
];

export const PREMADE_STORIES: Story[] = [
  {
    id: 'story-1',
    title: 'Sparky va Tushgan Yulduzcha 🌟',
    author: 'Sparky Ajdarho',
    coverIcon: '⭐',
    themeColor: 'bg-amber-400 text-amber-950',
    hero: 'Sparky Ajdarho',
    realm: 'Pashsha Bulutlar Mamlakati',
    badgeEarned: 'Yulduz Xaloskori ⭐',
    pages: [
      {
        pageNumber: 1,
        text: 'Sparky momiq bulutlar uzra uchib yurganida mitti "hiq-hiq" ovozini eshitib qoldi. Pushti bulut ustida adashib qolgan Yulduzcha o\'tirardi.',
        illustrationBg: 'from-amber-200 via-pink-200 to-indigo-300',
        interactiveChoice: {
          question: 'Sparky Yulduzchani ovutish uchun birinchi nima qilishi kerak?',
          options: [
            { label: 'Issiq quchoqlab, totli bulut shirinligini ulashadi 🍪', encouragingFeedback: 'Yulduzcha quvonch bilan jilmaydi va shirinlikni yedi!' },
            { label: 'Mayin va yoqimli alla qo\'shig\'ini kuylaydi 🎶', encouragingFeedback: 'Yulduzcha porlab, Sparky bilan birga jo\'r bo\'ldi!' }
          ]
        }
      },
      {
        pageNumber: 2,
        text: 'Yulduzcha osmon burj xaritasini yo\'qotib qo\'yganini aytdi. Sparky sehrli ko\'zoynagiga qarab, uning ota-onasini qidirishga tushdi.',
        illustrationBg: 'from-indigo-300 via-purple-300 to-pink-200',
        interactiveChoice: {
          question: 'Qaysi sehrli yo\'l Yulduzchani uyinga eltadi?',
          options: [
            { label: 'Yorqin Kamalak Saman Yo\'lidan yuradi 🌈', encouragingFeedback: 'Kamalak yo\'li har bir qadamda yanada porladi!' },
            { label: 'Donishmand Boyqush Bobodan yo\'l so\'raydi 🦉', encouragingFeedback: 'Boyqush Bobo qanoti bilan to\'g\'ri burjni ko\'rsatdi!' }
          ]
        }
      },
      {
        pageNumber: 3,
        text: 'To\'satdan Oya Yulduz va Ota Yulduz mehr bilan uchib kelishdi! Ular Sparkyga g\'amxo\'rligi uchun oltin medal topshirishdi!',
        illustrationBg: 'from-yellow-200 via-amber-300 to-orange-200'
      }
    ]
  },
  {
    id: 'story-2',
    title: 'Sehrli Momiq Kulcha 🍪',
    author: 'Quyoncha Pip',
    coverIcon: '🍪',
    themeColor: 'bg-orange-400 text-orange-950',
    hero: 'Quyoncha Pip',
    realm: 'Shirinlik O\'rmoni',
    badgeEarned: 'Sehrli Pazanda 🎨',
    pages: [
      {
        pageNumber: 1,
        text: 'Quyoncha Pip do\'stlariga mo\'ljallab baxt ta\'mli kulcha yopmoqchi bo\'ldi. U oltin bug\'doy uni va shirin dolchinlarni katta idishga soldi.',
        illustrationBg: 'from-orange-200 via-amber-100 to-yellow-200',
        interactiveChoice: {
          question: 'Pip idishga qaysi sehrli masalliqni qo\'shsin?',
          options: [
            { label: 'Kulgi va quvonch uchqunlaridan 🍇', encouragingFeedback: 'Xamir idishda mayin va quvnoq sakray boshladi!' },
            { label: 'Shirin meva sharbatidan 🫐', encouragingFeedback: 'Xamir ajoyib olovrang va moviy tusga kirdi!' }
          ]
        }
      },
      {
        pageNumber: 2,
        text: 'Tandir taymeri "Jiring!" qilganda, quyoshcha shaklidagi xushbo\'y pishiriqlar tayyor bo\'ldi! Hidi butun o\'rmonga tarqaldi.',
        illustrationBg: 'from-amber-200 via-orange-300 to-red-200'
      },
      {
        pageNumber: 3,
        text: 'Pip barcha o\'rmon do\'stlarini — ayiqcha, tiyin va qushchalarni ziyofatga taklif qildi va birgalikda baham ko\'rishdi!',
        illustrationBg: 'from-emerald-200 via-teal-200 to-amber-200'
      }
    ]
  }
];
