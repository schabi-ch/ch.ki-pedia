export default {
  claim: 'Questionner. Vérifier. Comprendre.',
  intro:
    'Un outil pédagogique destiné à l’enseignement : une IA (grand modèle de langage ou LLM) raccourcit, simplifie ou résume des textes. Les articles de Wikipédia font office d’exemples. L’intelligence artificielle (IA) répond également aux questions. Ses réponses renvoient systématiquement au texte original.',
  important: {
    label: 'Point important :',
    text: 'les textes générés par l’IA peuvent comporter des erreurs ou des inexactitudes. Ils ne se substituent en aucun cas aux articles de Wikipédia. Chaque article est conservé dans sa version originale intégrale et à jour, sources et références bibliographiques comprises.',
  },
  whatIs: {
    title: '{brandName} : rôle et fonctionnement',
    lead: 'L’essentiel en trois étapes. Cliquez sur un mot-clé pour en savoir plus.',
    ask: {
      title: 'Questionner.',
      teaser: 'Poser des questions sur un article de Wikipédia : l’IA indique où trouver la réponse.',
      cards: {
        questions: {
          title: 'Questions sur l’article original',
          text: 'Dans le chat, les élèves posent des questions sur un article de Wikipédia. L’IA fournit l’extrait original contenant la réponse. Chaque question renvoie à l’article Wikipédia d’origine.',
        },
        simplify: {
          title: 'Simplifier et raccourcir un article',
          text: 'L’IA simplifie et raccourcit un article de Wikipédia en fonction du niveau scolaire choisi. Contrairement à une requête adressée à une plateforme d’IA classique, le texte source est connu et accessible en un seul clic. Ainsi, dans le cadre d’un cours, il est facile d’analyser le fonctionnement d’une IA et les types d’erreurs qu’elle peut commettre.',
        },
      },
    },
    check: {
      title: 'Vérifier.',
      teaser: 'Vérifier chaque texte généré par l’IA en le comparant à l’article original et à ses sources.',
      cards: {
        notOriginal: {
          title: 'Le texte IA n’est pas le texte original',
          text: 'Le processus de simplification entraîne une perte de détails, transforme certaines affirmations en généralités, peut établir des liens erronés entre différents éléments et conduire à des conclusions incorrectes. Les sources et références proviennent de l’article original. Pour toutes ces raisons, la référence reste toujours l’article Wikipédia sélectionné pour le traitement par l’IA.',
        },
        stillAi: {
          title: 'Tout cela reste de l’IA',
          text: 'La ressource éducative libre (REL) {brandName} s’appuie en arrière-plan sur un modèle de langage de Google (Gemini), que les élèves rencontrent également dans leur vie quotidienne. Ce modèle de langage peut se contenter de généralités, adopter un ton inapproprié, voire ajouter des éléments ne figurant pas dans l’article. En outre, une même requête ne produit pas deux fois le même texte.',
        },
        twoWindows: {
          title: 'Astuce : afficher deux fenêtres côte à côte',
          text: 'À gauche, l’article original ; à droite, le texte généré par l’IA. Cela permet de comparer les différences. Toute la classe peut ainsi constater que même une IA qui s’appuie exclusivement sur des connaissances vérifiées par des humains nécessite une relecture critique et une vérification de ses résultats.',
        },
      },
    },
    understand: {
      title: 'Comprendre.',
      teaser: 'Apprendre à reconnaître la valeur des connaissances vérifiées par l’humain.',
      cards: {
        classroom: {
          title: 'Wikipédia de retour dans les salles de classe',
          text: 'Tout l’enjeu de {brandName} est de faire redécouvrir Wikipédia dans le cadre scolaire : une source de savoir auquel chacune et chacun peut contribuer de différentes manières. Sur {brandName}, tous les chemins mènent à l’article original.',
        },
        designed: {
          title: 'Conçu pour l’enseignement',
          text: '{brandName} est un outil pédagogique qui permet de comprendre comment, aujourd’hui, les informations sont traitées et mises en forme par l’IA. {brandName} favorise l’apprentissage par l’analyse critique des sources et contribue au développement des compétences en compréhension écrite et en éducation aux médias. Ce n’est ni une encyclopédie ni un substitut à Wikipédia. Les élèves lisent les textes générés par l’IA de manière autonome, les comparent à l’article original et les évaluent collectivement avec leur enseignant.',
        },
      },
    },
  },
  goodToKnow: {
    title: 'Bon à savoir',
    notWikipedia: {
      title: '{brandName} : un projet distinct de Wikipédia',
      text: '{brandName} utilise des articles de Wikipédia, mais sans les modifier. Les exemples de textes générés par l’IA ne sont pas intégrés à Wikipédia. Les élèves apprennent que, dans l’édition germanophone de Wikipédia, les textes générés par l’IA ne sont pas autorisés.',
    },
    transparency: {
      title: 'Transparence et traçabilité',
      text: 'Le code source est consultable : {link}. Chaque traitement de texte effectué par l’IA est clairement identifié comme tel et mentionne l’article original, l’historique des versions ainsi que la licence (CC BY-SA 4.0).',
      linkLabel: 'GitHub',
    },
    privacy: {
      title: 'Protection des données',
      text: '{brandName} est hébergée chez Infomaniak, en Suisse. Seul notre serveur communique avec le fournisseur d’IA (Google Gemini) : il lui transmet le texte de l’article et la question posée, mais aucune donnée concernant les utilisatrices et utilisateurs.',
    },
    feedback: {
      title: 'Vous avez repéré une erreur ?',
      text: 'Les retours d’expérience issus de l’utilisation en classe ainsi que les remarques de la communauté Wikipédia contribuent à l’amélioration continue du projet. Pour signaler une erreur ou faire part de vos critiques : {link}',
      linkLabel: 'coordonnées dans les mentions légales',
    },
  },
};
