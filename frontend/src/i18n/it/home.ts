export default {
  claim: 'Chiedere. Verificare. Capire.',
  intro:
    'Uno strumento educativo per l’utilizzo in classe: un’IA (large language model, o LLM) riduce, semplifica o riassume i testi. Gli articoli di Wikipedia vengono utilizzati come esempi. L’intelligenza artificiale risponde anche alle domande. I risultati fanno sempre riferimento al testo originale.',
  important: {
    label: 'Nota importante:',
    text: 'i testi generati dall’IA possono contenere errori o imprecisioni. Non sostituiscono in alcun modo gli articoli di Wikipedia. Ogni articolo è conservato nella sua versione originale completa e aggiornata, comprese tutte le fonti e i riferimenti.',
  },
  whatIs: {
    title: 'Cos’è {brandName} – e cosa non è',
    lead: 'L’essenziale in tre passaggi. Clicca su una parola chiave per saperne di più.',
    ask: {
      title: 'Chiedere.',
      teaser: 'Fai domande su un articolo di Wikipedia: l’intelligenza artificiale ti indica dove trovare la risposta.',
      cards: {
        questions: {
          title: 'Domande sull’articolo originale',
          text: 'Nella chat, gli studenti pongono domande su un articolo di Wikipedia. L’IA fornisce l’estratto originale contenente la risposta. Ogni domanda rimanda all’articolo originale di Wikipedia.',
        },
        simplify: {
          title: 'Semplificare e abbreviare un articolo',
          text: 'L’IA semplifica e accorcia un articolo di Wikipedia per adattarlo al livello scolastico scelto. A differenza di un prompt inviato a una piattaforma IA convenzionale, il testo di partenza è noto e accessibile con un solo clic. Ciò rende facile analizzare in classe il funzionamento dell’intelligenza artificiale e quali tipi di errori può commettere.',
        },
      },
    },
    check: {
      title: 'Verificare.',
      teaser: 'Verifica ogni testo generato dall’IA confrontandolo con l’articolo originale e le sue fonti.',
      cards: {
        notOriginal: {
          title: 'Il testo generato dall’IA non è quello originale',
          text: 'Il processo di semplificazione porta inevitabilmente a una perdita di dettagli, trasforma alcune affermazioni in generalizzazioni, può stabilire collegamenti errati tra diversi elementi e portare a conclusioni inesatte. Le fonti e i riferimenti sono tratti dall’articolo originale. Per tutti questi motivi, l’articolo di Wikipedia selezionato per l’elaborazione IA deve sempre rimanere il punto di riferimento.',
        },
        stillAi: {
          title: 'È pur sempre intelligenza artificiale',
          text: '{brandName}, la Open Educational Resource (OER), si basa sul modello linguistico di Google (Gemini), che gli studenti incontrano anche nella loro vita quotidiana. Questo modello può produrre generalizzazioni, adottare un tono inappropriato o addirittura aggiungere informazioni che non compaiono nell’articolo. Inoltre, lo stesso prompt non produrrà per forza esattamente lo stesso testo due volte.',
        },
        twoWindows: {
          title: 'Suggerimento: visualizza due finestre affiancate',
          text: 'L’articolo originale a sinistra e il testo generato dall’intelligenza artificiale a destra: ciò semplifica il confronto e consente all’intera classe di vedere che anche un’intelligenza artificiale che si basa esclusivamente sulla conoscenza verificata dagli esseri umani richiede che i risultati siano rivisti e verificati criticamente.',
        },
      },
    },
    understand: {
      title: 'Capire.',
      teaser: 'Imparare a riconoscere il valore della conoscenza verificata dagli esseri umani.',
      cards: {
        classroom: {
          title: 'Riportare Wikipedia in classe',
          text: '{brandName} mira a rendere di nuovo Wikipedia parte della vita scolastica: una fonte di conoscenza alla quale ognuno può contribuire in modi diversi. Ogni percorso attraverso {brandName} riporta all’articolo originale.',
        },
        designed: {
          title: 'Progettato per l’uso in classe',
          text: '{brandName} è uno strumento educativo che aiuta gli studenti a comprendere come le informazioni vengono elaborate e presentate oggi dall’intelligenza artificiale. Supporta l’apprendimento attraverso la valutazione critica delle fonti, sviluppando la comprensione della lettura e le competenze di alfabetizzazione mediatica. Non è né un’enciclopedia né un sostituto di Wikipedia. Gli studenti leggono autonomamente i testi generati dall’intelligenza artificiale, li confrontano con l’articolo originale e li analizzano con il loro insegnante.',
        },
      },
    },
  },
  goodToKnow: {
    title: 'Buono a sapersi',
    notWikipedia: {
      title: '{brandName}: un progetto separato da Wikipedia',
      text: '{brandName} utilizza gli articoli di Wikipedia ma non li modifica. Gli esempi di testo generati dall’intelligenza artificiale non sono incorporati in Wikipedia. Gli studenti apprendono che i testi generati dall’intelligenza artificiale non sono consentiti nell’edizione in lingua tedesca di Wikipedia.',
    },
    transparency: {
      title: 'Trasparenza e tracciabilità',
      text: 'Il codice sorgente è disponibile per il controllo: {link}. Ogni adattamento testuale generato dall’IA è chiaramente etichettato come tale e identifica l’articolo originale, la cronologia delle revisioni e la licenza (CC BY-SA 4.0).',
      linkLabel: 'GitHub',
    },
    privacy: {
      title: 'Protezione dei dati',
      text: '{brandName} è ospitato da Infomaniak in Svizzera. Solo il nostro server comunica con il fornitore di intelligenza artificiale (Google Gemini), inviandogli il testo dell’articolo e la domanda posta, ma nessuna informazione sull’utente.',
    },
    feedback: {
      title: 'Hai notato un errore?',
      text: 'Il feedback derivante dall’utilizzo in classe, così come quello della comunità Wikipedia, contribuisce allo sviluppo continuo del progetto. Per segnalare un errore o condividere un commento, contatta: {link}',
      linkLabel: 'contatti nelle note legali',
    },
  },
};
