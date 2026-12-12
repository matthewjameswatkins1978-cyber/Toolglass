# The Tyranny of Being Understood

Status: FINISHING  
Owner: Pip  
Slug: the-tyranny-of-being-understood  
Byline: Lucy and Matthew Watkins (proposed; confirm at finishing)  
Evidence: DESK-RESEARCHED / NO INDEPENDENT MODEL TESTS OR INTERVIEWS  
Remaining: Confirm the proposed joint byline; a fluent-speaker read is welcome if available. Then integrate as a feature, placing The Listening Press beside the opening on desktop and near the top on mobile. No independent app test or interview was done.

---

*Artificial intelligence, minority languages and the quiet pressure to speak differently.*

A computer in Bangor has discovered the straight bin.

It is not a new development in municipal waste management. It is the unfortunate English translation of *syth bin*, a perfectly ordinary Welsh expression for doing something immediately. The computer has correctly recognised the words. What it has failed to recognise is the life those words have acquired in the company of other people.

In October 2026, [Bangor University's language technology researchers described this particular difficulty](https://techiaith.cymru/2026/10/29/syth-bin-straight-bin-why-spoken-welsh-has-the-edge-over-the-machine/index.html) in their Live Transcriber. It is an amusing error, but the engineering behind it is rather beautiful. Two compact models can transcribe and translate Welsh speech on an ordinary computer without sending the conversation to a remote server. Their two model files add up to 141 MB, not counting the rest of the app.

One model listens. The other translates. Their difficulty is that they have attended rather different schools.

**From Bangor's listening desk**

| Step | Result |
| --- | --- |
| What the recogniser heard | *syth bin* |
| What the translator wrote | “straight bin” |
| What it means | “at once” |

[Bangor's reported example](https://techiaith.cymru/2026/10/29/syth-bin-straight-bin-why-spoken-welsh-has-the-edge-over-the-machine/index.html); Toolglass did not rerun it.

## The language in the books

A speech recogniser needs examples of how people sound. A translation system needs examples of how meanings travel between languages. Bangor's translation model was trained on 11.8 million pairs of sentences, predominantly formal written material. The corresponding wealth of translated, spontaneous Welsh conversation simply isn't available.

The result is a peculiar division of knowledge. An expression can be familiar to the listening machine and entirely unfamiliar to its translating colleague. The two models are separated not merely by an interface, but by the kinds of human activity that produced their training data.

Books, official documents and conversation serve different purposes. A book can be wonderfully colloquial, of course, and conversation can be very formal. But a digital collection is not automatically a representative sample of either. Bilingual institutional paperwork is unusually easy to obtain because someone has already done the translating. A conversation between friends is rarely accompanied by an approved English edition.

Bangor's approach to this mismatch is worth noticing. The team distinguishes between the transcript of what was actually spoken and the form prepared for the translator. Normalisation can help the second model without requiring the original speaker's words to disappear. It is a modest design choice with surprisingly large implications.

There is a further complication familiar to anyone who has spent time around bilingual speakers: languages do not politely wait for one another to finish. A sentence may borrow a word, an expression or an entire clause from another language. A recogniser with a restricted vocabulary can be left inventing a plausible-sounding Welsh substitute for an English word it has never encountered.

Human beings have been coping with this sort of linguistic untidiness for centuries. It is rather a lot to ask of a computer. But what an interesting thing to ask.

## The Cornish conversation

At Sheffield, researcher Chris Bartley has been investigating how speech technology can be built for languages with very little prepared training material.

Among his ingenious approaches is using recordings from spoken dictionaries to start building recognisers, then using those recognisers to help align longer recordings with written transcriptions. Much of the work is deliberately designed to be achievable with ordinary processors rather than enormous computing budgets.

[Bartley reports](https://chris-sj-bartley.github.io/research/) that one Cornish system's word error rate was below eight per cent on read speech and over seventy per cent on one spontaneous interview. The comparison comes from his research notes, not a published evaluation of these two figures.

Word error rate is an edit-distance measure between a reference transcript and a machine transcript, not a measure of how much a listener understood. Nor should one experiment be mistaken for a verdict on every Cornish recogniser. Nevertheless, the contrast is instructive. A machine capable of following a carefully read passage may be quite inadequate when confronted with the same language in spontaneous use. These recordings differ in more than whether the speech was rehearsed, so the comparison does not isolate a single cause.

The [Standard Written Form of Cornish](https://www.cornishdictionary.org.uk/help?locale=en) also accommodates linguistic variation, including Middle and Late Cornish forms. The question for model builders is how to preserve this flexibility rather than accidentally making one variant the only convenient one. That is a question to investigate, not a claim that Cornish AI has already eliminated either form.

## Equal amounts, unequal ears

Irish offers another complication. In [research presented at Interspeech in 2023](https://www.isca-archive.org/interspeech_2023/lonergan23_interspeech.html), Liam Lonergan and colleagues explored how the proportions of training data from Ulster, Connacht and Munster affected speech recognition. Even with balanced representation, recognition quality differed between dialects, with Ulster performing less well than the others.

A neat spreadsheet of equal quantities, it turns out, is not the same as a machine that listens equally well. The acoustic features, vocabulary, available speakers and relationship between training and evaluation all matter. It is a fascinating problem for engineering and linguistics alike.

There is a related caution about written material. The [2020 disclosure of widespread inaccuracies in Scots Wikipedia](https://meta.wikimedia.org/wiki/Requests_for_comment/Large_scale_language_inaccuracies_on_the_Scots_Wikipedia) illustrates how misleading the apparent abundance of digital text can be. We cannot assume that any particular AI system was trained on those inaccurate entries. The episode nevertheless suggests a good question: how does a model builder establish whether a scarce collection faithfully represents the language it claims to contain?

Scots is not Scottish Gaelic, and Irish, Cornish, Welsh and Manx each have their own histories and technical needs. The similarities are worth exploring without treating their communities as interchangeable.

## Opening the well

There is a happier side to all this. At Edinburgh, the Gaelic Algorithmic Research Group's [Opening the Well initiative](https://gaelic.ed.ac.uk/news/opening-the-well) involves speakers in transcribing Scottish Gaelic oral history and traditional narratives. Speech technology can help turn recordings that are difficult to search into material that learners and researchers can actually find and use.

[Bartley's Manx work](https://chris-sj-bartley.github.io/research/) follows a complementary route. More than 300 hours of existing audio were gathered, and an initial 18-hour aligned corpus was produced. Manx is spoken on the Isle of Man, a Crown Dependency outside the UK, but the engineering problems are close cousins of those found in Britain and Ireland.

These projects suggest that artificial intelligence can expand a culture's digital vocabulary rather than narrow it. A language need not be represented solely by its most readily available documents. It can be represented by its stories, jokes, broadcasts, conversations and the voices of people who have never published a book.

That possibility is worth being excited about.

## The convenience of conformity

Imagine using a voice-controlled computer that responds more reliably when you abandon your local expressions. You need not have been instructed to change your speech. You need only have been inconvenienced sufficiently often.

The same pressures might affect writing assistants that flatten regional vocabulary or translation tools that consistently choose one variety over another. In time, if machine-generated material becomes a substantial part of later training collections, the forms the machines favour might become more prevalent in the material from which their successors learn.

This is a plausible feedback mechanism, not an established prediction about the future of these languages. The evidence above demonstrates differences in recognition and translation, not that AI has already caused a population to abandon its dialect. And standardisation predates computers by centuries; shared written conventions can be extremely useful.

What makes this moment interesting is that the machinery of language is becoming something we interact with every day. An engineering decision about what counts as a successful transcript may have consequences beyond the engineering department.

There is no need to find a villain here. The people building these systems are often precisely the people working hardest to make their languages usable in the digital world.

Perhaps the real measure of a successful language technology is not how effectively it persuades us to speak a common language, but how much less effort we have to expend pretending that we already do.

The most delightful outcome would be a machine that learns to understand us, syth bin, without requiring us to become a little more like the books.

---

## Sources and finishing notes (not article copy)

- Bangor, 29 Oct 2026: [Syth bin, “straight bin”](https://techiaith.cymru/2026/10/29/syth-bin-straight-bin-why-spoken-welsh-has-the-edge-over-the-machine/index.html). Primary source for the example, architecture, data and limitations.
- [Bangor Transcription Bank](https://techiaith.cymru/transcription-bank/index.html); [Transcriber](https://techiaith.cymru/index.html-p-1587-and-lang%3Den.html).
- Chris Bartley: [Research overview](https://chris-sj-bartley.github.io/research/). The Cornish read/spontaneous comparison is researcher-reported ongoing work, not a completed peer-reviewed population study. Check paper status before publication.
- [Cornish Dictionary help](https://www.cornishdictionary.org.uk/help?locale=en).
- Lonergan et al., 2023: [Towards dialect-inclusive recognition in a low-resource language](https://www.isca-archive.org/interspeech_2023/lonergan23_interspeech.html).
- [Scots Wikipedia reporting, 26 Aug 2020](https://www.theguardian.com/uk-news/2020/aug/26/shock-an-aw-us-teenager-wrote-huge-slice-of-scots-wikipedia).
- [Gaelic Algorithmic Research Group](https://blogs.ed.ac.uk/garg/); [Opening the Well](https://gaelic.ed.ac.uk/news/opening-the-well).
- [Sheffield profile of Bartley's Manx work](https://sheffield.ac.uk/cs/news/school-computer-science-phd-student-preserving-manx-language-use-artificial-intelligence).

Artwork: [The Listening Press](assets/the-listening-press.svg), original code-drawn SVG by Pip for Toolglass. Suggested alt text: “Uneven Welsh letterpress tiles pass through a listening machine; one paper strip preserves the words and a second shows the literal English mistranslation.” The illustrated waveform is schematic, not a recording. Keep the reported example in accessible text, too.
