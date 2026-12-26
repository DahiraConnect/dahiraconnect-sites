-- Apprendre rangé par thème (Moutahabina) : 18 brouillons à jour, et les 4 leçons publiées changent de catégorie.
-- À lancer après la mise en ligne du site (les deux voix sont dans /assets/lecons).
-- Un brouillon modifié dans le bureau depuis la lecture (2026-12-26T16:07:23.472+00:00) n'est pas écrasé.

begin;

insert into public.site_apprendre_brouillons (dahira_id, theme_id, data)
select s.dahira_id, t->>'id', t
from public.sites s,
  jsonb_array_elements($textes$[
 {
  "ar": {
   "description": "استمع واقرأ جملة بعد جملة.",
   "title": "جوهرة الكمال"
  },
  "category": "Textes à réciter",
  "description": "À lire, écouter et apprendre. Il faut les ablutions avec de l’eau.",
  "icon": "ph-book-open-text",
  "id": "djawharatoul-kamal",
  "lesson": {
   "cards": [
    {
     "ar": {
      "title": "اللَّهُمَّ صَلِّ وَسَلِّمْ عَلَى عَيْنِ الرَّحْمَةِ الرَّبَّانِيَّةِ"
     },
     "text": "Ô Allah, prie et salue la source de la miséricorde divine,",
     "title": "Allâhoumma salli wa sallim ’alâ ’aynir rahmatir rabbâniyyati",
     "start": 0.7
    },
    {
     "ar": {
      "title": "وَالْيَاقُوتَةِ الْمُتَحَقِّقَةِ"
     },
     "text": "le rubis accompli,",
     "title": "wal-yâqoûtatil moutahaqqiqati",
     "start": 4.9
    },
    {
     "ar": {
      "title": "الْحَائِطَةِ بِمَرْكَزِ الْفُهُومِ وَالْمَعَانِي"
     },
     "text": "qui entoure le centre des compréhensions et des sens,",
     "title": "al-hâ-itati bi markazil fouhoûmi wal-ma’ânî",
     "start": 7.3
    },
    {
     "ar": {
      "title": "وَنُورِ الْأَكْوَانِ الْمُتَكَوِّنَةِ الْآدَمِيِّ"
     },
     "text": "la lumière des mondes créés, l’être humain",
     "title": "wa noûril akwânil moutakawwinatil âdamiyyi",
     "start": 12.3
    },
    {
     "ar": {
      "title": "صَاحِبِ الْحَقِّ الرَّبَّانِي"
     },
     "text": "qui possède la vérité venue du Seigneur,",
     "title": "sâhibil haqqir rabbânî",
     "start": 15.5
    },
    {
     "ar": {
      "title": "الْبَرْقِ الْأَسْطَعِ بِمُزُونِ الْأَرْبَاحِ"
     },
     "text": "l’éclair le plus brillant dans les nuages de bienfaits",
     "title": "al-barqil asta’i bi mouzoûnil arbâhi",
     "start": 18.9
    },
    {
     "ar": {
      "title": "الْمَالِئَةِ لِكُلِّ مُتَعَرِّضٍ مِنَ الْبُحُورِ وَالْأَوَانِي"
     },
     "text": "qui remplissent toutes les mers et tous les récipients,",
     "title": "al-mâli-ati li koulli mouta’arridin minal bouhoûri wal-awânî",
     "start": 21.3
    },
    {
     "ar": {
      "title": "وَنُورِكَ اللَّامِعِ الَّذِي مَلَأْتَ بِهِ كَوْنَكَ"
     },
     "text": "Ta lumière éclatante, dont Tu as rempli Ta création",
     "title": "wa noûrikal lâmi’il ladhî mala-ta bihi kawnaka",
     "start": 26.7
    },
    {
     "ar": {
      "title": "الْحَائِطَ بِأَمْكِنَةِ الْمَكَانِي"
     },
     "text": "qui entoure tous les lieux.",
     "title": "al-hâ-ita bi amkinatil makânî",
     "start": 29.9
    },
    {
     "ar": {
      "title": "اللَّهُمَّ صَلِّ وَسَلِّمْ عَلَى عَيْنِ الْحَقِّ"
     },
     "text": "Ô Allah, prie et salue la source de la vérité,",
     "title": "Allâhoumma salli wa sallim ’alâ ’aynil haqqi",
     "start": 34.3
    },
    {
     "ar": {
      "title": "الَّتِي تَتَجَلَّى مِنْهَا عُرُوشُ الْحَقَائِقِ"
     },
     "text": "d’où apparaissent les trônes des réalités,",
     "title": "allatî tatajallâ minhâ ’ouroûchoul haqâ-iqi",
     "start": 37.2
    },
    {
     "ar": {
      "title": "عَيْنِ الْمَعَارِفِ الْأَقْوَمِ"
     },
     "text": "la source la plus droite des connaissances,",
     "title": "’aynil ma’ârifil aqwami",
     "start": 42.5
    },
    {
     "ar": {
      "title": "صِرَاطِكَ التَّامِّ الْأَسْقَمِ"
     },
     "text": "Ton chemin complet et le plus droit.",
     "title": "sirâtikat tâmmil asqami",
     "start": 44.0
    },
    {
     "ar": {
      "title": "اللَّهُمَّ صَلِّ وَسَلِّمْ عَلَى طَلْعَةِ الْحَقِّ بِالْحَقِّ"
     },
     "text": "Ô Allah, prie et salue l’apparition de la vérité par la vérité,",
     "title": "Allâhoumma salli wa sallim ’alâ tal’atil haqqi bil-haqqi",
     "start": 47.1
    },
    {
     "ar": {
      "title": "الْكَنْزِ الْأَعْظَمِ"
     },
     "text": "le plus grand trésor,",
     "title": "al-kanzil a’zami",
     "start": 50.6
    },
    {
     "ar": {
      "title": "إِفَاضَتِكَ مِنْكَ إِلَيْكَ"
     },
     "text": "Ton don, venu de Toi et allant vers Toi,",
     "title": "ifâdatika minka ilayka",
     "start": 52.4
    },
    {
     "ar": {
      "title": "إِحَاطَةِ النُّورِ الْمُطَلْسَمِ"
     },
     "text": "l’enveloppe de la lumière au sens caché.",
     "title": "ihâtatin noûril moutalsami",
     "start": 54.3
    },
    {
     "ar": {
      "title": "صَلَّى اللهُ عَلَيْهِ وَعَلَى آلِهِ"
     },
     "text": "Qu’Allah prie sur lui et sur sa famille,",
     "title": "sallâ llâhou ’alayhi wa ’alâ âlihi",
     "start": 56.7
    },
    {
     "ar": {
      "title": "صَلَاةً تُعَرِّفُنَا بِهَا إِيَّاهُ"
     },
     "text": "une prière par laquelle Tu nous le fais connaître.",
     "title": "salâtan tou’arrifounâ bihâ iyyâhou",
     "start": 63.8
    }
   ],
   "recite": {
    "audio": "/assets/lecons/djawharatoul-kamal.m4a",
    "end": 71.2
   }
  },
  "questions": [],
  "title": "Djawharatoul Kamal",
  "source": "la voix de Doudou Kende Mbaye"
 },
 {
  "category": "Set · La pureté",
  "description": "L’ablution sèche : quand il n’y a pas d’eau, ou qu’elle fait du mal.",
  "icon": "ph-hand-heart",
  "id": "tayammum",
  "lesson": {
   "cards": [
    {
     "text": "Le tayammum remplace les ablutions ou le grand lavage. On le fait avec de la terre propre.",
     "title": "À quoi ça sert ?"
    },
    {
     "text": "Quand on n’a pas d’eau, ou quand on est malade et que l’eau peut nous faire du mal.",
     "title": "Quand le faire ?"
    },
    {
     "text": "Dans son cœur, on veut faire le tayammum pour pouvoir prier.",
     "title": "1. L’intention"
    },
    {
     "text": "On pose les deux mains sur de la terre propre, du sable ou de la pierre.",
     "title": "2. Toucher la terre"
    },
    {
     "image": "/assets/quiz/ablution-visage.svg",
     "imageAlt": "",
     "text": "On passe les mains sur tout le visage.",
     "title": "3. Le visage"
    },
    {
     "image": "/assets/quiz/ablution-mains-poignets.svg",
     "imageAlt": "",
     "text": "On pose les mains sur la terre une deuxième fois. Puis on les passe sur les mains, jusqu’aux poignets : c’est la farata. Continuer jusqu’aux coudes est une sunna.",
     "title": "4. Les mains"
    },
    {
     "text": "On le fait quand l’heure de la prière est arrivée, sans pause, et on prie juste après.",
     "title": "Au bon moment"
    },
    {
     "text": "Pour chaque prière obligatoire, on refait un tayammum. Si on trouve de l’eau avant de prier, il ne compte plus : on fait ses ablutions.",
     "title": "Une prière, un tayammum"
    }
   ]
  },
  "questions": [
   {
    "answer": 0,
    "choices": [
     "De la terre propre",
     "Du savon",
     "Un tissu mouillé"
    ],
    "explanation": "On le fait avec de la terre propre, du sable ou de la pierre.",
    "question": "Avec quoi fait-on le tayammum ?"
   },
   {
    "answer": 0,
    "choices": [
     "Quand il n’y a pas d’eau",
     "Quand on est pressé",
     "Quand on n’a pas envie de se laver"
    ],
    "explanation": "On le fait sans eau, ou si l’eau peut nous faire du mal.",
    "question": "Quand peut-on faire le tayammum ?"
   },
   {
    "answer": 0,
    "choices": [
     "Le visage et les mains",
     "La tête et les pieds",
     "Tout le corps"
    ],
    "explanation": "On passe les mains sur le visage, puis sur les mains.",
    "question": "Que passe-t-on avec les mains ?"
   },
   {
    "answer": 0,
    "choices": [
     "Quand l’heure de la prière est arrivée",
     "La veille",
     "Après la prière"
    ],
    "explanation": "On attend l’heure de la prière, et on prie juste après.",
    "question": "Quand faut-il le faire ?"
   },
   {
    "answer": 0,
    "choices": [
     "Faire ses ablutions",
     "Prier quand même",
     "Refaire le tayammum"
    ],
    "explanation": "Avec de l’eau, le tayammum ne compte plus.",
    "question": "On trouve de l’eau avant de prier. Que faire ?"
   }
  ],
  "source": "Mukhtasar d'Al-Akhdari (rite malikite)",
  "title": "Le tayammum"
 },
 {
  "category": "Set · La pureté",
  "description": "Le grand lavage (ghousl) : quand et comment laver tout le corps.",
  "icon": "ph-drop",
  "id": "sangou-set",
  "lesson": {
   "cards": [
    {
     "text": "Parfois les ablutions ne suffisent pas. Il faut laver tout le corps avant de prier : c’est le ghousl.",
     "title": "À quoi ça sert ?"
    },
    {
     "text": "Après les rapports entre mari et femme ou une sortie de sperme, à la fin des règles, et à la fin des saignements après un accouchement.",
     "title": "Quand est-il obligatoire ?"
    },
    {
     "text": "L’intention au début, laver tout le corps, frotter, et ne pas faire de longue pause.",
     "title": "Les quatre farata"
    },
    {
     "image": "/assets/quiz/ablution-mains-poignets.svg",
     "imageAlt": "",
     "text": "Au début, on lave les mains jusqu’aux poignets. On se rince la bouche, on aspire l’eau par le nez et on la rejette. On essuie le creux des oreilles.",
     "title": "Les sunna"
    },
    {
     "text": "On enlève d’abord la saleté et on lave les parties intimes. Puis on lave les membres des ablutions.",
     "title": "Comment faire"
    },
    {
     "text": "On verse l’eau trois fois sur la tête. Puis on lave le côté droit, et le côté gauche, de haut en bas.",
     "title": "La tête, puis le corps"
    },
    {
     "text": "L’eau doit toucher partout : les cheveux, le nombril, sous les bras, entre les doigts et entre les orteils.",
     "title": "Ne rien oublier"
    }
   ]
  },
  "questions": [
   {
    "answer": 0,
    "choices": [
     "4",
     "7",
     "14"
    ],
    "explanation": "Il y en a quatre : l’intention, tout le corps, frotter, sans longue pause.",
    "question": "Combien y a-t-il de farata dans le grand lavage ?"
   },
   {
    "answer": 0,
    "choices": [
     "Tout le corps",
     "La tête seulement",
     "Les bras et les pieds"
    ],
    "explanation": "L’eau doit toucher tout le corps.",
    "question": "Que faut-il laver ?"
   },
   {
    "answer": 0,
    "choices": [
     "Le grand lavage",
     "Seulement les ablutions",
     "Rien"
    ],
    "explanation": "À la fin des règles, le grand lavage est obligatoire.",
    "question": "Une femme finit ses règles. Que fait-elle avant de prier ?"
   },
   {
    "answer": 0,
    "choices": [
     "Une sunna",
     "Une farata",
     "Interdit"
    ],
    "explanation": "La bouche et le nez sont des sunna du grand lavage.",
    "question": "Se rincer la bouche pendant le grand lavage, c’est…"
   },
   {
    "answer": 0,
    "choices": [
     "Le droit",
     "Le gauche",
     "Le dos"
    ],
    "explanation": "On commence par le côté droit.",
    "question": "Par quel côté commence-t-on ?"
   }
  ],
  "source": "Mukhtasar d'Al-Akhdari (rite malikite)",
  "title": "Sangou sét"
 },
 {
  "category": "Diouli · La prière",
  "description": "On a oublié ou ajouté quelque chose : que faire ?",
  "icon": "ph-hands-praying",
  "id": "reparer-priere",
  "lesson": {
   "cards": [
    {
     "text": "Si on se trompe sans faire exprès, on peut souvent réparer sa prière avec deux soujoud (sujud sahwi).",
     "title": "On peut se tromper"
    },
    {
     "text": "On a oublié une sunna importante, comme s’asseoir après deux rakas : on fait deux soujoud avant le salam.",
     "title": "On a oublié quelque chose"
    },
    {
     "text": "On a fait un raka de trop sans faire exprès : on fait deux soujoud après le salam.",
     "title": "On a ajouté quelque chose"
    },
    {
     "text": "Si on a oublié une chose et ajouté une autre, on fait les deux soujoud avant le salam.",
     "title": "Oublié et ajouté"
    },
    {
     "text": "Si on a oublié une farata, comme un roukou’, les deux soujoud ne suffisent pas. Il faut faire ce qui manque.",
     "title": "Une farata ne se remplace pas"
    },
    {
     "text": "Trois rakas ou quatre ? On garde le plus petit nombre, trois. On fait le raka qui manque, puis deux soujoud après le salam.",
     "title": "On ne sait plus combien"
    },
    {
     "text": "Si on oublie seulement un geste qui apporte du mérite, on ne fait rien de plus.",
     "title": "Un petit oubli"
    }
   ]
  },
  "questions": [
   {
    "answer": 0,
    "choices": [
     "Avant le salam",
     "Après le salam",
     "Le lendemain"
    ],
    "explanation": "Quand il manque une sunna importante, c’est avant le salam.",
    "question": "On a oublié de s’asseoir après deux rakas. Quand fait-on les deux soujoud ?"
   },
   {
    "answer": 0,
    "choices": [
     "Deux soujoud après le salam",
     "Deux soujoud avant le salam",
     "Rien"
    ],
    "explanation": "Quand on a ajouté, c’est après le salam.",
    "question": "On a fait un raka de trop sans faire exprès. Que faire ?"
   },
   {
    "answer": 0,
    "choices": [
     "On compte trois",
     "On compte quatre",
     "On arrête"
    ],
    "explanation": "On garde le plus petit nombre et on fait ce qui manque.",
    "question": "Trois rakas ou quatre ? On ne sait plus."
   },
   {
    "answer": 0,
    "choices": [
     "Non, il faut faire ce qui manque",
     "Oui, toujours",
     "Oui, après le salam"
    ],
    "explanation": "Une farata ne se remplace pas par deux soujoud.",
    "question": "On a oublié un roukou’. Deux soujoud suffisent ?"
   },
   {
    "answer": 0,
    "choices": [
     "Avant le salam",
     "Après le salam",
     "On ne fait rien"
    ],
    "explanation": "Oublier et ajouter : c’est avant le salam.",
    "question": "On a oublié une chose et ajouté une autre. Quand fait-on les deux soujoud ?"
   }
  ],
  "source": "Mukhtasar d'Al-Akhdari (rite malikite)",
  "title": "Réparer la prière"
 },
 {
  "category": "Diouli · La prière",
  "description": "La prière a déjà commencé : que faire ?",
  "icon": "ph-users",
  "id": "apres-imam",
  "lesson": {
   "cards": [
    {
     "text": "On dit « Allahou Akbar » debout, puis on suit l’imam là où il en est. On ne court pas.",
     "title": "On entre tout de suite"
    },
    {
     "text": "Si on s’incline avec l’imam avant qu’il se redresse, ce raka compte.",
     "title": "Quand le raka compte"
    },
    {
     "text": "Si l’imam s’est déjà redressé, on le suit quand même, mais ce raka sera à refaire.",
     "title": "Quand il ne compte pas"
    },
    {
     "text": "On ne dit pas le salam avec lui. On se lève pour faire les rakas qui manquent.",
     "title": "L’imam dit le salam"
    },
    {
     "text": "On les récite comme l’imam les a récités : si on a manqué le début, on dit la Fâtiha et une sourate.",
     "title": "Les rakas manqués"
    },
    {
     "text": "À Tisbar, on arrive au troisième raka. Après le salam de l’imam, on se lève et on fait deux rakas, avec la Fâtiha et une sourate.",
     "title": "Un exemple"
    },
    {
     "text": "On fait chaque geste après lui, jamais avant.",
     "title": "Ne pas dépasser l’imam"
    }
   ]
  },
  "questions": [
   {
    "answer": 0,
    "choices": [
     "Oui",
     "Non",
     "Seulement le vendredi"
    ],
    "explanation": "Si on s’incline avant que l’imam se redresse, le raka compte.",
    "question": "L’imam est incliné. On s’incline avant qu’il se redresse. Le raka compte ?"
   },
   {
    "answer": 0,
    "choices": [
     "Entrer en prière et le suivre",
     "Attendre la fin",
     "Prier seul à côté"
    ],
    "explanation": "On entre tout de suite, mais ce raka sera à refaire.",
    "question": "L’imam est en soujoud quand on arrive. Que faire ?"
   },
   {
    "answer": 0,
    "choices": [
     "Se lever et finir",
     "Dire le salam avec lui",
     "Tout recommencer"
    ],
    "explanation": "On se lève et on fait ce qui manque.",
    "question": "Il nous manque des rakas et l’imam dit le salam. Que faire ?"
   },
   {
    "answer": 0,
    "choices": [
     "Non",
     "Oui",
     "Oui, si on est pressé"
    ],
    "explanation": "On suit l’imam, on ne le dépasse pas.",
    "question": "Peut-on faire un geste avant l’imam ?"
   }
  ],
  "source": "Mukhtasar d’Al-Akhdari (rite malikite)",
  "title": "Arriver après l'imam"
 },
 {
  "category": "Koor · Le jeûne",
  "description": "Le jeûne du Ramadan : l’essentiel.",
  "icon": "ph-moon-stars",
  "id": "koor",
  "lesson": {
   "cards": [
    {
     "text": "Le jeûne du mois de Ramadan est obligatoire. C’est un des cinq piliers de l’islam.",
     "title": "Le mois de Koor"
    },
    {
     "text": "Le musulman et la musulmane adultes, qui ont toute leur raison et qui en sont capables.",
     "title": "Qui doit jeûner ?"
    },
    {
     "text": "On a l’intention de jeûner la nuit, avant le Fadjr. Une seule intention au début du mois suffit, si on jeûne sans s’arrêter.",
     "title": "L’intention"
    },
    {
     "text": "On ne mange pas, on ne boit pas, et on n’a pas de rapports, du Fadjr jusqu’au coucher du soleil.",
     "title": "Du Fadjr au coucher du soleil"
    },
    {
     "text": "Manger tard dans la nuit, avant le Fadjr (kheud), et couper son jeûne dès que le soleil est couché.",
     "title": "Ce qui est recommandé"
    },
    {
     "text": "On peut ne pas jeûner. On rattrape les jours après le Ramadan.",
     "title": "Malade ou en voyage"
    },
    {
     "text": "Pendant les saignements, la femme ne jeûne pas. Elle rattrape ces jours plus tard.",
     "title": "Les règles et l’accouchement"
    },
    {
     "text": "On continue de jeûner jusqu’au soir. Dans le rite malikite, on rattrape ce jour après le Ramadan.",
     "title": "Mangé par oubli"
    },
    {
     "text": "C’est une faute grave. Il faut rattraper le jour et faire la kaffara : jeûner deux mois de suite, ou nourrir soixante pauvres.",
     "title": "Mangé exprès"
    }
   ]
  },
  "questions": [
   {
    "answer": 0,
    "choices": [
     "Au Fadjr",
     "Au lever du soleil",
     "À Tisbar"
    ],
    "explanation": "On jeûne du Fadjr jusqu’au coucher du soleil.",
    "question": "Quand commence le jeûne chaque jour ?"
   },
   {
    "answer": 0,
    "choices": [
     "La nuit, avant le Fadjr",
     "À midi",
     "Le soir, en mangeant"
    ],
    "explanation": "L’intention se fait la nuit, avant le Fadjr.",
    "question": "Quand a-t-on l’intention de jeûner ?"
   },
   {
    "answer": 0,
    "choices": [
     "Rattraper les jours après",
     "Ne jamais les rattraper",
     "Jeûner la moitié du jour"
    ],
    "explanation": "Le malade peut ne pas jeûner. Il rattrape après.",
    "question": "On est malade pendant le Ramadan. Que faire ?"
   },
   {
    "answer": 0,
    "choices": [
     "Continuer, puis rattraper ce jour",
     "Manger toute la journée",
     "Refaire tout le mois"
    ],
    "explanation": "On continue de jeûner, et on rattrape ce jour après le Ramadan.",
    "question": "On a mangé par oubli. Que faire ?"
   },
   {
    "answer": 0,
    "choices": [
     "Dès que le soleil est couché",
     "À minuit",
     "Avant Takussan"
    ],
    "explanation": "On coupe son jeûne dès le coucher du soleil.",
    "question": "Quand coupe-t-on son jeûne ?"
   }
  ],
  "source": "Risala d'Ibn Abi Zayd al-Qayrawani (rite malikite)",
  "title": "Koor"
 },
 {
  "ar": {
   "description": "استمع واقرأ جملة بعد جملة.",
   "title": "ذكر اللازم"
  },
  "category": "Textes à réciter",
  "description": "Les paroles du Lazim, dans l’ordre, avec le nombre de fois.",
  "icon": "ph-clock",
  "id": "reciter-lazim",
  "lesson": {
   "cards": [
    {
     "ar": {
      "title": "أَسْتَغْفِرُ اللهَ"
     },
     "chapter": "1. Astaghfiroullâh · 100 fois",
     "text": "Je demande pardon à Allah.",
     "title": "Astaghfiroullâh"
    },
    {
     "ar": {
      "title": "اللَّهُمَّ صَلِّ عَلَى سَيِّدِنَا مُحَمَّدٍ"
     },
     "chapter": "2. Salatoul Fatihi · 100 fois",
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
     "ar": {
      "title": "لَا إِلَهَ إِلَّا اللهُ"
     },
     "chapter": "3. Lâ ilâha illallâh · 100 fois",
     "text": "Il n’y a pas d’autre dieu qu’Allah.",
     "title": "Lâ ilâha illallâh"
    },
    {
     "ar": {
      "title": "مُحَمَّدٌ رَسُولُ اللهِ عَلَيْهِ سَلَامُ اللهِ"
     },
     "chapter": "Pour finir · 1 fois",
     "text": "Mouhammad est le messager d’Allah, que la paix d’Allah soit sur lui.",
     "title": "Mouhammadoun rasoûloullâhi, ’alayhi salâmoullâh"
    }
   ],
   "recite": {}
  },
  "questions": [],
  "title": "Réciter le Lazim"
 },
 {
  "ar": {
   "description": "استمع واقرأ جملة بعد جملة.",
   "title": "ذكر الوظيفة"
  },
  "category": "Textes à réciter",
  "description": "Les paroles de la Wazifa, dans l’ordre, avec le nombre de fois.",
  "icon": "ph-users",
  "id": "reciter-wazifa",
  "lesson": {
   "cards": [
    {
     "ar": {
      "title": "أَسْتَغْفِرُ اللهَ الْعَظِيمَ"
     },
     "chapter": "1. Astaghfiroullâh · 30 fois",
     "text": "Je demande pardon à Allah, l’Immense,",
     "title": "Astaghfiroullâhal ’azîm"
    },
    {
     "ar": {
      "title": "الَّذِي لَا إِلَهَ إِلَّا هُوَ الْحَيَّ الْقَيُّومَ"
     },
     "text": "il n’y a pas d’autre dieu que Lui, le Vivant, Celui qui fait tout tenir.",
     "title": "alladhî lâ ilâha illâ houwal hayyal qayyoûm"
    },
    {
     "ar": {
      "title": "اللَّهُمَّ صَلِّ عَلَى سَيِّدِنَا مُحَمَّدٍ"
     },
     "chapter": "2. Salatoul Fatihi · 50 fois",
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
     "ar": {
      "title": "لَا إِلَهَ إِلَّا اللهُ"
     },
     "chapter": "3. Lâ ilâha illallâh · 100 fois",
     "text": "Il n’y a pas d’autre dieu qu’Allah.",
     "title": "Lâ ilâha illallâh"
    },
    {
     "ar": {
      "title": "اللَّهُمَّ صَلِّ وَسَلِّمْ عَلَى عَيْنِ الرَّحْمَةِ الرَّبَّانِيَّةِ"
     },
     "chapter": "4. Djawharatoul Kamal · 12 fois",
     "text": "Ô Allah, prie et salue la source de la miséricorde divine,",
     "title": "Allâhoumma salli wa sallim ’alâ ’aynir rahmatir rabbâniyyati"
    },
    {
     "ar": {
      "title": "وَالْيَاقُوتَةِ الْمُتَحَقِّقَةِ"
     },
     "text": "le rubis accompli,",
     "title": "wal-yâqoûtatil moutahaqqiqati"
    },
    {
     "ar": {
      "title": "الْحَائِطَةِ بِمَرْكَزِ الْفُهُومِ وَالْمَعَانِي"
     },
     "text": "qui entoure le centre des compréhensions et des sens,",
     "title": "al-hâ-itati bi markazil fouhoûmi wal-ma’ânî"
    },
    {
     "ar": {
      "title": "وَنُورِ الْأَكْوَانِ الْمُتَكَوِّنَةِ الْآدَمِيِّ"
     },
     "text": "la lumière des mondes créés, l’être humain",
     "title": "wa noûril akwânil moutakawwinatil âdamiyyi"
    },
    {
     "ar": {
      "title": "صَاحِبِ الْحَقِّ الرَّبَّانِي"
     },
     "text": "qui possède la vérité venue du Seigneur,",
     "title": "sâhibil haqqir rabbânî"
    },
    {
     "ar": {
      "title": "الْبَرْقِ الْأَسْطَعِ بِمُزُونِ الْأَرْبَاحِ"
     },
     "text": "l’éclair le plus brillant dans les nuages de bienfaits",
     "title": "al-barqil asta’i bi mouzoûnil arbâhi"
    },
    {
     "ar": {
      "title": "الْمَالِئَةِ لِكُلِّ مُتَعَرِّضٍ مِنَ الْبُحُورِ وَالْأَوَانِي"
     },
     "text": "qui remplissent toutes les mers et tous les récipients,",
     "title": "al-mâli-ati li koulli mouta’arridin minal bouhoûri wal-awânî"
    },
    {
     "ar": {
      "title": "وَنُورِكَ اللَّامِعِ الَّذِي مَلَأْتَ بِهِ كَوْنَكَ"
     },
     "text": "Ta lumière éclatante, dont Tu as rempli Ta création",
     "title": "wa noûrikal lâmi’il ladhî mala-ta bihi kawnaka"
    },
    {
     "ar": {
      "title": "الْحَائِطَ بِأَمْكِنَةِ الْمَكَانِي"
     },
     "text": "qui entoure tous les lieux.",
     "title": "al-hâ-ita bi amkinatil makânî"
    },
    {
     "ar": {
      "title": "اللَّهُمَّ صَلِّ وَسَلِّمْ عَلَى عَيْنِ الْحَقِّ"
     },
     "text": "Ô Allah, prie et salue la source de la vérité,",
     "title": "Allâhoumma salli wa sallim ’alâ ’aynil haqqi"
    },
    {
     "ar": {
      "title": "الَّتِي تَتَجَلَّى مِنْهَا عُرُوشُ الْحَقَائِقِ"
     },
     "text": "d’où apparaissent les trônes des réalités,",
     "title": "allatî tatajallâ minhâ ’ouroûchoul haqâ-iqi"
    },
    {
     "ar": {
      "title": "عَيْنِ الْمَعَارِفِ الْأَقْوَمِ"
     },
     "text": "la source la plus droite des connaissances,",
     "title": "’aynil ma’ârifil aqwami"
    },
    {
     "ar": {
      "title": "صِرَاطِكَ التَّامِّ الْأَسْقَمِ"
     },
     "text": "Ton chemin complet et le plus droit.",
     "title": "sirâtikat tâmmil asqami"
    },
    {
     "ar": {
      "title": "اللَّهُمَّ صَلِّ وَسَلِّمْ عَلَى طَلْعَةِ الْحَقِّ بِالْحَقِّ"
     },
     "text": "Ô Allah, prie et salue l’apparition de la vérité par la vérité,",
     "title": "Allâhoumma salli wa sallim ’alâ tal’atil haqqi bil-haqqi"
    },
    {
     "ar": {
      "title": "الْكَنْزِ الْأَعْظَمِ"
     },
     "text": "le plus grand trésor,",
     "title": "al-kanzil a’zami"
    },
    {
     "ar": {
      "title": "إِفَاضَتِكَ مِنْكَ إِلَيْكَ"
     },
     "text": "Ton don, venu de Toi et allant vers Toi,",
     "title": "ifâdatika minka ilayka"
    },
    {
     "ar": {
      "title": "إِحَاطَةِ النُّورِ الْمُطَلْسَمِ"
     },
     "text": "l’enveloppe de la lumière au sens caché.",
     "title": "ihâtatin noûril moutalsami"
    },
    {
     "ar": {
      "title": "صَلَّى اللهُ عَلَيْهِ وَعَلَى آلِهِ"
     },
     "text": "Qu’Allah prie sur lui et sur sa famille,",
     "title": "sallâ llâhou ’alayhi wa ’alâ âlihi"
    },
    {
     "ar": {
      "title": "صَلَاةً تُعَرِّفُنَا بِهَا إِيَّاهُ"
     },
     "text": "une prière par laquelle Tu nous le fais connaître.",
     "title": "salâtan tou’arrifounâ bihâ iyyâhou"
    }
   ],
   "recite": {}
  },
  "questions": [],
  "title": "Réciter la Wazifa"
 },
 {
  "ar": {
   "description": "استمع واقرأ جملة بعد جملة.",
   "title": "سورة الفاتحة"
  },
  "category": "Textes à réciter",
  "description": "La sourate qu’on récite dans chaque prière.",
  "icon": "ph-book-open-text",
  "id": "al-fatiha",
  "lesson": {
   "cards": [
    {
     "ar": {
      "title": "الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ"
     },
     "text": "Louange à Allah, Seigneur des mondes,",
     "title": "Al-hamdou lillâhi rabbil ’âlamîn"
    },
    {
     "ar": {
      "title": "الرَّحْمَنِ الرَّحِيمِ"
     },
     "text": "le Tout Miséricordieux, le Très Miséricordieux,",
     "title": "Ar-rahmânir rahîm"
    },
    {
     "ar": {
      "title": "مَلِكِ يَوْمِ الدِّينِ"
     },
     "text": "Roi du Jour du Jugement.",
     "title": "Maliki yawmid dîn"
    },
    {
     "ar": {
      "title": "إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ"
     },
     "text": "C’est Toi que nous adorons, et c’est à Toi que nous demandons de l’aide.",
     "title": "Iyyâka na’boudou wa iyyâka nasta’în"
    },
    {
     "ar": {
      "title": "اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ"
     },
     "text": "Guide-nous sur le chemin droit,",
     "title": "Ihdinas sirâtal moustaqîm"
    },
    {
     "ar": {
      "title": "صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ"
     },
     "text": "le chemin de ceux que Tu as comblés de bienfaits,",
     "title": "Sirâta lladhîna an’amta ’alayhim"
    },
    {
     "ar": {
      "title": "غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ"
     },
     "text": "pas de ceux qui ont mérité Ta colère, ni des égarés.",
     "title": "Ghayril maghdoûbi ’alayhim wa lad dâllîn"
    }
   ],
   "recite": {}
  },
  "questions": [],
  "source": "Coran, sourate 1 (lecture Warch)",
  "title": "Al-Fâtiha"
 },
 {
  "ar": {
   "description": "استمع واقرأ جملة بعد جملة.",
   "title": "أذكار الصلاة"
  },
  "category": "Textes à réciter",
  "description": "Ce qu’on dit dans la prière, du début au salam.",
  "icon": "ph-hands-praying",
  "id": "paroles-priere",
  "lesson": {
   "cards": [
    {
     "ar": {
      "title": "اللهُ أَكْبَرُ"
     },
     "chapter": "Pour commencer",
     "text": "Allah est le plus grand.",
     "title": "Allâhou akbar"
    },
    {
     "ar": {
      "title": "سُبْحَانَ رَبِّيَ الْعَظِيمِ"
     },
     "chapter": "Incliné (roukou’) · 3 fois",
     "text": "Gloire à mon Seigneur, l’Immense.",
     "title": "Soubhâna rabbiyal ’azîm"
    },
    {
     "ar": {
      "title": "سَمِعَ اللهُ لِمَنْ حَمِدَهُ"
     },
     "chapter": "En se redressant",
     "text": "Allah entend celui qui Le loue.",
     "title": "Sami’a llâhou liman hamidah"
    },
    {
     "ar": {
      "title": "رَبَّنَا وَلَكَ الْحَمْدُ"
     },
     "text": "Seigneur, à Toi la louange.",
     "title": "Rabbanâ wa lakal hamd"
    },
    {
     "ar": {
      "title": "سُبْحَانَ رَبِّيَ الْأَعْلَى"
     },
     "chapter": "Prosterné (soujoud) · 3 fois",
     "text": "Gloire à mon Seigneur, le Très-Haut.",
     "title": "Soubhâna rabbiyal a’lâ"
    },
    {
     "ar": {
      "title": "التَّحِيَّاتُ لِلَّهِ الزَّاكِيَاتُ لِلَّهِ"
     },
     "chapter": "Assis : le tachahoud",
     "text": "Les salutations sont à Allah, les actes purs sont à Allah,",
     "title": "At-tahiyyâtou lillâh, az-zâkiyâtou lillâh"
    },
    {
     "ar": {
      "title": "الطَّيِّبَاتُ الصَّلَوَاتُ لِلَّهِ"
     },
     "text": "les bonnes paroles et les prières sont à Allah.",
     "title": "at-tayyibâtous salawâtou lillâh"
    },
    {
     "ar": {
      "title": "السَّلَامُ عَلَيْكَ أَيُّهَا النَّبِيُّ وَرَحْمَةُ اللهِ وَبَرَكَاتُهُ"
     },
     "text": "Paix sur toi, ô Prophète, avec la miséricorde d’Allah et Ses bénédictions.",
     "title": "As-salâmou ’alayka ayyouhan nabiyyou wa rahmatou llâhi wa barakâtouh"
    },
    {
     "ar": {
      "title": "السَّلَامُ عَلَيْنَا وَعَلَى عِبَادِ اللهِ الصَّالِحِينَ"
     },
     "text": "Paix sur nous et sur les bons serviteurs d’Allah.",
     "title": "As-salâmou ’alaynâ wa ’alâ ’ibâdi llâhis sâlihîn"
    },
    {
     "ar": {
      "title": "أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللهُ وَحْدَهُ لَا شَرِيكَ لَهُ"
     },
     "text": "J’atteste qu’il n’y a pas d’autre dieu qu’Allah, Seul, sans associé,",
     "title": "Ach-hadou an lâ ilâha illallâh, wahdahou lâ charîka lah"
    },
    {
     "ar": {
      "title": "وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ"
     },
     "text": "et j’atteste que Mouhammad est Son serviteur et Son messager.",
     "title": "wa ach-hadou anna Mouhammadan ’abdouhou wa rasoûlouh"
    },
    {
     "ar": {
      "title": "السَّلَامُ عَلَيْكُمْ"
     },
     "chapter": "Pour finir",
     "text": "Que la paix soit sur vous.",
     "title": "As-salâmou ’alaykoum"
    }
   ],
   "recite": {}
  },
  "questions": [],
  "source": "Risala d’Ibn Abi Zayd al-Qayrawani (rite malikite)",
  "title": "Les paroles de la prière"
 },
 {
  "category": "Diouli · La prière",
  "description": "On a manqué une prière : comment la refaire ?",
  "icon": "ph-clock",
  "id": "rattraper-priere",
  "lesson": {
   "cards": [
    {
     "text": "On a dormi, on a oublié, ou on a laissé passer l’heure : il faut refaire la prière.",
     "title": "Une prière manquée se rattrape"
    },
    {
     "text": "On la refait dès qu’on y pense, à n’importe quelle heure du jour ou de la nuit. On n’attend pas le lendemain.",
     "title": "Tout de suite"
    },
    {
     "text": "On refait le même nombre de rakas. À voix haute si c’était une prière à voix haute, à voix basse sinon.",
     "title": "Comme elle était"
    },
    {
     "text": "On a manqué Tisbar et Takussan : on refait d’abord Tisbar, puis Takussan.",
     "title": "Dans l’ordre"
    },
    {
     "text": "On les refait avant la prière du moment, même si l’heure de celle-ci passe.",
     "title": "Quatre prières ou moins"
    },
    {
     "text": "On en refait chaque jour, régulièrement, jusqu’à finir. Si on ne sait plus combien, on en refait assez pour être sûr.",
     "title": "Beaucoup de prières"
    }
   ]
  },
  "questions": [
   {
    "answer": 0,
    "choices": [
     "Dès qu’on y pense",
     "Le vendredi",
     "Le lendemain à la même heure"
    ],
    "explanation": "On la refait dès qu’on y pense.",
    "question": "On a oublié une prière. Quand la refaire ?"
   },
   {
    "answer": 0,
    "choices": [
     "Tisbar",
     "Takussan",
     "Au choix"
    ],
    "explanation": "On les refait dans l’ordre.",
    "question": "On a manqué Tisbar et Takussan. Par laquelle commencer ?"
   },
   {
    "answer": 0,
    "choices": [
     "4",
     "2",
     "3"
    ],
    "explanation": "On refait la prière comme elle était : quatre rakas.",
    "question": "On rattrape Tisbar la nuit. Combien de rakas ?"
   },
   {
    "answer": 0,
    "choices": [
     "En refaire chaque jour",
     "Les laisser",
     "Faire une seule prière pour toutes"
    ],
    "explanation": "On en refait régulièrement, jusqu’à finir.",
    "question": "On a beaucoup de prières en retard. Que faire ?"
   }
  ],
  "source": "Mukhtasar d’Al-Akhdari (rite malikite)",
  "title": "Rattraper une prière"
 },
 {
  "category": "Set · La pureté",
  "description": "Ce que la femme doit savoir pour prier et jeûner.",
  "icon": "ph-drop-half",
  "id": "regles-priere",
  "lesson": {
   "cards": [
    {
     "text": "La femme ne prie pas et ne jeûne pas. Ce n’est pas une faute.",
     "title": "Pendant les règles"
    },
    {
     "text": "C’est la même chose tant que le sang coule, soixante jours au plus.",
     "title": "Après l’accouchement"
    },
    {
     "text": "Il n’y a plus de sang : un tissu ressort sec, ou un liquide blanc apparaît.",
     "title": "Comment savoir que c’est fini ?"
    },
    {
     "text": "Elle fait le grand lavage, puis elle prie. Elle n’attend pas un nombre de jours.",
     "title": "Dès que c’est fini"
    },
    {
     "text": "Elle rattrape les jours de Ramadan manqués. Elle ne rattrape pas les prières.",
     "title": "Le jeûne se rattrape, pas la prière"
    },
    {
     "text": "Les règles durent quinze jours au plus. Au-delà, c’est un autre saignement : elle se lave, elle prie et elle jeûne. Il faut aussi voir un médecin.",
     "title": "Quand le sang dure trop"
    }
   ]
  },
  "questions": [
   {
    "answer": 0,
    "choices": [
     "Non",
     "Oui",
     "Seulement Fadjr"
    ],
    "explanation": "Elle ne prie pas et ne jeûne pas pendant ses règles.",
    "question": "Pendant ses règles, la femme prie-t-elle ?"
   },
   {
    "answer": 0,
    "choices": [
     "Le jeûne",
     "La prière",
     "Les deux"
    ],
    "explanation": "Elle rattrape le jeûne, pas la prière.",
    "question": "Que rattrape-t-elle après ?"
   },
   {
    "answer": 0,
    "choices": [
     "Le grand lavage",
     "Rien",
     "Elle attend une semaine"
    ],
    "explanation": "Elle fait le grand lavage, puis elle prie.",
    "question": "Les règles sont finies. Que fait-elle d’abord ?"
   },
   {
    "answer": 0,
    "choices": [
     "Se laver et prier",
     "Attendre quarante jours",
     "Attendre soixante jours"
    ],
    "explanation": "Dès que le sang s’arrête, elle se lave et elle prie.",
    "question": "Après un accouchement, le sang s’arrête au bout de vingt jours. Que faire ?"
   }
  ],
  "source": "Mukhtasar d’Al-Akhdari (rite malikite)",
  "title": "Règles, accouchement et prière"
 },
 {
  "category": "Diouli · La prière",
  "description": "La prière des deux fêtes, simplement.",
  "icon": "ph-mosque",
  "id": "korite-tabaski",
  "lesson": {
   "cards": [
    {
     "text": "La Korité, à la fin du Ramadan. La Tabaski, le dixième jour du mois de Tabaski.",
     "title": "Deux fêtes"
    },
    {
     "text": "On se lave, on met ses plus beaux habits et du parfum.",
     "title": "Avant de partir"
    },
    {
     "text": "À la Korité, on mange un peu avant d’aller prier. À la Tabaski, on mange après la prière.",
     "title": "Manger avant ou après ?"
    },
    {
     "text": "À la Korité, on donne le mouroum koor, de préférence avant la prière.",
     "title": "Donner aux pauvres"
    },
    {
     "text": "Le matin, quand le soleil est un peu monté. Il n’y a pas d’appel à la prière.",
     "title": "Quand prier ?"
    },
    {
     "text": "Au premier raka, on dit « Allahou Akbar » sept fois, en comptant celui du début. Au deuxième, six fois, en comptant celui pour se lever.",
     "title": "Deux rakas"
    },
    {
     "text": "L’imam parle après la prière. On reste l’écouter.",
     "title": "Le sermon"
    },
    {
     "text": "À la Tabaski, on égorge après la prière, et après l’imam. Avant, cela ne compte pas comme sacrifice.",
     "title": "Le mouton"
    }
   ]
  },
  "questions": [
   {
    "answer": 0,
    "choices": [
     "2",
     "4",
     "3"
    ],
    "explanation": "La prière de la fête a deux rakas.",
    "question": "Combien de rakas pour la prière de la fête ?"
   },
   {
    "answer": 0,
    "choices": [
     "Un peu avant la prière",
     "Seulement le soir",
     "On ne mange pas"
    ],
    "explanation": "À la Korité, on mange un peu avant d’aller prier.",
    "question": "À la Korité, quand mange-t-on ?"
   },
   {
    "answer": 0,
    "choices": [
     "Après la prière",
     "Avant la prière",
     "La veille"
    ],
    "explanation": "Pour les deux fêtes, le sermon vient après la prière.",
    "question": "Quand l’imam fait-il son sermon ?"
   },
   {
    "answer": 0,
    "choices": [
     "Après la prière et après l’imam",
     "Avant la prière",
     "La veille"
    ],
    "explanation": "Avant la prière, cela ne compte pas comme sacrifice.",
    "question": "Quand égorge-t-on le mouton ?"
   }
  ],
  "source": "Risala d’Ibn Abi Zayd al-Qayrawani (rite malikite)",
  "title": "Korité et Tabaski"
 },
 {
  "ar": {
   "description": "استمع واقرأ جملة بعد جملة.",
   "title": "صلاة الفاتح"
  },
  "category": "Textes à réciter",
  "description": "À lire, écouter et apprendre, phrase par phrase.",
  "icon": "ph-book-open-text",
  "id": "salatoul-fatihi",
  "lesson": {
   "cards": [
    {
     "ar": {
      "title": "اللَّهُمَّ صَلِّ عَلَى سَيِّدِنَا مُحَمَّدٍ"
     },
     "text": "Ô Allah, prie sur notre maître Mouhammad,",
     "title": "Allâhoumma salli ’alâ sayyidinâ Mouhammadine",
     "start": 0.7
    },
    {
     "ar": {
      "title": "الْفَاتِحِ لِمَا أُغْلِقَ"
     },
     "text": "celui qui a ouvert ce qui était fermé,",
     "title": "al-fâtihi limâ oughliqa",
     "start": 3.8
    },
    {
     "ar": {
      "title": "وَالْخَاتِمِ لِمَا سَبَقَ"
     },
     "text": "celui qui a clos ce qui a précédé,",
     "title": "wal-khâtimi limâ sabaqa",
     "start": 5.0
    },
    {
     "ar": {
      "title": "نَاصِرِ الْحَقِّ بِالْحَقِّ"
     },
     "text": "celui qui fait triompher la vérité par la vérité,",
     "title": "nâsiril haqqi bil haqqi",
     "start": 6.7
    },
    {
     "ar": {
      "title": "وَالْهَادِي إِلَى صِرَاطِكَ الْمُسْتَقِيمِ"
     },
     "text": "le guide vers Ton chemin droit,",
     "title": "wal-hâdî ilâ sirâtikal moustaqîmi",
     "start": 10.2
    },
    {
     "ar": {
      "title": "وَعَلَى آلِهِ"
     },
     "text": "et sur sa famille,",
     "title": "wa ’alâ âlihi",
     "start": 13.4
    },
    {
     "ar": {
      "title": "حَقَّ قَدْرِهِ وَمِقْدَارِهِ الْعَظِيمِ"
     },
     "text": "selon sa valeur et son rang immense.",
     "title": "haqqa qadrihi wa miqdârihil ’azîm",
     "start": 16.2
    }
   ],
   "recite": {
    "audio": "/assets/lecons/salatoul-fatihi.m4a",
    "end": 19.2
   }
  },
  "questions": [],
  "title": "Salatoul Fatihi",
  "source": "la voix de l’Académie Tijaan"
 },
 {
  "id": "casse-ndiapp",
  "title": "Ce qui casse le ndiapp",
  "description": "Quand faut-il refaire ses ablutions ?",
  "icon": "ph-drop-half",
  "source": "Mukhtasar d’Al-Akhdari (rite malikite)",
  "category": "Set · La pureté",
  "questions": [
   {
    "question": "Un gaz casse-t-il les ablutions ?",
    "choices": [
     "Oui",
     "Non",
     "Seulement le soir"
    ],
    "answer": 0,
    "explanation": "Tout ce qui sort par les voies naturelles casse les ablutions."
   },
   {
    "question": "On a dormi profondément. Que faire ?",
    "choices": [
     "Refaire ses ablutions",
     "Prier comme ça",
     "Se laver tout le corps"
    ],
    "answer": 0,
    "explanation": "Le sommeil profond casse les ablutions."
   },
   {
    "question": "On ne sait plus si on a ses ablutions. Que faire ?",
    "choices": [
     "Les refaire",
     "Prier quand même",
     "Attendre demain"
    ],
    "answer": 0,
    "explanation": "En cas de doute, on les refait."
   },
   {
    "question": "Que ne peut-on pas faire sans ablutions ?",
    "choices": [
     "Prier",
     "Manger",
     "Marcher"
    ],
    "answer": 0,
    "explanation": "Sans ablutions, on ne prie pas."
   }
  ],
  "lesson": {
   "cards": [
    {
     "title": "Aller aux toilettes",
     "text": "L’urine, les selles et les gaz cassent les ablutions."
    },
    {
     "title": "Dormir",
     "text": "Un sommeil profond casse les ablutions. Si on somnole un instant, elles restent valables."
    },
    {
     "title": "Perdre connaissance",
     "text": "S’évanouir ou être ivre casse les ablutions."
    },
    {
     "title": "Toucher",
     "text": "Toucher son sexe avec la main, ou toucher sa femme ou son mari avec désir, casse les ablutions."
    },
    {
     "title": "Le doute",
     "text": "On ne sait plus si on a encore ses ablutions : on les refait."
    },
    {
     "title": "Ce qu’il ne faut pas faire sans ablutions",
     "text": "Prier, tourner autour de la Kaaba et toucher le Coran."
    }
   ]
  }
 },
 {
  "id": "purification-complete",
  "title": "La purification complète",
  "description": "Ndiapp, grand lavage ou tayammum : lequel choisir ?",
  "icon": "ph-shield-check",
  "source": "Mukhtasar d’Al-Akhdari (rite malikite)",
  "category": "Set · La pureté",
  "questions": [
   {
    "question": "On sort des toilettes. Que faut-il faire avant de prier ?",
    "choices": [
     "Le ndiapp",
     "Le grand lavage",
     "Rien"
    ],
    "answer": 0,
    "explanation": "Le ndiapp suffit."
   },
   {
    "question": "Une femme finit ses règles. Que faut-il faire ?",
    "choices": [
     "Le grand lavage",
     "Le ndiapp seulement",
     "Le tayammum, même avec de l’eau"
    ],
    "answer": 0,
    "explanation": "À la fin des règles, on lave tout le corps."
   },
   {
    "question": "On est en brousse, sans eau. Que faire ?",
    "choices": [
     "Le tayammum",
     "Ne pas prier",
     "Attendre le lendemain"
    ],
    "answer": 0,
    "explanation": "Sans eau, on fait le tayammum."
   },
   {
    "question": "Quelle eau peut-on utiliser ?",
    "choices": [
     "L’eau du puits",
     "Du jus",
     "De l’eau savonneuse"
    ],
    "answer": 0,
    "explanation": "L’eau ne doit pas avoir changé de couleur, de goût ou d’odeur."
   },
   {
    "question": "Il y a de l’urine sur l’habit. Que faire ?",
    "choices": [
     "Le laver ou en changer",
     "Prier avec",
     "Mettre du parfum"
    ],
    "answer": 0,
    "explanation": "On prie avec des habits propres."
   },
   {
    "question": "On a dormi toute la nuit, sans plus. Que faire ?",
    "choices": [
     "Le ndiapp",
     "Le grand lavage",
     "Le tayammum"
    ],
    "answer": 0,
    "explanation": "Le sommeil casse le ndiapp : on le refait."
   },
   {
    "question": "Le malade ne peut pas toucher l’eau. Que faire ?",
    "choices": [
     "Le tayammum",
     "Ne plus prier",
     "Prier sans rien faire"
    ],
    "answer": 0,
    "explanation": "Si l’eau fait du mal, on fait le tayammum."
   },
   {
    "question": "Que faut-il pour prier ?",
    "choices": [
     "Un corps, des habits et un lieu propres",
     "Un habit neuf",
     "Du parfum"
    ],
    "answer": 0,
    "explanation": "Le corps, les habits et le lieu doivent être propres."
   }
  ],
  "lesson": {
   "cards": [
    {
     "title": "Être propre pour prier",
     "text": "Il faut un corps propre, des habits propres et un lieu propre."
    },
    {
     "title": "Ce qui est sale",
     "text": "L’urine, les selles et le sang qui coule. On les enlève avec de l’eau pure avant de prier."
    },
    {
     "title": "Quelle eau ?",
     "text": "Une eau qui n’a pas changé de couleur, de goût ou d’odeur : le robinet, le puits, la pluie, la mer, le fleuve."
    },
    {
     "title": "Le ndiapp",
     "text": "Après les toilettes, un gaz ou le sommeil, le ndiapp suffit."
    },
    {
     "title": "Le grand lavage",
     "text": "Après les rapports, une sortie de sperme, les règles ou l’accouchement, il faut laver tout le corps."
    },
    {
     "title": "Le tayammum",
     "text": "Sans eau, ou si l’eau fait du mal, le tayammum remplace le ndiapp ou le grand lavage."
    },
    {
     "title": "Pour choisir",
     "text": "Petite cause : ndiapp. Grande cause : grand lavage. Pas d’eau : tayammum."
    }
   ]
  }
 },
 {
  "id": "cinq-prieres",
  "title": "Les cinq prières",
  "description": "Leurs noms, leurs heures et leurs rakas.",
  "icon": "ph-mosque",
  "source": "Mukhtasar d’Al-Akhdari (rite malikite)",
  "category": "Diouli · La prière",
  "questions": [
   {
    "question": "Combien y a-t-il de prières obligatoires par jour ?",
    "choices": [
     "5",
     "3",
     "7"
    ],
    "answer": 0,
    "explanation": "Il y en a cinq."
   },
   {
    "question": "Combien de rakas à Timis ?",
    "choices": [
     "3",
     "2",
     "4"
    ],
    "answer": 0,
    "explanation": "Timis a trois rakas."
   },
   {
    "question": "Combien de rakas à Fadjr ?",
    "choices": [
     "2",
     "4",
     "3"
    ],
    "answer": 0,
    "explanation": "Fadjr a deux rakas."
   },
   {
    "question": "Quelle prière vient juste après le coucher du soleil ?",
    "choices": [
     "Timis",
     "Guéwé",
     "Takussan"
    ],
    "answer": 0,
    "explanation": "Timis se fait juste après le coucher du soleil."
   },
   {
    "question": "Comment récite-t-on à Tisbar ?",
    "choices": [
     "À voix basse",
     "À voix haute",
     "En chantant"
    ],
    "answer": 0,
    "explanation": "À Tisbar et à Takussan, on récite à voix basse."
   }
  ],
  "lesson": {
   "cards": [
    {
     "title": "Cinq fois par jour",
     "text": "Fadjr, Tisbar, Takussan, Timis et Guéwé. Elles sont obligatoires pour chaque adulte."
    },
    {
     "title": "Fadjr : 2 rakas",
     "text": "De l’aube jusqu’au lever du soleil. L’imam récite à voix haute."
    },
    {
     "title": "Tisbar : 4 rakas",
     "text": "Quand le soleil commence à descendre, après midi. On récite à voix basse."
    },
    {
     "title": "Takussan : 4 rakas",
     "text": "Dans l’après-midi, quand l’ombre s’allonge. On récite à voix basse."
    },
    {
     "title": "Timis : 3 rakas",
     "text": "Juste après le coucher du soleil. Les deux premiers rakas sont à voix haute."
    },
    {
     "title": "Guéwé : 4 rakas",
     "text": "Quand il fait bien nuit. Les deux premiers rakas sont à voix haute."
    },
    {
     "title": "Le vendredi",
     "text": "La prière du vendredi (Djouma) remplace Tisbar : 2 rakas après le sermon, à la mosquée."
    },
    {
     "title": "À l’heure",
     "text": "Prier au début de l’heure, c’est mieux. Les heures sont sur la page « Heures de prière » du site."
    }
   ]
  }
 },
 {
  "id": "annule-priere",
  "title": "Ce qui annule la prière",
  "description": "Ce qu’il faut éviter pendant qu’on prie.",
  "icon": "ph-hands-praying",
  "source": "Mukhtasar d’Al-Akhdari (rite malikite)",
  "category": "Diouli · La prière",
  "questions": [
   {
    "question": "On rit aux éclats pendant la prière. Que faire ?",
    "choices": [
     "La recommencer",
     "Continuer",
     "Dire pardon et continuer"
    ],
    "answer": 0,
    "explanation": "Rire fort annule la prière."
   },
   {
    "question": "On sourit pendant la prière. Est-elle annulée ?",
    "choices": [
     "Non",
     "Oui",
     "Seulement le vendredi"
    ],
    "answer": 0,
    "explanation": "Un sourire n’annule pas la prière."
   },
   {
    "question": "On perd ses ablutions en priant. Que faire ?",
    "choices": [
     "S’arrêter et les refaire",
     "Finir la prière",
     "S’asseoir un moment"
    ],
    "answer": 0,
    "explanation": "On refait le ndiapp et on recommence la prière."
   },
   {
    "question": "Le téléphone sonne. Peut-on répondre en priant ?",
    "choices": [
     "Non",
     "Oui, vite",
     "Oui, à voix basse"
    ],
    "answer": 0,
    "explanation": "Parler exprès annule la prière."
   }
  ],
  "lesson": {
   "cards": [
    {
     "title": "Parler exprès",
     "text": "Parler exprès annule la prière. Si c’est par oubli et très court, on répare avec deux soujoud après le salam."
    },
    {
     "title": "Manger ou boire",
     "text": "Manger ou boire exprès annule la prière."
    },
    {
     "title": "Rire aux éclats",
     "text": "Rire fort annule la prière. Un simple sourire ne l’annule pas."
    },
    {
     "title": "Perdre ses ablutions",
     "text": "Un gaz pendant la prière : on s’arrête, on refait le ndiapp, et on recommence."
    },
    {
     "title": "Ajouter exprès",
     "text": "Ajouter exprès un roukou’ ou un soujoud annule la prière."
    },
    {
     "title": "Trop bouger",
     "text": "Beaucoup de gestes inutiles annulent la prière. Se gratter un instant ne l’annule pas."
    },
    {
     "title": "Laisser une farata",
     "text": "Une farata oubliée et jamais refaite annule la prière."
    }
   ]
  }
 }
]$textes$::jsonb) t
where s.adresse = 'moutahabina'
on conflict (dahira_id, theme_id) do update set data = excluded.data, modifie_le = now()
where site_apprendre_brouillons.modifie_le <= '2026-12-26T16:07:23.472+00:00';

update public.sites s
set quiz = jsonb_set(s.quiz, '{themes}', (
  select jsonb_agg(case when c.nom is null then t else jsonb_set(t, '{category}', to_jsonb(c.nom)) end order by n)
  from jsonb_array_elements(s.quiz->'themes') with ordinality x(t, n)
  left join (values ('farata-ndiapp', 'Set · La pureté'), ('sunna-ndiapp', 'Set · La pureté'), ('farata-diouli', 'Diouli · La prière'), ('sunna-diouli', 'Diouli · La prière')) c(id, nom) on c.id = t->>'id'
))
where s.adresse = 'moutahabina';

commit;
