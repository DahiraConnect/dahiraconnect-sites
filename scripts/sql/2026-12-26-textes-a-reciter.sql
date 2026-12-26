-- Textes à réciter de Moutahabina : Salatoul Fatihi et Djawharatoul Kamal, en BROUILLON.
-- Le site ne change pas : un responsable relit, ajoute la voix, la cale et publie depuis le bureau.
-- Un brouillon du même nom déjà présent n'est pas écrasé.

insert into public.site_apprendre_brouillons (dahira_id, theme_id, data)
select s.dahira_id, t->>'id', t
from public.sites s,
  jsonb_array_elements($textes$[
  {
    "id": "salatoul-fatihi",
    "title": "Salatoul Fatihi",
    "description": "À lire, écouter et apprendre, phrase par phrase.",
    "icon": "ph-book-open-text",
    "category": "La Tariqa",
    "ar": {
      "title": "صلاة الفاتح",
      "description": "استمع واقرأ جملة بعد جملة."
    },
    "questions": [],
    "lesson": {
      "cards": [
        {
          "title": "Allâhoumma salli ’alâ sayyidinâ Mouhammadini",
          "text": "Ô Allah, prie sur notre maître Mouhammad,",
          "ar": {
            "title": "اللَّهُمَّ صَلِّ عَلَى سَيِّدِنَا مُحَمَّدٍ"
          }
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
        }
      ],
      "recite": {}
    }
  },
  {
    "id": "djawharatoul-kamal",
    "title": "Djawharatoul Kamal",
    "description": "À lire, écouter et apprendre. Il faut les ablutions avec de l’eau.",
    "icon": "ph-book-open-text",
    "category": "La Tariqa",
    "ar": {
      "title": "جوهرة الكمال",
      "description": "استمع واقرأ جملة بعد جملة."
    },
    "questions": [],
    "lesson": {
      "cards": [
        {
          "title": "Allâhoumma salli wa sallim ’alâ ’ayni r-rahmati r-rabbâniyyati",
          "text": "Ô Allah, prie et salue la source de la miséricorde divine,",
          "ar": {
            "title": "اللَّهُمَّ صَلِّ وَسَلِّمْ عَلَى عَيْنِ الرَّحْمَةِ الرَّبَّانِيَّةِ"
          }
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
  }
]$textes$::jsonb) t
where s.adresse = 'moutahabina'
on conflict (dahira_id, theme_id) do nothing
returning theme_id;
