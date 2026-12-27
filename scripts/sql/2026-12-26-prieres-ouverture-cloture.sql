-- Prières d'ouverture et de clôture des wirds, en BROUILLON. Le site ne change pas.
-- À faire relire par l'imam, puis à publier depuis le bureau : les liens dans « Réciter le Lazim »,
-- « la Wazifa » et « la Hadara » apparaissent alors tout seuls (identifiants ouverture-wird et cloture-wird).
-- Un brouillon du même nom déjà présent n'est pas écrasé.

insert into public.site_apprendre_brouillons (dahira_id, theme_id, data)
select s.dahira_id, t->>'id', t
from public.sites s,
  jsonb_array_elements($textes$[
 {
  "id": "ouverture-wird",
  "title": "La prière d’ouverture",
  "description": "À dire avant de commencer le wird.",
  "category": "Textes à réciter",
  "icon": "ph-hands-praying",
  "questions": [],
  "ar": {
   "title": "دعاء الافتتاح للأوراد",
   "description": "يُقرأ قبل البدء بالورد."
  },
  "lesson": {
   "recite": {},
   "cards": [
    {
     "title": "Allâhoumma innî nawaytou bi tilâwati hâdhal wirdi",
     "text": "Ô Allah, j’ai l’intention de réciter ce wird,",
     "ar": {
      "title": "اللَّهُمَّ إِنِّي نَوَيْتُ بِتِلَاوَةِ هَذَا الْوِرْدِ"
     },
     "image": "/assets/quiz/intention.svg",
     "imageAlt": "La main sur le cœur : l’intention"
    },
    {
     "title": "wirda sayyidî wa mawlâya Ahmada ibni Mouhammadin at-Tidjânî",
     "text": "le wird de mon guide et maître, Ahmad fils de Mouhammad, At-Tidjânî,",
     "ar": {
      "title": "وِرْدَ سَيِّدِي وَمَوْلَايَ أَحْمَدَ ابْنِ مُحَمَّدٍ التِّجَانِي"
     }
    },
    {
     "title": "ta’zîman wa idjlâlan laka wabtighâ-a mardâtika wa qasdan li wadjhikal karîm",
     "text": "pour Te glorifier, chercher Ta satisfaction et Ton noble visage,",
     "ar": {
      "title": "تَعْظِيمًا وَإِجْلَالًا لَكَ وَابْتِغَاءَ مَرْضَاتِكَ وَقَصْدًا لِوَجْهِكَ الْكَرِيمِ"
     }
    },
    {
     "title": "wa moukhlisan laka min adjlika wa aqoûlou bi imdâdika wa hawlika wa qouwwatika",
     "text": "sincère envers Toi, pour Toi. Je le dis avec Ton aide, Ta puissance et Ta force,",
     "ar": {
      "title": "وَمُخْلِصًا لَكَ مِنْ أَجْلِكَ وَأَقُولُ بِإِمْدَادِكَ وَحَوْلِكَ وَقُوَّتِكَ"
     }
    },
    {
     "title": "bimâ wahabtanî min in’âmika wa tawfîqika",
     "text": "avec ce que Tu m’as donné de Tes bienfaits et de Ton soutien,",
     "ar": {
      "title": "بِمَا وَهَبْتَنِي مِنْ إِنْعَامِكَ وَتَوْفِيقِكَ"
     }
    },
    {
     "title": "mousta’înan bika yâ mouthabbital qouloûb",
     "text": "en Te demandant de l’aide, ô Toi qui rends les cœurs fermes.",
     "ar": {
      "title": "مُسْتَعِينًا بِكَ يَا مُثَبِّتَ الْقُلُوبِ"
     }
    },
    {
     "title": "thabbit qouloûbanâ ’alâ dînika wa îmânika wa tâ’atika wa dawâmi wirdika",
     "text": "Rends nos cœurs fermes dans Ta religion, la foi, l’obéissance et la pratique de Ton wird,",
     "ar": {
      "title": "ثَبِّتْ قُلُوبَنَا عَلَى دِينِكَ وَإِيمَانِكَ وَطَاعَتِكَ وَدَوَامِ وِرْدِكَ"
     }
    },
    {
     "title": "yâ arhamar râhimîna yâ rabbal ’âlamîn",
     "text": "ô le plus Miséricordieux, ô Seigneur des mondes.",
     "ar": {
      "title": "يَا أَرْحَمَ الرَّاحِمِينَ يَا رَبَّ الْعَالَمِينَ"
     }
    }
   ]
  }
 },
 {
  "id": "cloture-wird",
  "title": "La prière de clôture",
  "description": "À dire quand on a fini le wird.",
  "category": "Textes à réciter",
  "icon": "ph-hands-praying",
  "questions": [],
  "ar": {
   "title": "دعاء الختام للأوراد",
   "description": "يُقرأ بعد الانتهاء من الورد."
  },
  "lesson": {
   "recite": {},
   "cards": [
    {
     "title": "Hâdhihi hadiyyatoun bi fadlillâhi minnâ ilayka yâ rasoûlallâh",
     "text": "Par la grâce d’Allah, ceci est un cadeau de nous à toi, ô Envoyé d’Allah.",
     "ar": {
      "title": "هَذِهِ هَدِيَّةٌ بِفَضْلِ اللَّهِ مِنَّا إِلَيْكَ يَا رَسُولَ اللَّهِ"
     },
     "chapter": "1. Offrir sa récitation",
     "image": "/assets/lecons/homme-tasbih.svg",
     "imageAlt": "Un homme assis récite seul avec son chapelet"
    },
    {
     "title": "Djazallâhou ’annâ nabiyyanâ wa sayyidanâ wa habîbanâ wa chafî’anâ wa mawlânâ Mouhammadan, sallallâhou ta’âlâ ’alayhi wa sallam",
     "text": "Qu’Allah récompense pour nous notre Prophète, notre maître, notre bien-aimé, Mouhammad, paix et salut sur lui,",
     "ar": {
      "title": "جَزَى اللَّهُ عَنَّا نَبِيَّنَا وَسَيِّدَنَا وَحَبِيبَنَا وَشَفِيعَنَا وَمَوْلَانَا مُحَمَّدًا صَلَّى اللَّهُ تَعَالَى عَلَيْهِ وَسَلَّمَ"
     }
    },
    {
     "title": "mâ houwa ahlouh",
     "text": "comme il le mérite.",
     "ar": {
      "title": "مَا هُوَ أَهْلُهُ"
     }
    },
    {
     "title": "Djazallâhou ’annâ chaykhanâ wa habîbanâ wa mourabbiyanâ wa wâlidanâl Hâdji Mâlik Sih",
     "text": "Qu’Allah récompense pour nous notre guide, notre éducateur et notre père, El Hadj Malick Sy.",
     "ar": {
      "title": "جَزَى اللَّهُ عَنَّا شَيْخَنَا وَحَبِيبَنَا وَمُرَبِّيَنَا وَوَالِدَنَا الْحَاجَّ مَالِكْ سِهْ"
     }
    },
    {
     "title": "Radiyallâhou ta’âlâ ’anhou wa radoûhou ’annâ bihi, âmîn",
     "text": "Qu’Allah soit satisfait de lui, et de nous grâce à lui. Amine.",
     "ar": {
      "title": "رَضِيَ اللَّهُ تَعَالَى عَنْهُ وَرَضُوهُ عَنَّا بِهِ آمِينَ"
     }
    },
    {
     "title": "Wa radiyallâhou ’an chaykhit Tidjâni wa man, lanâ ilayhi wasîloun kâchifoul ghoumami",
     "text": "Qu’Allah soit satisfait de mon cheikh At-Tidjânî, et de ceux qui nous relient à lui et chassent les soucis.",
     "ar": {
      "title": "وَرَضِيَ اللَّهُ عَنْ شَيْخِي التِّجَانِ وَمَنْ، لَنَا إِلَيْهِ وَسِيلٌ كَاشِفُ الْغُمَمِ"
     },
     "chapter": "2. Pour nos guides et nos proches"
    },
    {
     "title": "Wa man ta’allaqa bil adhyâli qâtibatan, soubba ’alaynâ ilâhî abhoural ’isami",
     "text": "Et de tous ceux qui s’attachent à eux. Mon Dieu, verse sur nous des mers de protection.",
     "ar": {
      "title": "وَمَنْ تَعَلَّقَ بِالْأَذْيَالِ قَاطِبَةً، صُبَّ عَلَيْنَا إِلَهِي أَبْحُرَ الْعِصَمِ"
     }
    },
    {
     "title": "Wa koulli man talaboû sâliha da’watinâ, wa ghayrihim min dhawil îmâni koullihimi",
     "text": "Et sur tous ceux qui nous ont demandé une prière, et sur tous les autres croyants.",
     "ar": {
      "title": "وَكُلِّ مَنْ طَلَبُوا صَالِحَ دَعْوَتِنَا، وَغَيْرِهِمْ مِنْ ذَوِي الْإِيمَانِ كُلِّهِمِ"
     }
    },
    {
     "title": "Faqbal ilâhiya yâ rahmânou tawbatanâ, bil fadli wal djoûdi war ridwâni wal karami",
     "text": "Mon Dieu, ô Miséricordieux, accepte notre repentir, par Ta bonté et Ta générosité.",
     "ar": {
      "title": "فَاقْبَلْ إِلَهِيَ يَا رَحْمَنُ تَوْبَتَنَا، بِالْفَضْلِ وَالْجُودِ وَالرِّضْوَانِ وَالْكَرَمِ"
     }
    },
    {
     "title": "Kadhâ ousoûlî wa ahbâbî ousoûlihimou, ’ammimhoumou rabbi ta’mîman bi dhil hikami",
     "text": "De même mes parents, mes proches et leurs parents. Seigneur plein de sagesse, n’oublie personne.",
     "ar": {
      "title": "كَذَا أُصُولِي وَأَحْبَابِي أُصُولِهِمُ، عَمِّمْهُمُ رَبِّي تَعْمِيمًا بِذِي الْحِكَمِ"
     }
    },
    {
     "title": "Wa man lanâ mouhsinoun wa man nousî-ou lahou, yâ rabbanâ rabbanâ yâ wâsi’ar rouhoumi",
     "text": "Et celui qui nous a fait du bien, et celui à qui nous avons fait du mal, ô Seigneur à la grande miséricorde.",
     "ar": {
      "title": "وَمَنْ لَنَا مُحْسِنٌ وَمَنْ نُسِيءُ لَهُ، يَا رَبَّنَا رَبَّنَا يَا وَاسِعَ الرُّحُمِ"
     }
    },
    {
     "title": "Wa mâ nou-addî minal adhkâri djoumlatihâ, faqbal lanâ bihimi yâ fâridjal himami",
     "text": "Et tous les zikr que nous faisons : accepte-les, ô Toi qui enlèves les soucis.",
     "ar": {
      "title": "وَمَا نُؤَدِّي مِنَ الْأَذْكَارِ جُمْلَتِهَا، فَاقْبَلْ لَنَا بِهِمِ يَا فَارِجَ الْهِمَمِ"
     }
    },
    {
     "title": "Alâ yâ rasoûlallâhi yâ afdalal warâ, fahâ nahnou fî dîqin chadîdit tarâkoumi",
     "text": "Ô Envoyé d’Allah, ô la meilleure des créatures, nous voici dans une grande difficulté.",
     "ar": {
      "title": "أَلَا يَا رَسُولَ اللَّهِ يَا أَفْضَلَ الْوَرَى، فَهَا نَحْنُ فِي ضِيقٍ شَدِيدِ التَّرَاكُمِ"
     },
     "chapter": "3. Demander de l’aide"
    },
    {
     "title": "Fahâ nahnou fî dîqin wa lam nardjou fâridjan, siwallâhi wal hâdî li souboulil makârimi",
     "text": "Pour en sortir, nous comptons seulement sur Allah, et sur celui qui guide vers le bon comportement.",
     "ar": {
      "title": "فَهَا نَحْنُ فِي ضِيقٍ وَلَمْ نَرْجُ فَارِجًا، سِوَى اللَّهِ وَالْهَادِي لِسُبْلِ الْمَكَارِمِ"
     }
    },
    {
     "title": "Sadaqta ’alâ mâ qoulta fî ’awdi dîninâ, gharîban kamâ fil bad-i yâ khayra râhimi",
     "text": "Tu as dit vrai : notre religion redevient étrangère, comme au début, ô le meilleur des miséricordieux.",
     "ar": {
      "title": "صَدَقْتَ عَلَى مَا قُلْتَ فِي عَوْدِ دِينِنَا، غَرِيبًا كَمَا فِي الْبَدْءِ يَا خَيْرَ رَاحِمِ"
     }
    },
    {
     "title": "Ilâhiya fadj’al ahlanâ ahla ghourbatin, wa ahlat tibâ’i sounnatin fit tarâhoumi",
     "text": "Mon Dieu, mets les nôtres parmi ces rares croyants qui suivent la sunna et s’entraident.",
     "ar": {
      "title": "إِلَهِيَ فَاجْعَلْ أَهْلَنَا أَهْلَ غُرْبَةٍ، وَأَهْلَ اتِّبَاعِ سُنَّةٍ فِي التَّرَاحُمِ"
     }
    },
    {
     "title": "Naghouddou ’alayhâ bin nawâdjidhi mithla mâ, bihi qâla fil îsâ-i nadratou hâchimi",
     "text": "Nous nous y accrochons de toutes nos forces, comme l’a recommandé le Prophète.",
     "ar": {
      "title": "نَغُضُّ عَلَيْهَا بِالنَّوَاجِذِ مِثْلَ مَا، بِهِ قَالَ فِي الْإِيصَاءِ نَضْرَةُ هَاشِمِ"
     }
    },
    {
     "title": "Na’oûdhou billâhi min charril kouffâri wa min, charrin nasârâ wa min charris salâtîni",
     "text": "Nous cherchons la protection d’Allah contre le mal des mécréants, le mal des chrétiens et le mal des rois,",
     "ar": {
      "title": "نَعُوذُ بِاللَّهِ مِنْ شَرِّ الْكُفَّارِ وَمِنْ، شَرِّ النَّصَارَى وَمِنْ شَرِّ السَّلَاطِينِ"
     },
     "chapter": "4. Demander la protection"
    },
    {
     "title": "Wa min wazîrin wa djinnin thoumma dhî hiqadin, fammin wa ’aynin wa ’înin wach chayâtîni",
     "text": "contre le ministre, les djinns, celui qui a de la haine, la mauvaise parole, le mauvais œil et les diables,",
     "ar": {
      "title": "وَمِنْ وَزِيرٍ وَجِنٍّ ثُمَّ ذِي حِقَدٍ، فَمٍّ وَعَيْنٍ وَعِينٍ وَالشَّيَاطِينِ"
     }
    },
    {
     "title": "Wa zâlimin wa mounâfiqin wa dhî hasadin, wa man tafassaqa yâ rahmânou nadjdjînî",
     "text": "contre l’injuste, l’hypocrite, le jaloux et le pervers. Ô Miséricordieux, sauve-moi,",
     "ar": {
      "title": "وَظَالِمٍ وَمُنَافِقٍ وَذِي حَسَدٍ، وَمَنْ تَفَسَّقَ يَا رَحْمَنُ نَجِّينِي"
     }
    },
    {
     "title": "Minan nasârâ wa man qafaw tarîqahoumou, yâ allâhou yâ hayyou yâ man qâla ad’oûnî",
     "text": "des chrétiens et de ceux qui suivent leur voie. Ô Allah, ô Vivant, Toi qui as dit : « Invoquez-Moi ».",
     "ar": {
      "title": "مِنَ النَّصَارَى وَمَنْ قَفَوْا طَرِيقَهُمُ، يَا اللَّهُ يَا حَيُّ يَا مَنْ قَالَ أَدْعُونِي"
     }
    },
    {
     "title": "Innî da’awtouka dhâ khawfin fakhoudh bi yadî, yâ djâ’ilal hâli baynal kâfi wan noûni",
     "text": "Je T’invoque, j’ai peur : prends-moi par la main, ô Toi qui dis « Sois », et la chose est.",
     "ar": {
      "title": "إِنِّي دَعَوْتُكَ ذَا خَوْفٍ فَخُذْ بِيَدِي، يَا جَاعِلَ الْحَالِ بَيْنَ الْكَافِ وَالنُّونِ"
     }
    },
    {
     "title": "Yâ rabbanâ bil madjdi wal bahâ-i, wadh dhâti was sifâti wal asmâ-i",
     "text": "Ô notre Seigneur, par Ta gloire et Ta beauté, par Tes qualités et Tes noms,",
     "ar": {
      "title": "يَا رَبَّنَا بِالْمَجْدِ وَالْبَهَاءِ، وَالذَّاتِ وَالصِّفَاتِ وَالْأَسْمَاءِ"
     },
     "chapter": "5. Pour tous les musulmans"
    },
    {
     "title": "Yâ rabbanâ wal ardi was samâ-i, wa mâ bihâ yâ mâlikal achyâ-i",
     "text": "ô Seigneur de la terre et du ciel, ô Toi à qui tout appartient,",
     "ar": {
      "title": "يَا رَبَّنَا وَالْأَرْضِ وَالسَّمَاءِ، وَمَا بِهَا يَا مَالِكَ الْأَشْيَاءِ"
     }
    },
    {
     "title": "Alhiq djamâ’atî bi hâ-oulâ-i, bi khîratil akhyâril anbiyâ-i",
     "text": "mets ma communauté avec les meilleurs, les prophètes.",
     "ar": {
      "title": "أَلْحِقْ جَمَاعَتِي بِهَؤُلَاءِ، بِخِيرَةِ الْأَخْيَارِ الْأَنْبِيَاءِ"
     }
    },
    {
     "title": "Wa koun hidjâban baynanâ yâ rabbanâ, wa bayna ’âdînal gharoûra rabbanâ",
     "text": "Protège-nous, Seigneur, de l’ennemi trompeur.",
     "ar": {
      "title": "وَكُنْ حِجَابًا بَيْنَنَا يَا رَبَّنَا، وَبَيْنَ عَادِينَا الْغَرُورَ رَبَّنَا"
     }
    },
    {
     "title": "Waqbal lanâ bil fadli war ridwâni, moulbisanâ bi houlalil ghoufrâni",
     "text": "Accepte nos prières par Ta bonté, et couvre-nous de Ton pardon.",
     "ar": {
      "title": "وَاقْبَلْ لَنَا بِالْفَضْلِ وَالرِّضْوَانِ، مُلْبِسَنَا بِحُلَلِ الْغُفْرَانِ"
     }
    },
    {
     "title": "Warham djamî’anâ wa wâlidînâ, yâ rabbanâ rabbi wa mouslimînâ",
     "text": "Aie pitié de nous tous, de nos parents et des musulmans, ô Seigneur.",
     "ar": {
      "title": "وَارْحَمْ جَمِيعَنَا وَوَالِدِينَا، يَا رَبَّنَا رَبِّ وَمُسْلِمِينَا"
     }
    },
    {
     "title": "Yâ rabbanâ bil fâtihil miftâhi, nawwir lanas soudoûra bil misbâhi",
     "text": "Seigneur, par le Prophète qui ouvre les portes, éclaire nos cœurs avec sa lumière.",
     "ar": {
      "title": "يَا رَبَّنَا بِالْفَاتِحِ الْمِفْتَاحِ، نَوِّرْ لَنَا الصُّدُورَ بِالْمِصْبَاحِ"
     },
     "chapter": "6. Prier sur le Prophète"
    },
    {
     "title": "Wa salliyan wa sallimanna ’alan nabî, wa âlihi dhawil houdâ war routabi",
     "text": "Prie sur le Prophète et salue-le, ainsi que sa famille, bien guidée et de haut rang.",
     "ar": {
      "title": "وَصَلِّيَنْ وَسَلِّمَنَّ عَلَى النَّبِي، وَآلِهِ ذَوِي الْهُدَى وَالرُّتَبِ"
     }
    },
    {
     "title": "Wakhtim lanâ yâ rabbanâ bil khâtimi, khâtimatan housnâ ilâhal ’âlami",
     "text": "Seigneur, par le dernier des prophètes, donne-nous une belle fin.",
     "ar": {
      "title": "وَاخْتِمْ لَنَا يَا رَبَّنَا بِالْخَاتِمِ، خَاتِمَةً حُسْنَى إِلَهَ الْعَالَمِ"
     }
    },
    {
     "title": "Wa salliyan wa salliman taslîman, ’alayhi wachmil âlahou ta’mîman",
     "text": "Prie sur lui et salue-le, avec toute sa famille.",
     "ar": {
      "title": "وَصَلِّيَنْ وَسَلِّمَنْ تَسْلِيمًا، عَلَيْهِ وَاشْمِلْ آلَهُ تَعْمِيمًا"
     }
    },
    {
     "title": "Ounsour lanâ yâ rabbanâ bin nâsiri, sirâdjikal mounîri dhil ma-âthiri",
     "text": "Seigneur, aide-nous, par celui qui défend la vérité, Ta lampe qui éclaire.",
     "ar": {
      "title": "انْصُرْ لَنَا يَا رَبَّنَا بِالنَّاصِرِ، سِرَاجِكَ الْمُنِيرِ ذِي الْمَآثِرِ"
     }
    },
    {
     "title": "Wa salliyan wa salliman ’alal wakîl, wa âlihi wa sahbihi dhawil ’ouqoûl",
     "text": "Prie sur celui qui a reçu Ta confiance, sur sa famille et ses compagnons, pleins de sagesse.",
     "ar": {
      "title": "وَصَلِّيَنْ وَسَلِّمَنْ عَلَى الْوَكِيلْ، وَآلِهِ وَصَحْبِهِ ذَوِي الْعُقُولْ"
     }
    },
    {
     "title": "Yâ rabbi bil hâdî ihdinâ ilal houdâ, waqbal lanâ matâbanâ haythou badâ",
     "text": "Seigneur, par celui qui guide, guide-nous sur le bon chemin et accepte notre repentir.",
     "ar": {
      "title": "يَا رَبِّ بِالْهَادِي اهْدِنَا إِلَى الْهُدَى، وَاقْبَلْ لَنَا مَتَابَنَا حَيْثُ بَدَا"
     }
    },
    {
     "title": "Wa salliyan wa salliman ’alal moudjîb, wal âli wal as-hâbi yâ rabbil qarîb",
     "text": "Prie sur celui qui a répondu à Ton appel, sur sa famille et ses compagnons, ô Seigneur tout proche.",
     "ar": {
      "title": "وَصَلِّيَنْ وَسَلِّمَنْ عَلَى الْمُجِيبْ، وَالْآلِ وَالْأَصْحَابِ يَا رَبِّي الْقَرِيبْ"
     }
    },
    {
     "title": "Waffiq lanâ yâ rabbanâs sadâdâ, bi âlihi wa a’tinal mourâdâ",
     "text": "Seigneur, aide-nous à bien faire, et donne-nous ce que nous espérons.",
     "ar": {
      "title": "وَفِّقْ لَنَا يَا رَبَّنَا السَّدَادَا، بِآلِهِ وَأَعْطِنَا الْمُرَادَا"
     }
    },
    {
     "title": "Wa salliyan wa salliman ’alal karîm, wal âli wal as-hâbi andjoumin noudjoûm",
     "text": "Prie sur le généreux, sur sa famille et ses compagnons, qui brillent comme des étoiles.",
     "ar": {
      "title": "وَصَلِّيَنْ وَسَلِّمَنْ عَلَى الْكَرِيمْ، وَالْآلِ وَالْأَصْحَابِ أَنْجُمِ النُّجُومْ"
     }
    },
    {
     "title": "Bi djâhihi wa qadrihil ’azîmi, qinâ ilâhî chararal djahîmi",
     "text": "Par son haut rang, mon Dieu, protège-nous du feu de l’enfer.",
     "ar": {
      "title": "بِجَاهِهِ وَقَدْرِهِ الْعَظِيمِ، قِنَا إِلَهِي شَرَرَ الْجَحِيمِ"
     }
    },
    {
     "title": "Wa salliyan wa salliman ’alach chafî’, wal âli wal as-hâbi rabbanar rafî’",
     "text": "Prie sur celui qui intercède pour nous, sur sa famille et ses compagnons, ô Seigneur très haut.",
     "ar": {
      "title": "وَصَلِّيَنْ وَسَلِّمَنْ عَلَى الشَّفِيعْ، وَالْآلِ وَالْأَصْحَابِ رَبَّنَا الرَّفِيعْ"
     }
    },
    {
     "title": "Fa nadjdjinâ yâ khâliqach chaytâni, min kaydihi wa salabil îmâni",
     "text": "Sauve-nous des ruses de Satan, ô Toi qui l’as créé. Ne laisse pas notre foi partir.",
     "ar": {
      "title": "فَنَجِّنَا يَا خَالِقَ الشَّيْطَانِ، مِنْ كَيْدِهِ وَسَلَبِ الْإِيمَانِ"
     },
     "chapter": "7. Garder la foi"
    },
    {
     "title": "Wa djawratis soultâni wal djîrâni, yâ rabbanâ wa lafhatin nîrâni",
     "text": "Sauve-nous de l’injustice du pouvoir et des voisins, et de la brûlure du feu.",
     "ar": {
      "title": "وَجَوْرَةِ السُّلْطَانِ وَالْجِيرَانِ، يَا رَبَّنَا وَلَفْحَةِ النِّيرَانِ"
     }
    },
    {
     "title": "Wa koulli mou’dilin ’anit tâ’âti, yâ rabbanâ faqdi lanal hâdjâti",
     "text": "et de tout ce qui nous empêche de T’obéir. Seigneur, réponds à nos besoins.",
     "ar": {
      "title": "وَكُلِّ مُعْضِلٍ عَنِ الطَّاعَاتِ، يَا رَبَّنَا فَاقْضِ لَنَا الْحَاجَاتِ"
     }
    },
    {
     "title": "Wa charri koulli hâsidin wa hâsidah, wa kaydi koulli kâ-idin wa kâ-idah",
     "text": "Sauve-nous du mal des jaloux et des jalouses, et des ruses de ceux qui complotent,",
     "ar": {
      "title": "وَشَرِّ كُلِّ حَاسِدٍ وَحَاسِدَهْ، وَكَيْدِ كُلِّ كَائِدٍ وَكَائِدَهْ"
     }
    },
    {
     "title": "Wa moufsidin bid dîni wal qirâ-ah, yâ rabbanâ wa moûdjibich chaqâwah",
     "text": "de ceux qui abîment la religion, et de tout ce qui rend malheureux.",
     "ar": {
      "title": "وَمُفْسِدٍ بِالدِّينِ وَالْقِرَاءَهْ، يَا رَبَّنَا وَمُوجِبِ الشَّقَاوَهْ"
     }
    },
    {
     "title": "Wathiqtou billâhi wa bil kitâbi, wa bin nabiyyil moustafal awwâbi",
     "text": "J’ai confiance en Allah, au Coran et au Prophète choisi.",
     "ar": {
      "title": "وَثِقْتُ بِاللَّهِ وَبِالْكِتَابِ، وَبِالنَّبِيِّ الْمُصْطَفَى الْأَوَّابِ"
     }
    },
    {
     "title": "Ad’oû bi bismillâhi wal mathânî, wa âyatil koursiyyi dhil ma’ânî",
     "text": "Je demande par « Bismillâh », par la Fâtiha, par le verset du Trône,",
     "ar": {
      "title": "أَدْعُو بِبِسْمِ اللَّهِ وَالْمَثَانِي، وَآيَةِ الْكُرْسِيِّ ذِي الْمَعَانِي"
     },
     "chapter": "8. Demander d’être exaucé"
    },
    {
     "title": "Wa soûratil ikhlâsi dhit tamdjîdi, wa fâza man mâta ma’at tawhîdi",
     "text": "et par la sourate Al-Ikhlâs. Celui qui meurt en croyant en un seul Dieu a réussi.",
     "ar": {
      "title": "وَسُورَةِ الْإِخْلَاصِ ذِي التَّمْجِيدِ، وَفَازَ مَنْ مَاتَ مَعَ التَّوْحِيدِ"
     }
    },
    {
     "title": "Wa man da’â bi dhî ’alal yaqîni, youdjab bimâ râma minal matîni",
     "text": "Celui qui demande ainsi, avec certitude, reçoit ce qu’il souhaite.",
     "ar": {
      "title": "وَمَنْ دَعَا بِذِي عَلَى الْيَقِينِ، يُجَبْ بِمَا رَامَ مِنَ الْمَتِينِ"
     }
    },
    {
     "title": "Moudjîbou yâ moudjîbou yâ moudjîbou, faqbal dou’â-a wadjilin qarîbou",
     "text": "Ô Toi qui réponds, ô Toi qui es proche, accepte la prière de celui qui a peur.",
     "ar": {
      "title": "مُجِيبُ يَا مُجِيبُ يَا مُجِيبُ، فَاقْبَلْ دُعَاءَ وَجِلٍ قَرِيبُ"
     }
    },
    {
     "title": "Nas-aloukat taslîma bil qadâ-i, was sabra war ridâ ladal balâ-i",
     "text": "Aide-nous à accepter le destin, et à être patients dans l’épreuve.",
     "ar": {
      "title": "نَسْأَلُكَ التَّسْلِيمَ بِالْقَضَاءِ، وَالصَّبْرَ وَالرِّضَا لَدَى الْبَلَاءِ"
     }
    },
    {
     "title": "Bil moustafach châfi’i koullil khalqi, thabbit ilâhî mantiqî bil haqqi",
     "text": "Par l’Élu qui intercède pour toutes les créatures, mon Dieu, fais que je dise la vérité.",
     "ar": {
      "title": "بِالْمُصْطَفَى الشَّافِعِ كُلِّ الْخَلْقِ، ثَبِّتْ إِلَهِي مَنْطِقِي بِالْحَقِّ"
     }
    },
    {
     "title": "Azkâ salâtillâhi wat taslîmi, ’alal ladhî bouchchira bit tasnîmi",
     "text": "La plus pure prière d’Allah et Son salut sur celui à qui on a annoncé le Paradis,",
     "ar": {
      "title": "أَزْكَى صَلَاةِ اللَّهِ وَالتَّسْلِيمِ، عَلَى الَّذِي بُشِّرَ بِالتَّسْنِيمِ"
     }
    },
    {
     "title": "Wa âlihi wa sahbihil gharrâ-i, wat tâbi’îna thoummal awliyâ-i",
     "text": "sur sa famille, ses compagnons, ceux qui les ont suivis et les saints.",
     "ar": {
      "title": "وَآلِهِ وَصَحْبِهِ الْغَرَّاءِ، وَالتَّابِعِينَ ثُمَّ الْأَوْلِيَاءِ"
     }
    },
    {
     "title": "Yâ rabbanâ yâ mâlikal kawnayni, qinâ ilâhîch charra fid dârayni",
     "text": "Ô Maître des deux mondes, protège-nous du mal, ici et dans l’au-delà.",
     "ar": {
      "title": "يَا رَبَّنَا يَا مَالِكَ الْكَوْنَيْنِ، قِنَا إِلَهِي الشَّرَّ فِي الدَّارَيْنِ"
     }
    },
    {
     "title": "Amâtanallâhou ’alâ dînin nabî, wa houbbi chaykhinal imâmit tayyibi",
     "text": "Qu’Allah nous fasse mourir dans la religion du Prophète et dans l’amour de notre cheikh.",
     "ar": {
      "title": "أَمَاتَنَا اللَّهُ عَلَى دِينِ النَّبِي، وَحُبِّ شَيْخِنَا الْإِمَامِ الطَّيِّبِ"
     }
    },
    {
     "title": "Âmîna âmînastadjib dou’â-anâ, wa lâ toukhayyib sayyidî radjâ-anâ",
     "text": "Amine, amine. Réponds à nos prières et ne déçois pas notre espoir.",
     "ar": {
      "title": "آمِينَ آمِينَ اسْتَجِبْ دُعَاءَنَا، وَلَا تُخَيِّبْ سَيِّدِي رَجَاءَنَا"
     }
    },
    {
     "title": "Ardjoul amâna yawma lâ amânâ, illâ liman ammanahou mawlânâ",
     "text": "J’espère la sécurité, le jour où seul notre Maître donnera la sécurité.",
     "ar": {
      "title": "أَرْجُو الْأَمَانَ يَوْمَ لَا أَمَانَا، إِلَّا لِمَنْ أَمَّنَهُ مَوْلَانَا"
     }
    },
    {
     "ar": {
      "title": "اللَّهُمَّ صَلِّ عَلَى سَيِّدِنَا مُحَمَّدٍ"
     },
     "chapter": "9. Salatoul Fatihi",
     "text": "Ô Allah, prie sur notre maître Mouhammad,",
     "title": "Allâhoumma salli ’alâ sayyidinâ Mouhammadine"
    },
    {
     "ar": {
      "title": "الْفَاتِحِ لِمَا أُغْلِقَ"
     },
     "text": "celui qui a ouvert ce qui était fermé,",
     "title": "al-fâtihi limâ oughliqa"
    },
    {
     "ar": {
      "title": "وَالْخَاتِمِ لِمَا سَبَقَ"
     },
     "text": "celui qui a clos ce qui a précédé,",
     "title": "wal-khâtimi limâ sabaqa"
    },
    {
     "ar": {
      "title": "نَاصِرِ الْحَقِّ بِالْحَقِّ"
     },
     "text": "celui qui fait triompher la vérité par la vérité,",
     "title": "nâsiril haqqi bil haqqi"
    },
    {
     "ar": {
      "title": "وَالْهَادِي إِلَى صِرَاطِكَ الْمُسْتَقِيمِ"
     },
     "text": "le guide vers Ton chemin droit,",
     "title": "wal-hâdî ilâ sirâtikal moustaqîmi"
    },
    {
     "ar": {
      "title": "وَعَلَى آلِهِ"
     },
     "text": "et sur sa famille,",
     "title": "wa ’alâ âlihi"
    },
    {
     "ar": {
      "title": "حَقَّ قَدْرِهِ وَمِقْدَارِهِ الْعَظِيمِ"
     },
     "text": "selon sa valeur et son rang immense.",
     "title": "haqqa qadrihi wa miqdârihil ’azîm"
    },
    {
     "title": "Soubhâna rabbika rabbil ’izzati ’ammâ yasifoûn",
     "text": "Gloire à ton Seigneur, le Seigneur de la puissance, au-dessus de ce qu’ils disent.",
     "ar": {
      "title": "سُبْحَانَ رَبِّكَ رَبِّ الْعِزَّةِ عَمَّا يَصِفُونَ"
     },
     "chapter": "10. Pour finir"
    },
    {
     "title": "wa salâmoun ’alal moursalîn",
     "text": "Paix sur les messagers.",
     "ar": {
      "title": "وَسَلَامٌ عَلَى الْمُرْسَلِينَ"
     }
    },
    {
     "title": "wal hamdou lillâhi rabbil ’âlamîn",
     "text": "Et louange à Allah, Seigneur des mondes.",
     "ar": {
      "title": "وَالْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ"
     }
    }
   ]
  }
 }
]$textes$::jsonb) t
where s.adresse = 'moutahabina'
on conflict do nothing
returning theme_id;
