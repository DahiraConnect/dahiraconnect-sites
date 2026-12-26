-- Quatre cours de Moutahabina, en BROUILLON : tayammum, grand lavage, réparer la prière, Koor.
-- Écrits pour le dahira, à faire relire par l'imam avant de publier depuis le bureau. Le site ne change pas.
-- Un brouillon du même nom déjà présent n'est pas écrasé.

insert into public.site_apprendre_brouillons (dahira_id, theme_id, data)
select s.dahira_id, t->>'id', t
from public.sites s,
  jsonb_array_elements($textes$[
  {
    "id": "tayammum",
    "title": "Le tayammum",
    "description": "Quand il n’y a pas d’eau, ou qu’elle fait du mal.",
    "icon": "ph-hand-heart",
    "source": "Mukhtasar d'Al-Akhdari (rite malikite)",
    "category": "Ablutions et prière",
    "questions": [
      {
        "question": "Avec quoi fait-on le tayammum ?",
        "choices": [
          "De la terre propre",
          "Du savon",
          "Un tissu mouillé"
        ],
        "answer": 0,
        "explanation": "On le fait avec de la terre propre, du sable ou de la pierre."
      },
      {
        "question": "Quand peut-on faire le tayammum ?",
        "choices": [
          "Quand il n’y a pas d’eau",
          "Quand on est pressé",
          "Quand on n’a pas envie de se laver"
        ],
        "answer": 0,
        "explanation": "On le fait sans eau, ou si l’eau peut nous faire du mal."
      },
      {
        "question": "Que passe-t-on avec les mains ?",
        "choices": [
          "Le visage et les mains",
          "La tête et les pieds",
          "Tout le corps"
        ],
        "answer": 0,
        "explanation": "On passe les mains sur le visage, puis sur les mains."
      },
      {
        "question": "Quand faut-il le faire ?",
        "choices": [
          "Quand l’heure de la prière est arrivée",
          "La veille",
          "Après la prière"
        ],
        "answer": 0,
        "explanation": "On attend l’heure de la prière, et on prie juste après."
      },
      {
        "question": "On trouve de l’eau avant de prier. Que faire ?",
        "choices": [
          "Faire ses ablutions",
          "Prier quand même",
          "Refaire le tayammum"
        ],
        "answer": 0,
        "explanation": "Avec de l’eau, le tayammum ne compte plus."
      }
    ],
    "lesson": {
      "cards": [
        {
          "title": "À quoi ça sert ?",
          "text": "Le tayammum remplace les ablutions ou le grand lavage. On le fait avec de la terre propre."
        },
        {
          "title": "Quand le faire ?",
          "text": "Quand on n’a pas d’eau, ou quand on est malade et que l’eau peut nous faire du mal."
        },
        {
          "title": "1. L’intention",
          "text": "Dans son cœur, on veut faire le tayammum pour pouvoir prier."
        },
        {
          "title": "2. Toucher la terre",
          "text": "On pose les deux mains sur de la terre propre, du sable ou de la pierre."
        },
        {
          "title": "3. Le visage",
          "text": "On passe les mains sur tout le visage.",
          "image": "/assets/quiz/ablution-visage.svg",
          "imageAlt": ""
        },
        {
          "title": "4. Les mains",
          "text": "On pose les mains sur la terre une deuxième fois. Puis on les passe sur les mains, jusqu’aux poignets : c’est la farata. Continuer jusqu’aux coudes est une sunna.",
          "image": "/assets/quiz/ablution-mains-poignets.svg",
          "imageAlt": ""
        },
        {
          "title": "Au bon moment",
          "text": "On le fait quand l’heure de la prière est arrivée, sans pause, et on prie juste après."
        },
        {
          "title": "Une prière, un tayammum",
          "text": "Pour chaque prière obligatoire, on refait un tayammum. Si on trouve de l’eau avant de prier, il ne compte plus : on fait ses ablutions."
        }
      ]
    }
  },
  {
    "id": "sangou-set",
    "title": "Le grand lavage",
    "description": "Sangou sét (ghousl) : quand et comment laver tout le corps.",
    "icon": "ph-drop",
    "source": "Mukhtasar d'Al-Akhdari (rite malikite)",
    "category": "Ablutions et prière",
    "questions": [
      {
        "question": "Combien y a-t-il de farata dans le grand lavage ?",
        "choices": [
          "4",
          "7",
          "14"
        ],
        "answer": 0,
        "explanation": "Il y en a quatre : l’intention, tout le corps, frotter, sans longue pause."
      },
      {
        "question": "Que faut-il laver ?",
        "choices": [
          "Tout le corps",
          "La tête seulement",
          "Les bras et les pieds"
        ],
        "answer": 0,
        "explanation": "L’eau doit toucher tout le corps."
      },
      {
        "question": "Une femme finit ses règles. Que fait-elle avant de prier ?",
        "choices": [
          "Le grand lavage",
          "Seulement les ablutions",
          "Rien"
        ],
        "answer": 0,
        "explanation": "À la fin des règles, le grand lavage est obligatoire."
      },
      {
        "question": "Se rincer la bouche pendant le grand lavage, c’est…",
        "choices": [
          "Une sunna",
          "Une farata",
          "Interdit"
        ],
        "answer": 0,
        "explanation": "La bouche et le nez sont des sunna du grand lavage."
      },
      {
        "question": "Par quel côté commence-t-on ?",
        "choices": [
          "Le droit",
          "Le gauche",
          "Le dos"
        ],
        "answer": 0,
        "explanation": "On commence par le côté droit."
      }
    ],
    "lesson": {
      "cards": [
        {
          "title": "À quoi ça sert ?",
          "text": "Parfois les ablutions ne suffisent pas. Il faut laver tout le corps avant de prier : c’est le ghousl."
        },
        {
          "title": "Quand est-il obligatoire ?",
          "text": "Après les rapports entre mari et femme ou une sortie de sperme, à la fin des règles, et à la fin des saignements après un accouchement."
        },
        {
          "title": "Les quatre farata",
          "text": "L’intention au début, laver tout le corps, frotter, et ne pas faire de longue pause."
        },
        {
          "title": "Les sunna",
          "text": "Au début, on lave les mains jusqu’aux poignets. On se rince la bouche, on aspire l’eau par le nez et on la rejette. On essuie le creux des oreilles.",
          "image": "/assets/quiz/ablution-mains-poignets.svg",
          "imageAlt": ""
        },
        {
          "title": "Comment faire",
          "text": "On enlève d’abord la saleté et on lave les parties intimes. Puis on lave les membres des ablutions."
        },
        {
          "title": "La tête, puis le corps",
          "text": "On verse l’eau trois fois sur la tête. Puis on lave le côté droit, et le côté gauche, de haut en bas."
        },
        {
          "title": "Ne rien oublier",
          "text": "L’eau doit toucher partout : les cheveux, le nombril, sous les bras, entre les doigts et entre les orteils."
        }
      ]
    }
  },
  {
    "id": "reparer-priere",
    "title": "Réparer la prière",
    "description": "On a oublié ou ajouté quelque chose : que faire ?",
    "icon": "ph-hands-praying",
    "source": "Mukhtasar d'Al-Akhdari (rite malikite)",
    "category": "Ablutions et prière",
    "questions": [
      {
        "question": "On a oublié de s’asseoir après deux rakas. Quand fait-on les deux soujoud ?",
        "choices": [
          "Avant le salam",
          "Après le salam",
          "Le lendemain"
        ],
        "answer": 0,
        "explanation": "Quand il manque une sunna importante, c’est avant le salam."
      },
      {
        "question": "On a fait un raka de trop sans faire exprès. Que faire ?",
        "choices": [
          "Deux soujoud après le salam",
          "Deux soujoud avant le salam",
          "Rien"
        ],
        "answer": 0,
        "explanation": "Quand on a ajouté, c’est après le salam."
      },
      {
        "question": "Trois rakas ou quatre ? On ne sait plus.",
        "choices": [
          "On compte trois",
          "On compte quatre",
          "On arrête"
        ],
        "answer": 0,
        "explanation": "On garde le plus petit nombre et on fait ce qui manque."
      },
      {
        "question": "On a oublié un roukou’. Deux soujoud suffisent ?",
        "choices": [
          "Non, il faut faire ce qui manque",
          "Oui, toujours",
          "Oui, après le salam"
        ],
        "answer": 0,
        "explanation": "Une farata ne se remplace pas par deux soujoud."
      },
      {
        "question": "On a oublié une chose et ajouté une autre. Quand fait-on les deux soujoud ?",
        "choices": [
          "Avant le salam",
          "Après le salam",
          "On ne fait rien"
        ],
        "answer": 0,
        "explanation": "Oublier et ajouter : c’est avant le salam."
      }
    ],
    "lesson": {
      "cards": [
        {
          "title": "On peut se tromper",
          "text": "Si on se trompe sans faire exprès, on peut souvent réparer sa prière avec deux soujoud (sujud sahwi)."
        },
        {
          "title": "On a oublié quelque chose",
          "text": "On a oublié une sunna importante, comme s’asseoir après deux rakas : on fait deux soujoud avant le salam."
        },
        {
          "title": "On a ajouté quelque chose",
          "text": "On a fait un raka de trop sans faire exprès : on fait deux soujoud après le salam."
        },
        {
          "title": "Oublié et ajouté",
          "text": "Si on a oublié une chose et ajouté une autre, on fait les deux soujoud avant le salam."
        },
        {
          "title": "Une farata ne se remplace pas",
          "text": "Si on a oublié une farata, comme un roukou’, les deux soujoud ne suffisent pas. Il faut faire ce qui manque."
        },
        {
          "title": "On ne sait plus combien",
          "text": "Trois rakas ou quatre ? On garde le plus petit nombre, trois. On fait le raka qui manque, puis deux soujoud après le salam."
        },
        {
          "title": "Un petit oubli",
          "text": "Si on oublie seulement un geste qui apporte du mérite, on ne fait rien de plus."
        }
      ]
    }
  },
  {
    "id": "koor",
    "title": "Koor",
    "description": "Le jeûne du Ramadan : l’essentiel.",
    "icon": "ph-clock",
    "source": "Risala d'Ibn Abi Zayd al-Qayrawani (rite malikite)",
    "category": "Koor",
    "questions": [
      {
        "question": "Quand commence le jeûne chaque jour ?",
        "choices": [
          "Au Fadjr",
          "Au lever du soleil",
          "À Tisbar"
        ],
        "answer": 0,
        "explanation": "On jeûne du Fadjr jusqu’au coucher du soleil."
      },
      {
        "question": "Quand a-t-on l’intention de jeûner ?",
        "choices": [
          "La nuit, avant le Fadjr",
          "À midi",
          "Le soir, en mangeant"
        ],
        "answer": 0,
        "explanation": "L’intention se fait la nuit, avant le Fadjr."
      },
      {
        "question": "On est malade pendant le Ramadan. Que faire ?",
        "choices": [
          "Rattraper les jours après",
          "Ne jamais les rattraper",
          "Jeûner la moitié du jour"
        ],
        "answer": 0,
        "explanation": "Le malade peut ne pas jeûner. Il rattrape après."
      },
      {
        "question": "On a mangé par oubli. Que faire ?",
        "choices": [
          "Continuer, puis rattraper ce jour",
          "Manger toute la journée",
          "Refaire tout le mois"
        ],
        "answer": 0,
        "explanation": "On continue de jeûner, et on rattrape ce jour après le Ramadan."
      },
      {
        "question": "Quand coupe-t-on son jeûne ?",
        "choices": [
          "Dès que le soleil est couché",
          "À minuit",
          "Avant Takussan"
        ],
        "answer": 0,
        "explanation": "On coupe son jeûne dès le coucher du soleil."
      }
    ],
    "lesson": {
      "cards": [
        {
          "title": "Le mois de Koor",
          "text": "Le jeûne du mois de Ramadan est obligatoire. C’est un des cinq piliers de l’islam."
        },
        {
          "title": "Qui doit jeûner ?",
          "text": "Le musulman et la musulmane adultes, qui ont toute leur raison et qui en sont capables."
        },
        {
          "title": "L’intention",
          "text": "On a l’intention de jeûner la nuit, avant le Fadjr. Une seule intention au début du mois suffit, si on jeûne sans s’arrêter."
        },
        {
          "title": "Du Fadjr au coucher du soleil",
          "text": "On ne mange pas, on ne boit pas, et on n’a pas de rapports, du Fadjr jusqu’au coucher du soleil."
        },
        {
          "title": "Ce qui est recommandé",
          "text": "Manger tard dans la nuit, avant le Fadjr (kheud), et couper son jeûne dès que le soleil est couché."
        },
        {
          "title": "Malade ou en voyage",
          "text": "On peut ne pas jeûner. On rattrape les jours après le Ramadan."
        },
        {
          "title": "Les règles et l’accouchement",
          "text": "Pendant les saignements, la femme ne jeûne pas. Elle rattrape ces jours plus tard."
        },
        {
          "title": "Mangé par oubli",
          "text": "On continue de jeûner jusqu’au soir. Dans le rite malikite, on rattrape ce jour après le Ramadan."
        },
        {
          "title": "Mangé exprès",
          "text": "C’est une faute grave. Il faut rattraper le jour et faire la kaffara : jeûner deux mois de suite, ou nourrir soixante pauvres."
        }
      ]
    }
  }
]$textes$::jsonb) t
where s.adresse = 'moutahabina'
on conflict (dahira_id, theme_id) do nothing
returning theme_id;
