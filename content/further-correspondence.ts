// Editorially approved records only; never paste private email or unapproved excerpts here.
type Inline = string | { strong: string };
export type CorrespondenceEntry = {
  id: string;
  date: string;
  title: string;
  byline: string;
  reader: { treatment: 'paraphrase' | 'approved-excerpt'; text: string };
  report: readonly (readonly Inline[])[];
  credit: { lead: string; name: string; affiliation: string; affiliationRole?: string; website?: string; after?: string };
};

export const furtherCorrespondence: Record<string, readonly CorrespondenceEntry[] | undefined> = {
  'the-intelligence-is-not-the-machine': [
    {
      id: 'who-has-the-next-move',
      date: '2026-12-16',
      title: 'Who’s got the next move?',
      byline: 'By the Toolglass Editorial Desk',
      reader: { treatment: 'paraphrase', text: "Tadeush Muratov wrote in after our piece on blackboard systems with a good question: if two agents share a notebook and all the facts are right, do they still need to be told whose turn it is to do the work?" },
      report: [
        [
          "His test took us to a fictional gym. A member wants to know whether a class credit lasts 30 days or 60. Sales and Marketing both have the policy. It’s 30 days. The tricky part, such as it is, is getting ",
          {
            "strong": "one"
          },
          " FAQ answer."
        ],
        [
          "When we let the agents take turns, Marketing wrote the answer and Sales could see there was nothing left to do. So we tried giving both agents the same view of the notebook, before either could see the other’s draft. Now we had two correct answers to one question. That happened in all three runs."
        ],
        [
          "Tad’s fuller handoff stopped the duplication in all three runs. Then we stripped it back to one line, ",
          {
            "strong": "Next owner: Marketing"
          },
          ", and tried three more times. Each time Marketing wrote the answer and Sales left it alone. That’s a small test, but I like what it shows. An accurate notebook can tell you when your gym credit expires. It can’t, by itself, tell you whose job it is to write that down."
        ]
      ],
      credit: {
        lead: 'Experiment designed by',
        name: 'Tadeush Muratov',
        affiliation: 'RAI',
        affiliationRole: 'founder of',
        website: 'https://rai-bot.com/',
        after: 'Toolglass ran the tests and wrote this account.',
      },
    },
  ],
};
