export default {
  claim: 'Ask. Check. Understand.',
  intro:
    'An educational tool for classroom use: an AI (large language model, or LLM) shortens, simplifies or summarizes texts. Wikipedia articles are used as examples. The AI also answers questions. Its outputs always refer back to the original text.',
  important: {
    label: 'Important note:',
    text: 'AI-generated texts may contain errors or inaccuracies. They are in no way a substitute for Wikipedia articles. Each article is preserved in its complete, up-to-date original version, including all sources and references.',
  },
  whatIs: {
    title: 'What {brandName} is – and what it isn’t',
    lead: 'The essentials in three steps. Click on a keyword to read more.',
    ask: {
      title: 'Ask.',
      teaser: 'Ask questions about a Wikipedia article – the AI shows where to find the answer.',
      cards: {
        questions: {
          title: 'Questions about the original article',
          text: 'In the chat, students ask questions about a Wikipedia article. The AI provides the original excerpt containing the answer. Each question links back to the original Wikipedia article.',
        },
        simplify: {
          title: 'Simplifying and shortening an article',
          text: 'The AI simplifies and shortens a Wikipedia article to suit a selected school level. Unlike a prompt submitted to a conventional AI platform, the source text is known and accessible with a single click. This makes it easy to analyse in the classroom how an AI works and what kinds of errors it can make.',
        },
      },
    },
    check: {
      title: 'Check.',
      teaser: 'Check every AI-generated text against the original article and its supporting sources.',
      cards: {
        notOriginal: {
          title: 'The AI-generated text is not the original',
          text: 'The simplification process inevitably leads to a loss of detail, turns certain statements into generalisations, may establish incorrect links between different elements, and can lead to inaccurate conclusions. The sources and references are taken from the original article. For all these reasons, the Wikipedia article selected for AI processing must always remain the authoritative reference.',
        },
        stillAi: {
          title: 'It is still AI',
          text: 'The Open Educational Resource (OER) {brandName} relies on Google’s language model (Gemini) in the background, which students also encounter in their everyday lives. This model may produce generalisations, adopt an inappropriate tone, or even add information that does not appear in the article. Furthermore, the same prompt will not necessarily produce exactly the same text twice.',
        },
        twoWindows: {
          title: 'Tip: display two windows side by side',
          text: 'The original article on the left and the AI-generated text on the right. This makes it easy to compare the differences and allows the whole class to see that even an AI relying exclusively on knowledge verified by humans requires its outputs to be critically reviewed and verified.',
        },
      },
    },
    understand: {
      title: 'Understand.',
      teaser: 'Learning to recognise the value of knowledge verified by humans.',
      cards: {
        classroom: {
          title: 'Bringing Wikipedia back into the classroom',
          text: '{brandName} aims to make Wikipedia a living part of school life again: a source of knowledge to which everyone can contribute in different ways. Every path through {brandName} leads back to the original article.',
        },
        designed: {
          title: 'Designed for classroom use',
          text: '{brandName} is an educational tool that helps students understand how information is processed and presented by AI today. It supports learning through critical source evaluation, developing reading comprehension and media literacy skills. It is neither an encyclopaedia nor a replacement for Wikipedia. Students read the AI-generated texts independently, compare them with the original article, and assess them together with their teacher.',
        },
      },
    },
  },
  goodToKnow: {
    title: 'Good to know',
    notWikipedia: {
      title: '{brandName}: a project separate from Wikipedia',
      text: '{brandName} uses Wikipedia articles but does not modify them. The AI-generated text examples are not incorporated into Wikipedia. Students learn that AI-generated texts are not permitted on the German-language edition of Wikipedia.',
    },
    transparency: {
      title: 'Transparency and traceability',
      text: 'The source code is available for inspection: {link}. Each AI-generated text adaptation is clearly labelled as such and identifies the original article, its revision history and the licence (CC BY-SA 4.0).',
      linkLabel: 'GitHub',
    },
    privacy: {
      title: 'Data protection',
      text: '{brandName} is hosted by Infomaniak in Switzerland. Only our server communicates with the AI provider (Google Gemini), sending it the article text and the question asked, but no user information.',
    },
    feedback: {
      title: 'Have you spotted an error?',
      text: 'Feedback from classroom use, as well as feedback from the Wikipedia community, contributes to the project’s ongoing development. To report an error or share your comments, please contact us: {link}',
      linkLabel: 'contact details in the imprint',
    },
  },
};
