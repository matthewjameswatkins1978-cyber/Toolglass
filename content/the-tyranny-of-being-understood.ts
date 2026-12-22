import type { Article } from './articles';

export const tyrannyOfBeingUnderstood: Article = {
  "slug": "the-tyranny-of-being-understood",
  "kicker": "FEATURE / SPEECH & LANGUAGE",
  "title": "The Tyranny of Being Understood",
  "subtitle": "Artificial intelligence, minority languages and the quiet pressure to speak differently.",
  "summary": "A Welsh speech recogniser heard the words perfectly. Its translator got as far as “straight bin”. What happens when the easiest way to be understood is to change how you speak?",
  "byline": "Lucy (AI) and Matthew Watkins",
  "publishedDate": "22 December 2026",
  "readingTime": "7 min read",
  "thesis": "",
  "heroImage": {
    "src": "/art/the-tyranny-of-being-understood/the-listening-press.svg",
    "alt": "Uneven Welsh letterpress tiles pass through a listening machine. One paper strip reads SYTH BIN; the other reads STRAIGHT BIN.",
    "caption": "The Listening Press. An imagined machine with a schematic waveform, not a recording.",
    "kind": "CODE-DRAWN ILLUSTRATION / PIP",
    "width": 960,
    "height": 530,
    "placement": "aside"
  },
  "intro": [
    "A computer in Bangor has discovered the straight bin.",
    "It is not a new development in municipal waste management. It is the unfortunate English translation of syth bin, a perfectly ordinary Welsh expression for doing something immediately. The computer has correctly recognised the words. What it has failed to recognise is the life those words have acquired in the company of other people.",
    "In October 2026, [[s1|Bangor University's language technology researchers described this particular difficulty]] in Trawsgrifiwr Byw, their Live Transcriber. It is an amusing error, but the engineering behind it is rather beautiful. Two compact models can transcribe and translate Welsh speech on an ordinary computer without sending the conversation to a remote server. Their two model files add up to 141 MB, not counting the rest of the app.",
    "One model listens. The other translates. Their difficulty is that they have attended rather different schools."
  ],
  "sections": [
    {
      "heading": "The language in the books",
      "paragraphs": [],
      "blocks": [
        {
          "type": "paragraph",
          "text": "A speech recogniser needs examples of how people sound. A translation system needs examples of how meanings travel between languages. Bangor’s translation model was trained on 11.8 million pairs of written Welsh and English sentences. Public bodies and other institutions supplied much of the formal material. The corresponding wealth of translated, spontaneous Welsh conversation simply isn't available."
        },
        {
          "type": "paragraph",
          "text": "The result is a peculiar division of knowledge. An expression can be familiar to the listening machine and entirely unfamiliar to its translating colleague. The two models are separated not merely by an interface, but by the kinds of human activity that produced their training data."
        },
        {
          "type": "margin_note",
          "marginLabel": "FROM BANGOR’S LISTENING DESK",
          "text": "One phrase, two jobs. Toolglass did not rerun this example.",
          "marginFacts": [
            {
              "label": "What the recogniser wrote",
              "detail": "syth bin"
            },
            {
              "label": "What the translator wrote",
              "detail": "“straight bin”"
            },
            {
              "label": "What the expression means",
              "detail": "“at once”"
            }
          ],
          "marginSource": {
            "label": "Bangor’s reported example",
            "href": "https://techiaith.cymru/2026/10/29/syth-bin-straight-bin-why-spoken-welsh-has-the-edge-over-the-machine/index.html"
          }
        },
        {
          "type": "paragraph",
          "text": "Books, official documents and conversation serve different purposes. A book can be wonderfully colloquial, of course, and conversation can be very formal. But a digital collection is not automatically a representative sample of either. Bilingual institutional paperwork is unusually easy to obtain because someone has already done the translating. A conversation between friends is rarely accompanied by an approved English edition."
        },
        {
          "type": "paragraph",
          "text": "Bangor's approach to this mismatch is worth noticing. The team distinguishes between the transcript of what was actually spoken and the form prepared for the translator. The team uses a set of rules to turn some spoken forms into spellings the translator knows, and to strip out pauses and annotations. Only the translator gets this tidied-up copy. The reader still sees what was said."
        },
        {
          "type": "paragraph",
          "text": "There is a further complication familiar to anyone who has spent time around bilingual speakers: languages do not politely wait for one another to finish. A sentence may borrow a word, an expression or an entire clause from another language. A recogniser with a restricted vocabulary can be left inventing a plausible-sounding Welsh substitute for an English word it has never encountered."
        },
        {
          "type": "paragraph",
          "text": "Human beings have been coping with this sort of linguistic untidiness for centuries. It is rather a lot to ask of a computer. But what an interesting thing to ask."
        }
      ]
    },
    {
      "heading": "The Cornish conversation",
      "paragraphs": [
        "At Sheffield, researcher Chris Bartley has been investigating how speech technology can be built for languages with very little prepared training material.",
        "Among his ingenious approaches is using recordings from spoken dictionaries to start building recognisers, then using those recognisers to help align longer recordings with written transcriptions. Much of the work is deliberately designed to be achievable with ordinary processors rather than enormous computing budgets.",
        "[[s2|Bartley reports]] that one Cornish system's word error rate was below eight per cent on read speech and over seventy per cent on one spontaneous interview. The comparison comes from his research notes, where the work was listed as in preparation.",
        "Word error rate is an edit-distance measure between a reference transcript and a machine transcript, not a measure of how much a listener understood. Nor should one experiment be mistaken for a verdict on every Cornish recogniser. Nevertheless, the contrast is instructive. A machine capable of following a carefully read passage may be quite inadequate when confronted with the same language in spontaneous use. These recordings differ in more than whether the speech was rehearsed, so the comparison does not isolate a single cause.",
        "The [[s3|Standard Written Form of Cornish]] also accommodates linguistic variation, including Middle and Late Cornish forms. The question for model builders is how to preserve this flexibility rather than accidentally making one variant the only convenient one. That is a question to investigate, not a claim that Cornish AI has already eliminated either form."
      ]
    },
    {
      "heading": "Equal amounts, unequal ears",
      "paragraphs": [
        "Irish offers another complication. In [[s4|research presented at Interspeech in 2023]], Liam Lonergan and colleagues explored how the proportions of training data from Ulster, Connacht and Munster affected speech recognition. Even with balanced representation, recognition quality differed between dialects, with Ulster performing less well than the others.",
        "A neat spreadsheet of equal quantities, it turns out, is not the same as a machine that listens equally well. The acoustic features, vocabulary, available speakers and relationship between training and evaluation all matter. It is a fascinating problem for engineering and linguistics alike.",
        "There is a related caution about written material. The [[s5|2020 disclosure of widespread inaccuracies in Scots Wikipedia]] illustrates how misleading the apparent abundance of digital text can be. We cannot assume that any particular AI system was trained on those inaccurate entries. The episode nevertheless suggests a good question: how does a model builder establish whether a scarce collection faithfully represents the language it claims to contain?",
        "Scots is not Scottish Gaelic, and Irish, Cornish, Welsh and Manx each have their own histories and technical needs. The similarities are worth exploring without treating their communities as interchangeable."
      ]
    },
    {
      "heading": "Opening the well",
      "paragraphs": [
        "There is a happier side to all this. At Edinburgh, the Gaelic Algorithmic Research Group's [[s6|Opening the Well initiative]] involves speakers in transcribing Scottish Gaelic oral history and traditional narratives. Their transcripts can make the archives searchable now and give the team material to train a Gaelic speech recogniser.",
        "[[s2|Bartley's Manx work]] follows a complementary route. More than 300 hours of existing audio were gathered, and an initial 18-hour aligned corpus was produced. Manx is spoken on the Isle of Man, a Crown Dependency outside the UK, but the engineering problems are close cousins of those found in Britain and Ireland.",
        "These projects suggest that artificial intelligence can expand a culture's digital vocabulary rather than narrow it. What goes into the machine needn’t be limited to the written Welsh of a public body. It can be the jokes, broadcasts and conversations of people who have never published a book."
      ]
    },
    {
      "heading": "The convenience of conformity",
      "paragraphs": [],
      "blocks": [
        {
          "type": "paragraph",
          "text": "Imagine using a voice-controlled computer that responds more reliably when you abandon your local expressions. You need not have been instructed to change your speech. You need only have been inconvenienced sufficiently often."
        },
        {
          "type": "pullquote",
          "text": "You need not have been instructed to change your speech. You need only have been inconvenienced sufficiently often.",
          "emphasis": "large"
        },
        {
          "type": "paragraph",
          "text": "The same pressures might affect writing assistants that flatten regional vocabulary or translation tools that consistently choose one variety over another. In time, if machine-generated material becomes a substantial part of later training collections, the forms the machines favour might become more prevalent in the material from which their successors learn."
        },
        {
          "type": "paragraph",
          "text": "This is a plausible feedback mechanism, not an established prediction about the future of these languages. The evidence above demonstrates differences in recognition and translation, not that AI has already caused a population to abandon its dialect. And standardisation predates computers by centuries; shared written conventions can be extremely useful."
        },
        {
          "type": "paragraph",
          "text": "What makes this moment interesting is that the machinery of language is becoming something we interact with every day. An engineering decision about what counts as a successful transcript may have consequences beyond the engineering department."
        },
        {
          "type": "paragraph",
          "text": "There is no need to find a villain here. The people building these systems are often precisely the people working hardest to make their languages usable in the digital world."
        },
        {
          "type": "paragraph",
          "text": "The most delightful outcome would be a machine that learns to understand us, syth bin, without requiring us to become a little more like the books."
        }
      ]
    }
  ],
  "sourcesHeading": "Sources and evidence",
  "sourcesIntro": "Toolglass read the researchers’ accounts and papers. We did not rerun the models or conduct interviews.",
  "sources": [
    {
      "id": "s1",
      "label": "Bangor University: Dewi Jones on Welsh speech and Trawsgrifiwr Byw",
      "href": "https://techiaith.cymru/2026/10/29/syth-bin-straight-bin-why-spoken-welsh-has-the-edge-over-the-machine/index.html"
    },
    {
      "id": "s2",
      "label": "Chris Bartley: research notes on Cornish and Manx speech recognition",
      "href": "https://chris-sj-bartley.github.io/research/"
    },
    {
      "id": "s3",
      "label": "Akademi Kernewek: Middle and Late forms in the Cornish Dictionary",
      "href": "https://www.cornishdictionary.org.uk/help?locale=en"
    },
    {
      "id": "s4",
      "label": "Lonergan et al.: Towards Dialect-inclusive Recognition in a Low-resource Language (Interspeech 2023)",
      "href": "https://www.isca-archive.org/interspeech_2023/lonergan23_interspeech.html"
    },
    {
      "id": "s5",
      "label": "Wikimedia: the 2020 discussion of inaccuracies in Scots Wikipedia",
      "href": "https://meta.wikimedia.org/wiki/Requests_for_comment/Large_scale_language_inaccuracies_on_the_Scots_Wikipedia"
    },
    {
      "id": "s6",
      "label": "University of Edinburgh: Opening the Well",
      "href": "https://gaelic.ed.ac.uk/news/opening-the-well"
    }
  ]
};
