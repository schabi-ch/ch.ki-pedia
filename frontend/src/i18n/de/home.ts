export default {
  claim: 'Fragen. Prüfen. Verstehen.',
  intro:
    'Ein Lernwerkzeug für den Unterricht: Eine KI (LLM) kürzt, vereinfacht oder fasst einen Text zusammen. Als Beispiel dienen Wikipedia-Artikel. Die KI beantwortet auch Fragen. Ihre Ergebnisse schlagen stets die Brücke zum Original.',
  important: {
    label: 'Wichtig:',
    text: 'KI-Texte können fehlerhaft oder ungenau sein. Sie ersetzen den Wikipedia-Artikel nicht. Der Wikipedia-Artikel bleibt in seiner aktuellen Originalfassung inklusive der Quellenangaben erhalten.',
  },
  whatIs: {
    title: 'Was {brandName} ist – und was nicht',
    lead: 'Das Wichtigste in drei Schritten. Stichwort anklicken und weiterlesen.',
    ask: {
      title: 'Fragen.',
      teaser: 'Fragen an einen Wikipedia-Artikel stellen – die KI zeigt, wo die Antwort steht.',
      cards: {
        questions: {
          title: 'Fragen an den Originalartikel',
          text: 'Im Chat stellen Schülerinnen und Schüler Fragen zu einem Wikipedia-Artikel. Die KI liefert den Abschnitt im Original, der die Antwort beinhaltet. Jede Frage führt zurück zum Original-Wikipedia-Artikel.',
        },
        simplify: {
          title: 'Artikel vereinfachen und kürzen',
          text: 'Die KI vereinfacht und kürzt einen Wikipedia-Artikel für eine gewählte Schulstufe. Im Gegensatz zu einer Anfrage auf einer herkömmlichen KI-Plattform ist die Vorlage bekannt und nur einen Klick entfernt. So kann im Unterricht einfach analysiert werden, wie eine KI arbeitet und welche Fehler dabei passieren können.',
        },
      },
    },
    check: {
      title: 'Prüfen.',
      teaser: 'Jeden KI-Text am Originalartikel und seinen Belegen nachprüfen.',
      cards: {
        notOriginal: {
          title: 'Der KI-Text ist nicht das Original',
          text: 'Beim Vereinfachen gehen Details verloren, Aussagen werden verallgemeinert, Zusammenhänge können falsch verknüpft und falsche Rückschlüsse gezogen werden. Die Belege stammen aus dem Original. Massgebend ist deshalb immer der zur Bearbeitung gewählte Wikipedia-Artikel.',
        },
        stillAi: {
          title: 'Es bleibt eine KI',
          text: 'Das OER {brandName} arbeitet im Hintergrund mit einem Sprachmodell von Google (Gemini), das den Schülerinnen und Schülern auch im Alltag begegnet. Es kann verallgemeinern, im Ton danebenliegen und sogar etwas hinzufügen, das nicht im Artikel steht. Dieselbe Anfrage ergibt nicht zweimal denselben Text.',
        },
        twoWindows: {
          title: 'Tipp: zwei Fenster nebeneinander',
          text: 'Links der Originalartikel, rechts der KI-Text. So können die Unterschiede verglichen werden – und die Klasse lernt, dass selbst eine KI, die nur auf von Menschen geprüftes Wissen zugreift, kritisch gegengelesen werden muss.',
        },
      },
    },
    understand: {
      title: 'Verstehen.',
      teaser: 'Erkennen, was von Menschen geprüftes Wissen wert ist.',
      cards: {
        classroom: {
          title: 'Wikipedia zurück ins Klassenzimmer',
          text: '{brandName} will Wikipedia in der Schule wieder erlebbar machen: als Wissensquelle, zu der jeder und jede auf verschiedene Weise beitragen kann. Jeder Weg auf {brandName} führt zurück zum Originalartikel.',
        },
        designed: {
          title: 'Für den Unterricht konzipiert',
          text: '{brandName} ist ein pädagogisches Werkzeug, um zu verstehen, wie in der heutigen Zeit Informationen durch KI verarbeitet und aufbereitet werden. Es unterstützt das Lernen durch Quellenkritik im Bereich Leseverstehen und Medienkompetenz. Es ist keine Enzyklopädie und kein Ersatz für Wikipedia. Schülerinnen und Schüler lesen die KI-Texte selbstständig, vergleichen sie mit dem Original und beurteilen sie gemeinsam mit der Lehrperson.',
        },
      },
    },
  },
  goodToKnow: {
    title: 'Gut zu wissen',
    notWikipedia: {
      title: 'Kein Teil der Wikipedia',
      text: '{brandName} verwendet Wikipedia-Artikel, verändert diese jedoch nicht. Die KI-generierten Textbeispiele gelangen nicht in die Wikipedia. Die Schülerinnen und Schüler lernen, dass in der deutschsprachigen Wikipedia KI-generierte Texte nicht zugelassen sind.',
    },
    transparency: {
      title: 'Offen und nachvollziehbar',
      text: 'Der Quellcode ist einsehbar: {link}. Jede KI-generierte Textbearbeitung ist als solche gekennzeichnet und nennt den Originalartikel, die Versionsgeschichte sowie die Lizenz (CC BY-SA 4.0).',
      linkLabel: 'GitHub',
    },
    privacy: {
      title: 'Datenschutz',
      text: '{brandName} wird bei Infomaniak in der Schweiz gehostet. Mit dem KI-Anbieter (Google Gemini) kommuniziert nur unser Server: Er sendet den Artikeltext und die gestellte Frage, aber keine Angaben zu den Nutzerinnen und Nutzern.',
    },
    feedback: {
      title: 'Fehler gefunden?',
      text: 'Rückmeldungen aus der praktischen Anwendung im Unterricht und seitens der Wikipedia-Community fliessen in die Weiterentwicklung ein. Kontakt zur Fehlermeldung oder für Kritik: {link}',
      linkLabel: 'Kontaktangaben im Impressum',
    },
  },
};
