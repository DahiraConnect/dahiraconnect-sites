-- Huit brouillons de Moutahabina : quatre textes à réciter et quatre cours.
-- À faire relire par l'imam avant de publier depuis le bureau. Le site ne change pas.
-- Un brouillon du même nom déjà présent n'est pas écrasé.

insert into public.site_apprendre_brouillons (dahira_id, theme_id, data)
select s.dahira_id, t->>'id', t
from public.sites s,
  jsonb_array_elements($textes$[
  {
    "id": "reciter-lazim",
    "title": "Réciter le Lazim",
    "description": "Les paroles du Lazim, dans l’ordre, avec le nombre de fois.",
    "icon": "ph-clock",
    "category": "Textes à réciter",
    "ar": {
      "title": "ذكر اللازم",
      "description": "استمع واقرأ جملة بعد جملة."
    },
    "questions": [],
    "lesson": {
      "cards": [
        {
          "title": "Astaghfiroullâh",
          "text": "Je demande pardon à Allah.",
          "ar": {
            "title": "أَسْتَغْفِرُ اللهَ"
          },
          "chapter": "1. Astaghfiroullâh · 100 fois"
        },
        {
          "title": "Allâhoumma salli ’alâ sayyidinâ Mouhammadini",
          "text": "Ô Allah, prie sur notre maître Mouhammad,",
          "ar": {
            "title": "اللَّهُمَّ صَلِّ عَلَى سَيِّدِنَا مُحَمَّدٍ"
          },
          "chapter": "2. Salatoul Fatihi · 100 fois"
        },
        {
          "title": "l-fâtihi limâ oughliqa",
          "text": "celui qui a ouvert ce qui était fermé,",
          "ar": {
            "title": "الْفَاتِحِ لِمَا أُغْلِقَ"
          }
        },
        {
          "title": "wal-khâtimi limâ sabaqa",
          "text": "celui qui a clos ce qui a précédé,",
          "ar": {
            "title": "وَالْخَاتِمِ لِمَا سَبَقَ"
          }
        },
        {
          "title": "nâsiri l-haqqi bil-haqqi",
          "text": "celui qui fait triompher la vérité par la vérité,",
          "ar": {
            "title": "نَاصِرِ الْحَقِّ بِالْحَقِّ"
          }
        },
        {
          "title": "wal-hâdî ilâ sirâtika l-moustaqîmi",
          "text": "le guide vers Ton chemin droit,",
          "ar": {
            "title": "وَالْهَادِي إِلَى صِرَاطِكَ الْمُسْتَقِيمِ"
          }
        },
        {
          "title": "wa ’alâ âlihi",
          "text": "et sur sa famille,",
          "ar": {
            "title": "وَعَلَى آلِهِ"
          }
        },
        {
          "title": "haqqa qadrihi wa miqdârihi l-’azîm",
          "text": "selon sa valeur et son rang immense.",
          "ar": {
            "title": "حَقَّ قَدْرِهِ وَمِقْدَارِهِ الْعَظِيمِ"
          }
        },
        {
          "title": "Lâ ilâha illallâh",
          "text": "Il n’y a pas d’autre dieu qu’Allah.",
          "ar": {
            "title": "لَا إِلَهَ إِلَّا اللهُ"
          },
          "chapter": "3. Lâ ilâha illallâh · 100 fois"
        },
        {
          "title": "Mouhammadoun rasoûloullâhi, ’alayhi salâmoullâh",
          "text": "Mouhammad est le messager d’Allah, que la paix d’Allah soit sur lui.",
          "ar": {
            "title": "مُحَمَّدٌ رَسُولُ اللهِ عَلَيْهِ سَلَامُ اللهِ"
          },
          "chapter": "Pour finir · 1 fois"
        }
      ],
      "recite": {}
    }
  },
  {
    "id": "reciter-wazifa",
    "title": "Réciter la Wazifa",
    "description": "Les paroles de la Wazifa, dans l’ordre, avec le nombre de fois.",
    "icon": "ph-users",
    "category": "Textes à réciter",
    "ar": {
      "title": "ذكر الوظيفة",
      "description": "استمع واقرأ جملة بعد جملة."
    },
    "questions": [],
    "lesson": {
      "cards": [
        {
          "title": "Astaghfiroullâha l-’azîm",
          "text": "Je demande pardon à Allah, l’Immense,",
          "ar": {
            "title": "أَسْتَغْفِرُ اللهَ الْعَظِيمَ"
          },
          "chapter": "1. Astaghfiroullâh · 30 fois"
        },
        {
          "title": "alladhî lâ ilâha illâ houwa l-hayya l-qayyoûm",
          "text": "il n’y a pas d’autre dieu que Lui, le Vivant, Celui qui fait tout tenir.",
          "ar": {
            "title": "الَّذِي لَا إِلَهَ إِلَّا هُوَ الْحَيَّ الْقَيُّومَ"
          }
        },
        {
          "title": "Allâhoumma salli ’alâ sayyidinâ Mouhammadini",
          "text": "Ô Allah, prie sur notre maître Mouhammad,",
          "ar": {
            "title": "اللَّهُمَّ صَلِّ عَلَى سَيِّدِنَا مُحَمَّدٍ"
          },
          "chapter": "2. Salatoul Fatihi · 50 fois"
        },
        {
          "title": "l-fâtihi limâ oughliqa",
          "text": "celui qui a ouvert ce qui était fermé,",
          "ar": {
            "title": "الْفَاتِحِ لِمَا أُغْلِقَ"
          }
        },
        {
          "title": "wal-khâtimi limâ sabaqa",
          "text": "celui qui a clos ce qui a précédé,",
          "ar": {
            "title": "وَالْخَاتِمِ لِمَا سَبَقَ"
          }
        },
        {
          "title": "nâsiri l-haqqi bil-haqqi",
          "text": "celui qui fait triompher la vérité par la vérité,",
          "ar": {
            "title": "نَاصِرِ الْحَقِّ بِالْحَقِّ"
          }
        },
        {
          "title": "wal-hâdî ilâ sirâtika l-moustaqîmi",
          "text": "le guide vers Ton chemin droit,",
          "ar": {
            "title": "وَالْهَادِي إِلَى صِرَاطِكَ الْمُسْتَقِيمِ"
          }
        },
        {
          "title": "wa ’alâ âlihi",
          "text": "et sur sa famille,",
          "ar": {
            "title": "وَعَلَى آلِهِ"
          }
        },
        {
          "title": "haqqa qadrihi wa miqdârihi l-’azîm",
          "text": "selon sa valeur et son rang immense.",
          "ar": {
            "title": "حَقَّ قَدْرِهِ وَمِقْدَارِهِ الْعَظِيمِ"
          }
        },
        {
          "title": "Lâ ilâha illallâh",
          "text": "Il n’y a pas d’autre dieu qu’Allah.",
          "ar": {
            "title": "لَا إِلَهَ إِلَّا اللهُ"
          },
          "chapter": "3. Lâ ilâha illallâh · 100 fois"
        },
        {
          "title": "Allâhoumma salli wa sallim ’alâ ’ayni r-rahmati r-rabbâniyyati",
          "text": "Ô Allah, prie et salue la source de la miséricorde divine,",
          "ar": {
            "title": "اللَّهُمَّ صَلِّ وَسَلِّمْ عَلَى عَيْنِ الرَّحْمَةِ الرَّبَّانِيَّةِ"
          },
          "chapter": "4. Djawharatoul Kamal · 12 fois"
        },
        {
          "title": "wal-yâqoûtati l-moutahaqqiqati",
          "text": "le rubis accompli,",
          "ar": {
            "title": "وَالْيَاقُوتَةِ الْمُتَحَقِّقَةِ"
          }
        },
        {
          "title": "l-hâ-itati bi markazi l-fouhoûmi wal-ma’ânî",
          "text": "qui entoure le centre des compréhensions et des sens,",
          "ar": {
            "title": "الْحَائِطَةِ بِمَرْكَزِ الْفُهُومِ وَالْمَعَانِي"
          }
        },
        {
          "title": "wa noûri l-akwâni l-moutakawwinati l-âdamiyyi",
          "text": "la lumière des mondes créés, l’être humain",
          "ar": {
            "title": "وَنُورِ الْأَكْوَانِ الْمُتَكَوِّنَةِ الْآدَمِيِّ"
          }
        },
        {
          "title": "sâhibi l-haqqi r-rabbânî",
          "text": "qui possède la vérité venue du Seigneur,",
          "ar": {
            "title": "صَاحِبِ الْحَقِّ الرَّبَّانِي"
          }
        },
        {
          "title": "l-barqi l-asta’i bi mouzoûni l-arbâhi",
          "text": "l’éclair le plus brillant dans les nuages de bienfaits",
          "ar": {
            "title": "الْبَرْقِ الْأَسْطَعِ بِمُزُونِ الْأَرْبَاحِ"
          }
        },
        {
          "title": "l-mâli-ati li koulli mouta’arridin mina l-bouhoûri wal-awânî",
          "text": "qui remplissent toutes les mers et tous les récipients,",
          "ar": {
            "title": "الْمَالِئَةِ لِكُلِّ مُتَعَرِّضٍ مِنَ الْبُحُورِ وَالْأَوَانِي"
          }
        },
        {
          "title": "wa noûrika l-lâmi’i lladhî mala-ta bihi kawnaka",
          "text": "Ta lumière éclatante, dont Tu as rempli Ta création",
          "ar": {
            "title": "وَنُورِكَ اللَّامِعِ الَّذِي مَلَأْتَ بِهِ كَوْنَكَ"
          }
        },
        {
          "title": "l-hâ-ita bi amkinati l-makânî",
          "text": "qui entoure tous les lieux.",
          "ar": {
            "title": "الْحَائِطَ بِأَمْكِنَةِ الْمَكَانِي"
          }
        },
        {
          "title": "Allâhoumma salli wa sallim ’alâ ’ayni l-haqqi",
          "text": "Ô Allah, prie et salue la source de la vérité,",
          "ar": {
            "title": "اللَّهُمَّ صَلِّ وَسَلِّمْ عَلَى عَيْنِ الْحَقِّ"
          }
        },
        {
          "title": "llatî tatajallâ minhâ ’ouroûchou l-haqâ-iqi",
          "text": "d’où apparaissent les trônes des réalités,",
          "ar": {
            "title": "الَّتِي تَتَجَلَّى مِنْهَا عُرُوشُ الْحَقَائِقِ"
          }
        },
        {
          "title": "’ayni l-ma’ârifi l-aqwami",
          "text": "la source la plus droite des connaissances,",
          "ar": {
            "title": "عَيْنِ الْمَعَارِفِ الْأَقْوَمِ"
          }
        },
        {
          "title": "sirâtika t-tâmmi l-asqami",
          "text": "Ton chemin complet et le plus droit.",
          "ar": {
            "title": "صِرَاطِكَ التَّامِّ الْأَسْقَمِ"
          }
        },
        {
          "title": "Allâhoumma salli wa sallim ’alâ tal’ati l-haqqi bil-haqqi",
          "text": "Ô Allah, prie et salue l’apparition de la vérité par la vérité,",
          "ar": {
            "title": "اللَّهُمَّ صَلِّ وَسَلِّمْ عَلَى طَلْعَةِ الْحَقِّ بِالْحَقِّ"
          }
        },
        {
          "title": "l-kanzi l-a’zami",
          "text": "le plus grand trésor,",
          "ar": {
            "title": "الْكَنْزِ الْأَعْظَمِ"
          }
        },
        {
          "title": "ifâdatika minka ilayka",
          "text": "Ton don, venu de Toi et allant vers Toi,",
          "ar": {
            "title": "إِفَاضَتِكَ مِنْكَ إِلَيْكَ"
          }
        },
        {
          "title": "ihâtati n-noûri l-moutalsami",
          "text": "l’enveloppe de la lumière au sens caché.",
          "ar": {
            "title": "إِحَاطَةِ النُّورِ الْمُطَلْسَمِ"
          }
        },
        {
          "title": "sallâ llâhou ’alayhi wa ’alâ âlihi",
          "text": "Qu’Allah prie sur lui et sur sa famille,",
          "ar": {
            "title": "صَلَّى اللهُ عَلَيْهِ وَعَلَى آلِهِ"
          }
        },
        {
          "title": "salâtan tou’arrifounâ bihâ iyyâhou",
          "text": "une prière par laquelle Tu nous le fais connaître.",
          "ar": {
            "title": "صَلَاةً تُعَرِّفُنَا بِهَا إِيَّاهُ"
          }
        }
      ],
      "recite": {}
    }
  },
  {
    "id": "al-fatiha",
    "title": "Al-Fâtiha",
    "description": "La sourate qu’on récite dans chaque prière.",
    "icon": "ph-book-open-text",
    "category": "Textes à réciter",
    "ar": {
      "title": "سورة الفاتحة",
      "description": "استمع واقرأ جملة بعد جملة."
    },
    "questions": [],
    "lesson": {
      "cards": [
        {
          "title": "Al-hamdou lillâhi rabbi l-’âlamîn",
          "text": "Louange à Allah, Seigneur des mondes,",
          "ar": {
            "title": "الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ"
          }
        },
        {
          "title": "Ar-rahmâni r-rahîm",
          "text": "le Tout Miséricordieux, le Très Miséricordieux,",
          "ar": {
            "title": "الرَّحْمَنِ الرَّحِيمِ"
          }
        },
        {
          "title": "Maliki yawmi d-dîn",
          "text": "Roi du Jour du Jugement.",
          "ar": {
            "title": "مَلِكِ يَوْمِ الدِّينِ"
          }
        },
        {
          "title": "Iyyâka na’boudou wa iyyâka nasta’în",
          "text": "C’est Toi que nous adorons, et c’est à Toi que nous demandons de l’aide.",
          "ar": {
            "title": "إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ"
          }
        },
        {
          "title": "Ihdina s-sirâta l-moustaqîm",
          "text": "Guide-nous sur le chemin droit,",
          "ar": {
            "title": "اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ"
          }
        },
        {
          "title": "Sirâta lladhîna an’amta ’alayhim",
          "text": "le chemin de ceux que Tu as comblés de bienfaits,",
          "ar": {
            "title": "صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ"
          }
        },
        {
          "title": "Ghayri l-maghdoûbi ’alayhim wa la d-dâllîn",
          "text": "pas de ceux qui ont mérité Ta colère, ni des égarés.",
          "ar": {
            "title": "غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ"
          }
        }
      ],
      "recite": {}
    },
    "source": "Coran, sourate 1 (lecture Warch)"
  },
  {
    "id": "paroles-priere",
    "title": "Les paroles de la prière",
    "description": "Ce qu’on dit dans la prière, du début au salam.",
    "icon": "ph-hands-praying",
    "category": "Textes à réciter",
    "ar": {
      "title": "أذكار الصلاة",
      "description": "استمع واقرأ جملة بعد جملة."
    },
    "questions": [],
    "lesson": {
      "cards": [
        {
          "title": "Allâhou akbar",
          "text": "Allah est le plus grand.",
          "ar": {
            "title": "اللهُ أَكْبَرُ"
          },
          "chapter": "Pour commencer"
        },
        {
          "title": "Soubhâna rabbiya l-’azîm",
          "text": "Gloire à mon Seigneur, l’Immense.",
          "ar": {
            "title": "سُبْحَانَ رَبِّيَ الْعَظِيمِ"
          },
          "chapter": "Incliné (roukou’) · 3 fois"
        },
        {
          "title": "Sami’a llâhou liman hamidah",
          "text": "Allah entend celui qui Le loue.",
          "ar": {
            "title": "سَمِعَ اللهُ لِمَنْ حَمِدَهُ"
          },
          "chapter": "En se redressant"
        },
        {
          "title": "Rabbanâ wa laka l-hamd",
          "text": "Seigneur, à Toi la louange.",
          "ar": {
            "title": "رَبَّنَا وَلَكَ الْحَمْدُ"
          }
        },
        {
          "title": "Soubhâna rabbiya l-a’lâ",
          "text": "Gloire à mon Seigneur, le Très-Haut.",
          "ar": {
            "title": "سُبْحَانَ رَبِّيَ الْأَعْلَى"
          },
          "chapter": "Prosterné (soujoud) · 3 fois"
        },
        {
          "title": "At-tahiyyâtou lillâh, az-zâkiyâtou lillâh",
          "text": "Les salutations sont à Allah, les actes purs sont à Allah,",
          "ar": {
            "title": "التَّحِيَّاتُ لِلَّهِ الزَّاكِيَاتُ لِلَّهِ"
          },
          "chapter": "Assis : le tachahoud"
        },
        {
          "title": "at-tayyibâtou s-salawâtou lillâh",
          "text": "les bonnes paroles et les prières sont à Allah.",
          "ar": {
            "title": "الطَّيِّبَاتُ الصَّلَوَاتُ لِلَّهِ"
          }
        },
        {
          "title": "As-salâmou ’alayka ayyouha n-nabiyyou wa rahmatou llâhi wa barakâtouh",
          "text": "Paix sur toi, ô Prophète, avec la miséricorde d’Allah et Ses bénédictions.",
          "ar": {
            "title": "السَّلَامُ عَلَيْكَ أَيُّهَا النَّبِيُّ وَرَحْمَةُ اللهِ وَبَرَكَاتُهُ"
          }
        },
        {
          "title": "As-salâmou ’alaynâ wa ’alâ ’ibâdi llâhi s-sâlihîn",
          "text": "Paix sur nous et sur les bons serviteurs d’Allah.",
          "ar": {
            "title": "السَّلَامُ عَلَيْنَا وَعَلَى عِبَادِ اللهِ الصَّالِحِينَ"
          }
        },
        {
          "title": "Ach-hadou an lâ ilâha illallâh, wahdahou lâ charîka lah",
          "text": "J’atteste qu’il n’y a pas d’autre dieu qu’Allah, Seul, sans associé,",
          "ar": {
            "title": "أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللهُ وَحْدَهُ لَا شَرِيكَ لَهُ"
          }
        },
        {
          "title": "wa ach-hadou anna Mouhammadan ’abdouhou wa rasoûlouh",
          "text": "et j’atteste que Mouhammad est Son serviteur et Son messager.",
          "ar": {
            "title": "وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ"
          }
        },
        {
          "title": "As-salâmou ’alaykoum",
          "text": "Que la paix soit sur vous.",
          "ar": {
            "title": "السَّلَامُ عَلَيْكُمْ"
          },
          "chapter": "Pour finir"
        }
      ],
      "recite": {}
    },
    "source": "Risala d’Ibn Abi Zayd al-Qayrawani (rite malikite)"
  },
  {
    "id": "rattraper-priere",
    "title": "Rattraper une prière",
    "description": "On a manqué une prière : comment la refaire ?",
    "icon": "ph-clock",
    "source": "Mukhtasar d’Al-Akhdari (rite malikite)",
    "category": "Ablutions et prière",
    "questions": [
      {
        "question": "On a oublié une prière. Quand la refaire ?",
        "choices": [
          "Dès qu’on y pense",
          "Le vendredi",
          "Le lendemain à la même heure"
        ],
        "answer": 0,
        "explanation": "On la refait dès qu’on y pense."
      },
      {
        "question": "On a manqué Tisbar et Takussan. Par laquelle commencer ?",
        "choices": [
          "Tisbar",
          "Takussan",
          "Au choix"
        ],
        "answer": 0,
        "explanation": "On les refait dans l’ordre."
      },
      {
        "question": "On rattrape Tisbar la nuit. Combien de rakas ?",
        "choices": [
          "4",
          "2",
          "3"
        ],
        "answer": 0,
        "explanation": "On refait la prière comme elle était : quatre rakas."
      },
      {
        "question": "On a beaucoup de prières en retard. Que faire ?",
        "choices": [
          "En refaire chaque jour",
          "Les laisser",
          "Faire une seule prière pour toutes"
        ],
        "answer": 0,
        "explanation": "On en refait régulièrement, jusqu’à finir."
      }
    ],
    "lesson": {
      "cards": [
        {
          "title": "Une prière manquée se rattrape",
          "text": "On a dormi, on a oublié, ou on a laissé passer l’heure : il faut refaire la prière."
        },
        {
          "title": "Tout de suite",
          "text": "On la refait dès qu’on y pense, à n’importe quelle heure du jour ou de la nuit. On n’attend pas le lendemain."
        },
        {
          "title": "Comme elle était",
          "text": "On refait le même nombre de rakas. À voix haute si c’était une prière à voix haute, à voix basse sinon."
        },
        {
          "title": "Dans l’ordre",
          "text": "On a manqué Tisbar et Takussan : on refait d’abord Tisbar, puis Takussan."
        },
        {
          "title": "Quatre prières ou moins",
          "text": "On les refait avant la prière du moment, même si l’heure de celle-ci passe."
        },
        {
          "title": "Beaucoup de prières",
          "text": "On en refait chaque jour, régulièrement, jusqu’à finir. Si on ne sait plus combien, on en refait assez pour être sûr."
        }
      ]
    }
  },
  {
    "id": "apres-imam",
    "title": "Arriver après l'imam",
    "description": "La prière a déjà commencé : que faire ?",
    "icon": "ph-users",
    "source": "Mukhtasar d’Al-Akhdari (rite malikite)",
    "category": "Ablutions et prière",
    "questions": [
      {
        "question": "L’imam est incliné. On s’incline avant qu’il se redresse. Le raka compte ?",
        "choices": [
          "Oui",
          "Non",
          "Seulement le vendredi"
        ],
        "answer": 0,
        "explanation": "Si on s’incline avant que l’imam se redresse, le raka compte."
      },
      {
        "question": "L’imam est en soujoud quand on arrive. Que faire ?",
        "choices": [
          "Entrer en prière et le suivre",
          "Attendre la fin",
          "Prier seul à côté"
        ],
        "answer": 0,
        "explanation": "On entre tout de suite, mais ce raka sera à refaire."
      },
      {
        "question": "Il nous manque des rakas et l’imam dit le salam. Que faire ?",
        "choices": [
          "Se lever et finir",
          "Dire le salam avec lui",
          "Tout recommencer"
        ],
        "answer": 0,
        "explanation": "On se lève et on fait ce qui manque."
      },
      {
        "question": "Peut-on faire un geste avant l’imam ?",
        "choices": [
          "Non",
          "Oui",
          "Oui, si on est pressé"
        ],
        "answer": 0,
        "explanation": "On suit l’imam, on ne le dépasse pas."
      }
    ],
    "lesson": {
      "cards": [
        {
          "title": "On entre tout de suite",
          "text": "On dit « Allahou Akbar » debout, puis on suit l’imam là où il en est. On ne court pas."
        },
        {
          "title": "Quand le raka compte",
          "text": "Si on s’incline avec l’imam avant qu’il se redresse, ce raka compte."
        },
        {
          "title": "Quand il ne compte pas",
          "text": "Si l’imam s’est déjà redressé, on le suit quand même, mais ce raka sera à refaire."
        },
        {
          "title": "L’imam dit le salam",
          "text": "On ne dit pas le salam avec lui. On se lève pour faire les rakas qui manquent."
        },
        {
          "title": "Les rakas manqués",
          "text": "On les récite comme l’imam les a récités : si on a manqué le début, on dit la Fâtiha et une sourate."
        },
        {
          "title": "Un exemple",
          "text": "À Tisbar, on arrive au troisième raka. Après le salam de l’imam, on se lève et on fait deux rakas, avec la Fâtiha et une sourate."
        },
        {
          "title": "Ne pas dépasser l’imam",
          "text": "On fait chaque geste après lui, jamais avant."
        }
      ]
    }
  },
  {
    "id": "regles-priere",
    "title": "Règles, accouchement et prière",
    "description": "Ce que la femme doit savoir pour prier et jeûner.",
    "icon": "ph-drop-half",
    "source": "Mukhtasar d’Al-Akhdari (rite malikite)",
    "category": "Ablutions et prière",
    "questions": [
      {
        "question": "Pendant ses règles, la femme prie-t-elle ?",
        "choices": [
          "Non",
          "Oui",
          "Seulement Fadjr"
        ],
        "answer": 0,
        "explanation": "Elle ne prie pas et ne jeûne pas pendant ses règles."
      },
      {
        "question": "Que rattrape-t-elle après ?",
        "choices": [
          "Le jeûne",
          "La prière",
          "Les deux"
        ],
        "answer": 0,
        "explanation": "Elle rattrape le jeûne, pas la prière."
      },
      {
        "question": "Les règles sont finies. Que fait-elle d’abord ?",
        "choices": [
          "Le grand lavage",
          "Rien",
          "Elle attend une semaine"
        ],
        "answer": 0,
        "explanation": "Elle fait le grand lavage, puis elle prie."
      },
      {
        "question": "Après un accouchement, le sang s’arrête au bout de vingt jours. Que faire ?",
        "choices": [
          "Se laver et prier",
          "Attendre quarante jours",
          "Attendre soixante jours"
        ],
        "answer": 0,
        "explanation": "Dès que le sang s’arrête, elle se lave et elle prie."
      }
    ],
    "lesson": {
      "cards": [
        {
          "title": "Pendant les règles",
          "text": "La femme ne prie pas et ne jeûne pas. Ce n’est pas une faute."
        },
        {
          "title": "Après l’accouchement",
          "text": "C’est la même chose tant que le sang coule, soixante jours au plus."
        },
        {
          "title": "Comment savoir que c’est fini ?",
          "text": "Il n’y a plus de sang : un tissu ressort sec, ou un liquide blanc apparaît."
        },
        {
          "title": "Dès que c’est fini",
          "text": "Elle fait le grand lavage, puis elle prie. Elle n’attend pas un nombre de jours."
        },
        {
          "title": "Le jeûne se rattrape, pas la prière",
          "text": "Elle rattrape les jours de Ramadan manqués. Elle ne rattrape pas les prières."
        },
        {
          "title": "Quand le sang dure trop",
          "text": "Les règles durent quinze jours au plus. Au-delà, c’est un autre saignement : elle se lave, elle prie et elle jeûne. Il faut aussi voir un médecin."
        }
      ]
    }
  },
  {
    "id": "korite-tabaski",
    "title": "Korité et Tabaski",
    "description": "La prière des deux fêtes, simplement.",
    "icon": "ph-mosque",
    "source": "Risala d’Ibn Abi Zayd al-Qayrawani (rite malikite)",
    "category": "Ablutions et prière",
    "questions": [
      {
        "question": "Combien de rakas pour la prière de la fête ?",
        "choices": [
          "2",
          "4",
          "3"
        ],
        "answer": 0,
        "explanation": "La prière de la fête a deux rakas."
      },
      {
        "question": "À la Korité, quand mange-t-on ?",
        "choices": [
          "Un peu avant la prière",
          "Seulement le soir",
          "On ne mange pas"
        ],
        "answer": 0,
        "explanation": "À la Korité, on mange un peu avant d’aller prier."
      },
      {
        "question": "Quand l’imam fait-il son sermon ?",
        "choices": [
          "Après la prière",
          "Avant la prière",
          "La veille"
        ],
        "answer": 0,
        "explanation": "Pour les deux fêtes, le sermon vient après la prière."
      },
      {
        "question": "Quand égorge-t-on le mouton ?",
        "choices": [
          "Après la prière et après l’imam",
          "Avant la prière",
          "La veille"
        ],
        "answer": 0,
        "explanation": "Avant la prière, cela ne compte pas comme sacrifice."
      }
    ],
    "lesson": {
      "cards": [
        {
          "title": "Deux fêtes",
          "text": "La Korité, à la fin du Ramadan. La Tabaski, le dixième jour du mois de Tabaski."
        },
        {
          "title": "Avant de partir",
          "text": "On se lave, on met ses plus beaux habits et du parfum."
        },
        {
          "title": "Manger avant ou après ?",
          "text": "À la Korité, on mange un peu avant d’aller prier. À la Tabaski, on mange après la prière."
        },
        {
          "title": "Donner aux pauvres",
          "text": "À la Korité, on donne le mouroum koor, de préférence avant la prière."
        },
        {
          "title": "Quand prier ?",
          "text": "Le matin, quand le soleil est un peu monté. Il n’y a pas d’appel à la prière."
        },
        {
          "title": "Deux rakas",
          "text": "Au premier raka, on dit « Allahou Akbar » sept fois, en comptant celui du début. Au deuxième, six fois, en comptant celui pour se lever."
        },
        {
          "title": "Le sermon",
          "text": "L’imam parle après la prière. On reste l’écouter."
        },
        {
          "title": "Le mouton",
          "text": "À la Tabaski, on égorge après la prière, et après l’imam. Avant, cela ne compte pas comme sacrifice."
        }
      ]
    }
  }
]$textes$::jsonb) t
where s.adresse = 'moutahabina'
on conflict (dahira_id, theme_id) do nothing
returning theme_id;

-- Salatoul Fatihi et Djawharatoul Kamal rejoignent la même catégorie
update public.site_apprendre_brouillons b
set data = jsonb_set(b.data, '{category}', '"Textes à réciter"')
from public.sites s
where s.dahira_id = b.dahira_id and s.adresse = 'moutahabina'
  and b.theme_id in ('salatoul-fatihi', 'djawharatoul-kamal') and b.data->>'category' = 'La Tariqa';
