const fs = require('fs');
const path = require('path');

// 6 cues from en.vtt:
// 1: 00:00:00.800 --> 00:00:09.500
// Your heart is a muscle, and like every muscle it needs a steady supply of blood. That blood flows through small vessels called coronary arteries.
// 2: 00:00:10.000 --> 00:00:24.500
// Over time, fatty plaque can build up inside these arteries, narrowing them. Less blood reaches the heart, which can cause chest pain, breathlessness or a heart attack.
// 3: 00:00:25.000 --> 00:00:39.500
// When several arteries are badly blocked, doctors may recommend bypass surgery. Just like a road bypass lets traffic avoid a jam, a surgical bypass lets blood flow around a blockage.
// 4: 00:00:40.000 --> 00:00:54.500
// The surgeon uses a healthy blood vessel called a graft, usually taken from inside the chest wall, the leg or the forearm.
// 5: 00:00:55.000 --> 00:01:09.500
// One end of the graft is attached above the blockage and the other end below it. Blood now has a new path to reach the heart muscle.
// 6: 00:01:10.000 --> 00:01:29.500
// Most patients spend a few days in hospital and recover over two to three months. Medicines, cardiac rehabilitation and healthy habits help keep the new grafts open for years. Talk to your heart specialist about whether bypass surgery is right for you.

const translations = {
  hi: [
    "आपका दिल एक मांसपेशी है, और हर मांसपेशी की तरह इसे रक्त की निरंतर आपूर्ति की आवश्यकता होती है। यह रक्त कोरोनरी धमनियों नामक छोटी नलिकाओं से होकर बहता है।",
    "समय के साथ, इन धमनियों के अंदर वसायुक्त प्लाक जमा हो सकता है, जिससे वे संकरी हो जाती हैं। हृदय तक कम रक्त पहुँचता है, जिससे सीने में दर्द, सांस फूलना या दिल का दौरा पड़ सकता है।",
    "जब कई धमनियां गंभीर रूप से अवरुद्ध हो जाती हैं, तो डॉक्टर बाईपास सर्जरी की सलाह दे सकते हैं। जैसे सड़क बाईपास ट्रैफ़िक जाम से बचाता है, वैसे ही सर्जिकल बाईपास रुकावट के चारों ओर रक्त प्रवाह की अनुमति देता है।",
    "सर्जन ग्राफ्ट नामक एक स्वस्थ रक्त वाहिका का उपयोग करता है, जिसे आमतौर पर छाती की दीवार, पैर या हाथ से लिया जाता है।",
    "ग्राफ्ट का एक सिरा रुकावट के ऊपर और दूसरा सिरा उसके नीचे जोड़ा जाता है। अब रक्त के पास हृदय की मांसपेशियों तक पहुँचने का एक नया रास्ता होता है।",
    "अधिकांश मरीज कुछ दिन अस्पताल में बिताते हैं और दो से तीन महीनों में ठीक हो जाते हैं। दवाएं, कार्डिएक पुनर्वास और स्वस्थ आदतें नए ग्राफ्ट को वर्षों तक खुला रखने में मदद करती हैं। अपने हृदय विशेषज्ञ से परामर्श करें।"
  ],
  bn: [
    "আপনার হৃৎপিণ্ড একটি পেশী, এবং প্রতিটি পেশীর মতো এরও নিরবচ্ছিন্ন রক্ত সরবরাহ প্রয়োজন। এই রক্ত করোনারি ধমনী নামক ছোট রক্তনালী দিয়ে প্রবাহিত হয়।",
    "সময়ের সাথে সাথে, এই ধমনীগুলির ভিতরে চর্বিযুক্ত প্লাক জমা হতে পারে, যা সেগুলিকে সরু করে দেয়। হৃৎপিণ্ডে কম রক্ত পৌঁছায়, যা বুকে ব্যথা, শ্বাসকষ্ট বা হার্ট অ্যাটাকের কারণ হতে পারে।",
    "যখন একাধিক ধমনী মারাত্মকভাবে অবরুদ্ধ হয়, তখন চিকিৎসকরা বাইপাস সার্জারির পরামর্শ দিতে পারেন। একটি সড়ক বাইপাস যেমন ট্র্যাফিক জ্যাম এড়াতে সাহায্য করে, তেমনি একটি সার্জিক্যাল বাইপাস বাধার চারপাশে রক্ত প্রবাহিত হতে দেয়।",
    "সার্জন গ্রাফ্ট নামক একটি সুস্থ রক্তনালী ব্যবহার করেন, যা সাধারণত বুকের ভেতরের প্রাচীর, পা বা বাহু থেকে নেওয়া হয়।",
    "গ্রাফ্টের এক প্রান্ত বাধার উপরে এবং অপর প্রান্ত বাধার নিচে সংযুক্ত করা হয়। এখন হৃৎপিণ্ডের পেশীতে পৌঁছানোর জন্য রক্তের একটি নতুন পথ তৈরি হয়।",
    "বেশিরভাগ রোগী হাসপাতালে কয়েক দিন থাকেন এবং দুই থেকে তিন মাসের মধ্যে সুস্থ হয়ে ওঠেন। ওষুধ, কার্ডিয়াক পুনর্বাসন এবং স্বাস্থ্যকর অভ্যাস গ্রাফ্ট দীর্ঘকাল সচল রাখতে সহায়তা করে। আপনার চিকিৎসকের সাথে কথা বলুন।"
  ],
  ar: [
    "‫قلبك عضلة، ومثل أي عضلة فهو يحتاج إلى تدفق مستمر من الدم. يتدفق هذا الدم عبر أوعية دقيقة تسمى الشرايين التاجية.‬",
    "‫مع مرور الوقت، يمكن أن تتراكم اللويحات الدهنية داخل هذه الشرايين مما يؤدي إلى تضييقها. فيصل دم أقل إلى القلب، مسبباً ألم الصدر أو ضيق التنفس أو النوبة القلبية.‬",
    "‫عند انسداد عدة شرايين بشدة، قد يوصي الأطباء بجراحة المجازة التاجية. مثلما يتجاوز الطريق الالتفافي الازدحام المروري، تتيح المجازة الجراحية تدفق الدم حول الانسداد.‬",
    "‫يستخدم الجراح وعاءً دموياً سليماً يسمى طُعماً، يُؤخذ عادةً من داخل جدار الصدر أو الساق أو الساعد.‬",
    "‫يتم توصيل أحد طرفي الطُعم فوق الانسداد والطرف الآخر أسفله. وبذلك يصبح للدم مسار جديد للوصول إلى عضلة القلب.‬",
    "‫يقضي معظم المرضى بضعة أيام في المستشفى ويتعافون خلال شهرين إلى ثلاثة أشهر. تساعد الأدوية والتأهيل القلبي والعادات الصحية في الحفاظ على الطعوم لسنوات. استشر طبيب القلب الخاص بك.‬"
  ],
  fr: [
    "Votre cœur est un muscle, et comme tout muscle, il a besoin d'un apport régulier en sang. Ce sang circule dans de petits vaisseaux appelés artères coronaires.",
    "Avec le temps, des plaques graisseuses peuvent s'accumuler dans ces artères et les rétrécir. Moins de sang atteint le cœur, ce qui peut causer des douleurs thoraciques, un essoufflement ou un infarctus.",
    "Lorsque plusieurs artères sont gravement obstruées, les médecins recommandent un pontage coronarien. Tout comme une déviation routière contourne un embouteillage, un pontage permet au sang de contourner le blocage.",
    "Le chirurgien utilise un vaisseau sanguin sain appelé greffon, généralement prélevé à l'intérieur de la paroi thoracique, dans la jambe ou l'avant-bras.",
    "Une extrémité du greffon est fixée au-dessus du blocage et l'autre en dessous. Le sang dispose désormais d'un nouveau chemin pour irriguer le muscle cardiaque.",
    "La plupart des patients restent quelques jours à l'hôpital et récupèrent en deux à trois mois. Les médicaments, la réadaptation cardiaque et de saines habitudes aident à maintenir les greffons ouverts pendant des années."
  ],
  es: [
    "Su corazón es un músculo y, como todo músculo, necesita un suministro constante de sangre. Esa sangre fluye a través de pequeños vasos llamados arterias coronarias.",
    "Con el tiempo, la placa de grasa puede acumularse dentro de estas arterias y estrecharlas. Llega menos sangre al corazón, lo que puede causar dolor en el pecho, dificultad para respirar o un ataque cardíaco.",
    "Cuando varias arterias están muy obstruidas, los médicos pueden recomendar una cirugía de bypass. Al igual que una circunvalación vial evita el tráfico, un bypass quirúrgico permite que la sangre fluya alrededor del bloqueo.",
    "El cirujano utiliza un vaso sanguíneo sano llamado injerto, que generalmente se extrae del interior de la pared torácica, la pierna o el antebrazo.",
    "Un extremo del injerto se conecta por encima del bloqueo y el otro por debajo. La sangre tiene ahora una nueva vía para llegar al músculo cardíaco.",
    "La mayoría de los pacientes pasan unos días en el hospital y se recuperan en dos o tres meses. Los medicamentos, la rehabilitación cardíaca y hábitos saludables ayudan a mantener los injertos abiertos durante años."
  ],
  pt: [
    "O seu coração é um músculo e, como qualquer músculo, necessita de um fornecimento constante de sangue. Esse sangue circula através de pequenos vasos chamados artérias coronárias.",
    "Com o tempo, placas de gordura podem acumular-se dentro destas artérias, estreitando-as. Menos sangue chega ao coração, o que pode causar dor no peito, falta de ar ou um ataque cardíaco.",
    "Quando várias artérias estão gravemente obstruídas, os médicos podem recomendar uma cirurgia de bypass. Tal como um desvio na estrada evita o trânsito, um bypass cirúrgico permite que o sangue contorne o bloqueio.",
    "O cirurgião utiliza um vaso sanguíneo saudável chamado enxerto, normalmente colhido no interior da parede torácica, na perna ou no antebraço.",
    "Uma extremidade do enxerto é fixada acima da obstrução e a outra abaixo dela. O sangue tem agora um novo caminho para chegar ao músculo cardíaco.",
    "A maioria dos doentes passa alguns dias no hospital e recupera ao longo de dois a três meses. Medicamentos, reabilitação cardíaca e hábitos saudáveis ajudam a manter os novos enxertos desobstruídos durante anos."
  ],
  ru: [
    "Сердце — это мышца, и ей требуется постоянный приток крови. Кровь поступает по тонким сосудам — коронарным артериям.",
    "Со временем внутри этих артерий могут накапливаться жировые бляшки, сужая просвет. К сердцу поступает меньше крови, что вызывает боль в груди, одышку или инфаркт миокарда.",
    "Когда несколько артерий сильно заблокированы, врачи рекомендуют операцию аортокоронарного шунтирования (АКШ). Как объездная дорога помогает избежать пробки, так и шунт направляет кровь в обход закупорки.",
    "Хирург использует здоровый кровеносный сосуд — шунт, который обычно берут из грудной стенки, ноги или предплечья.",
    "Один конец шунта подшивается выше места закупорки, а другой — ниже. Теперь у крови есть новый путь для питания сердечной мышцы.",
    "Большинство пациентов проводят несколько дней в больнице и восстанавливаются за два-три месяца. Лекарства, кардиореабилитация и здоровый образ жизни сохраняют шунты проходимыми на долгие годы."
  ],
  sw: [
    "Moyo wako ni misuli, na kama misuli yoyote unahitaji ugavi thabiti wa damu. Damu hiyo inapita kupitia mishipa midogo inayoitwa ateri za moyo.",
    "Baada ya muda, mafuta yanaweza kujikusanya ndani ya ateri hizi na kuzibana. Damu kidogo inafika kwenye moyo, jambo linaloweza kusababisha maumivu ya kifua, kukosa pumzi au shambulio la moyo.",
    "Wakati ateri kadhaa zimeziba sana, madaktari wanaweza kupendekeza upasuaji wa kupita kando (bypass). Kama vile barabara ya mchepuko inavyosaidia kuepuka foleni, upasuaji huu unawezesha damu kupita pembeni ya kizuizi.",
    "Daktari wa upasuaji hutumia mshipa mzuri wa damu unaoitwa grafti, unaochukuliwa kutoka kwenye ukuta wa kifua, mguu au mkono.",
    "Ncha moja ya grafti inaunganishwa juu ya kizuizi na nyingine chini yake. Sasa damu ina njia mpya ya kufika kwenye misuli ya moyo.",
    "Wagonjwa wengi hukaa hospitalini siku chache na kupona ndani ya miezi miwili hadi mitatu. Dawa, mazoezi ya kurekebisha moyo na mtindo bora wa maisha husaidia kuweka grafti wazi kwa miaka mingi."
  ],
  uz: [
    "Yuragingiz mushakdir va har qanday mushak kabi unga doimiy qon ta'minoti zarur. Bu qon toj (koronar) arteriyalari deb ataladigan mayda tomirlar orqali oqadi.",
    "Vaqt o'tishi bilan bu arteriyalar ichida yog' qatlamlari to'planib, ularni toraytirishi mumkin. Yurakka kamroq qon yetib boradi, bu ko'krak og'rig'i, nafas qisishi yoki infarktga sabab bo'lishi mumkin.",
    "Bir nechta arteriyalar qattiq to'silganda, shifokorlar shuntlash operatsiyasini tavsiya qilishlari mumkin. Aylanma yo'l tirbandlikni chetlab o'tishga yordam berganidek, jarrohlik shuntlashi ham qonni to'siq atrofidan o'tkazadi.",
    "Jarroh ko'krak qafasi devori, oyoq yoki bilakdan olinadigan sog'lom qon tomiridan (shuntdan) foydalanadi.",
    "Shuntning bir uchi to'siqdan yuqoriga, ikkinchi uchi esa pastga ulanadi. Endi qon yurak mushagiga yetib borish uchun yangi yo'lga ega bo'ladi.",
    "Aksariyat bemorlar shifoxonada bir necha kun o'tkazadilar va ikki-uch oy davomida tuzaladilar. Dori-darmonlar, kardio-reabilitatsiya va sog'lom turmush tarzi yangi shuntlarni uzoq yillar ochiq saqlashga yordam beradi."
  ],
  so: [
    "Wadnahaagu waa muruq, sida muruq kasta wuxuu u baahan yahay dhiig joogto ah. Dhiiggaasi wuxuu dhex maraa xididdada yaryar ee loo yaqaan xididdada wadnaha (coronary arteries).",
    "Waqti ka dib, dufan ayaa ku ururi kara xididdadan gudahooda, taasoo cidhiidhi ka dhigaysa. Dhiig yar ayaa gaadha wadnaha, taasoo keeni karta laab xanuun, neef-qabasho ama wadno-istaag.",
    "Marka xididdo dhowr ah si xun u xidhmeen, dhakhaatiirtu waxay ku talin karaan qalliinka bypass-ka. Sida waddada wareegga ah looga fogaado ciriiriga, qalliinka bypass-ku wuxuu u oggolaanayaa dhiigga inuu maro xannibaadda agteeda.",
    "Dhakhtarka qalliinka wuxuu isticmaalaa xidid dhiig oo caafimaad qaba oo loo yaqaan graft, kaasoo inta badan laga soo qaado laabta gudaheeda, lugta ama gacanta.",
    "Hal daraf oo graft-ka ah ayaa lagu xidhaa xannibaadda korkeeda, kan kalena hoosteeda. Dhiiggu hadda wuxuu leeyahay waddo cusub oo uu ku gaadho muruqa wadnaha.",
    "Bukaannada badankoodu waxay maalmo kooban ku qaataan cisbitaalka waxayna ku bogsadaan laba ilaa saddex bilood gudahood. Dawooyinka, baxnaaninta wadnaha iyo caadooyinka caafimaadka qaba waxay caawiyaan in graft-yadu furnaadaan sanado badan."
  ]
};

const timestamps = [
  { start: "00:00:00.800", end: "00:00:09.500" },
  { start: "00:00:10.000", end: "00:00:24.500" },
  { start: "00:00:25.000", end: "00:00:39.500" },
  { start: "00:00:40.000", end: "00:00:54.500" },
  { start: "00:00:55.000", end: "00:01:09.500" },
  { start: "00:01:10.000", end: "00:01:29.500" },
];

for (const [lang, cues] of Object.entries(translations)) {
  let vtt = `WEBVTT - How Heart Bypass Surgery (CABG) Works (${lang.toUpperCase()})\n\n`;
  cues.forEach((text, idx) => {
    vtt += `${idx + 1}\n${timestamps[idx].start} --> ${timestamps[idx].end}\n${text}\n\n`;
  });
  const outPath = path.join('public/subtitles/cabg', `${lang}.vtt`);
  fs.writeFileSync(outPath, vtt, 'utf8');
  console.log('Created:', outPath);
}
