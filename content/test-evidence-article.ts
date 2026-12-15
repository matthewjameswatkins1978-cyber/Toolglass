import type { Article } from './articles';

export const testEvidenceArticle: Article = {
  slug: 'the-wrong-green-light',
  kicker: 'FEATURE / CODING AGENTS',
  title: 'The Wrong Green Light',
  subtitle: 'A dependency installed, a hash matched, and the code still couldn’t make a key.',
  summary: 'A coding agent’s dependency swap passed two sensible checks and failed a third. What did each test actually prove?',
  byline: 'Toolglass Editorial Desk',
  publishedDate: '15 December 2026',
  readingTime: '4 min read',
  thesis: '',
  intro: [
    'A replacement package went in without complaint. The lockfile showed the one the agent meant to install. A test hashed three letters and got the right answer. Then the code tried to make a key and fell over.',
    'Elliot Gardiner of Code Telemetry sent us that example when we asked what a coding agent ought to show its reviewer. It was a controlled demo, not a failure in somebody’s live service. The useful part is that the first checks weren’t silly. They answered real questions. Just not the one that was about to matter.',
  ],
  heroImage: {
    src: '/art/test-evidence/plate.svg',
    alt: 'Test panel with passing installation and hash lamps and a failed key exchange lamp.',
    caption: 'Two passes were real. Neither covered the third lamp.',
    kind: 'TOOLGLASS / TEST BENCH',
    width: 1200, height: 675,
  },
  sections: [
    {
      heading: 'Three checks, three claims', paragraphs: [],
      blocks: [
        { type: 'paragraph', text: 'The demo replayed a package-registry rejection locally, then installed a suggested replacement from public npm. The install check showed npm could assemble the new dependency tree. The dependency check showed it assembled the tree the agent intended. The hash test showed the library could still turn a known input into the expected fingerprint.' },
        { type: 'margin_note', marginLabel: 'WHAT IS KEY EXCHANGE?', text: 'Two parties can derive the same secret without sending that secret over the wire. Here the test tried to make a key with the browser-targeted library, then compare the secret with one computed by Node’s native implementation.' },
        { type: 'paragraph', text: 'The next test loaded code intended for browsers, but ran it under Node. It tried to generate keys, planning to compare the two implementations’ shared secrets. Key generation failed before there were any secrets to compare. The same tests passed on the original dependency, according to the control run in the PR.' },
      ],
    },
    {
      heading: 'The full suite did its job', paragraphs: [],
      pullQuote: 'A green tick is only as broad as the behaviour it exercised.',
      blocks: [
        { type: 'paragraph', text: 'This isn’t a story about an agent waving broken code through. The full test suite caught the failure before the pull request opened. The public PR preserves the broken revision as an exhibit, and GitHub Actions also recorded the failure. We checked the published test and run record; we did not rerun the experiment.' },
        { type: 'margin_note', marginLabel: 'WHAT WAS NOT TESTED?', text: 'Loading browser-targeted code under Node is useful. It is not an end-to-end test in Chrome or Safari. Likewise, the local registry replay does not prove anything about a live registry outage.' },
        { type: 'paragraph', text: 'It’s tempting to compress that record into “tested” or “not tested”. The interesting bit disappears either way. Two narrow checks passed, a third failed, and the failure was pinned to an operation a reviewer can name.' },
      ],
    },
    {
      heading: 'Ask for the claim, not the badge',
      paragraphs: [
        'I’d rather read three lines in an agent’s handoff than a glowing paragraph about validation: what I changed; what behaviour I exercised; what I still don’t know.',
        'That applies to a little magazine too. A build can package an article without proving the share image opens on the public site. For that, fetch the image from the URL a reader will actually use. The build result doesn’t become less valuable when you name its limits. It becomes easier to trust.',
      ],
    },
  ],
  sourcesHeading: 'The demo record',
  sourcesIntro: 'Gardiner supplied the example and is affiliated with Code Telemetry. These are the public demo artifacts, not evidence from an independent production incident.',
  sources: [
    {label:'Public pull request and control result',href:'https://github.com/CodeTelemetry/greenflagged-demo/pull/1'},
    {label:'Recorded checks before the pull request',href:'https://github.com/CodeTelemetry/greenflagged-demo/blob/9f3495a4fefd3578a83307a09c38a531c5f62605/evidence/agent-run.json'},
    {label:'Exact compatibility test',href:'https://github.com/CodeTelemetry/greenflagged-demo/blob/9f3495a4fefd3578a83307a09c38a531c5f62605/test/crypto.cjs'},
    {label:'GitHub Actions run',href:'https://github.com/CodeTelemetry/greenflagged-demo/actions/runs/48424694886'},
    {label:'Code Telemetry: More Confidence, Not More Code Review',href:'https://codetelemetry.com/blog/more-confidence-not-more-code-review'},
  ],
  relatedReading: [{title:'The Intelligence Is Not the Machine',href:'/articles/the-intelligence-is-not-the-machine/',description:'What belongs to the model, and what belongs to the machinery around it.'}],
};
