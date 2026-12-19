export const copy = {
  "meta": {
    "slug": "the-intelligence-is-not-the-machine",
    "kicker": "FEATURE / THE ARCHITECTURE OF INTELLIGENCE",
    "title": "The Intelligence Is Not the Machine",
    "subtitle": "From the blackboard systems of the 1970s to today's autonomous coding agents, the machinery surrounding the mind is turning out to be every bit as interesting as the mind itself.",
    "summary": "When an AI agent fails, which part of the machine has actually failed? From 1970s blackboard architectures to today’s coding teams, we examine the machinery surrounding the mind.",
    "byline": "Toolglass Editorial Desk",
    "publishedDate": "13 December 2026",
    "readingTime": "10 min read",
    "thesis": "",
    "intro": [
      "There is something wonderfully absurd about watching an artificial intelligence capable of explaining quantum mechanics repeatedly fail to open a file.",
      "Two coding agents can make an equally good mess of something less grand. In this invented example, a lead hands a worker a database repair. The worker says it’s done. Local tests pass. The integration fails.",
      "Was the worker careless? Did it have the right schema? Could it run the integration test, and did anyone say it had to? Those are different questions, though they look much the same from a chat window with ‘done’ at the bottom.",
      "A conversation about a mixed-model team prompted this example. We didn’t see the logs and can’t diagnose that incident. This invented repair lets us follow the evidence we’d want to see."
    ],
    "heroImage": {
      "src": "/art/intelligence/01-anatomy.svg",
      "alt": "A circular reasoning mechanism connects to execution, continuity, coordination and governance inside an environmental boundary.",
      "caption": "Five engineering concerns, one surrounding world. A conceptual illustration, not a standard architecture diagram.",
      "kind": "PLATE 01 / THE ANATOMY OF A WORKING INTELLIGENCE",
      "width": 1200,
      "height": 750
    },
    "notes": [
      [
        "Type",
        "Researched feature / editorial synthesis"
      ],
      [
        "Series",
        "The Architecture of Intelligence"
      ],
      [
        "Evidence",
        "Research and engineering accounts, not a hands-on model comparison"
      ]
    ],
    "relatedReading": [
      {
        "title": "When AI Work Needs a Place to Live",
        "href": "/articles/when-ai-work-needs-a-place-to-live/",
        "description": "What keeps an agent’s commitments visible after a session ends?"
      },
      {
        "title": "The Anvil: What If AI Didn't Have to Use Computers the Way We Do?",
        "href": "/articles/the-anvil-ai-native-computer/",
        "description": "A one-kilobyte machine that makes actions and outcomes explicit."
      },
      {
        "title": "The Bat Needs a Collar",
        "href": "/articles/the-bat-needs-a-collar/",
        "description": "A closer look at permission and verification in AI testing."
      }
    ]
  },
  "sections": [
    {
      "heading": "The mind and its instruments",
      "blocks": [
        {
          "kind": "prose",
          "text": "Start with the test the worker didn’t run. Did it ask for the wrong command, or have no way to call the right one? The first points to the model’s decision. The second sends us looking for the harness: the software that receives an action from the model and makes it happen, or refuses it."
        },
        {
          "kind": "sidebar",
          "text": "anatomy"
        },
        {
          "kind": "prose",
          "text": "The model supplies the flexible reasoning: interpreting the objective, choosing an approach, responding to evidence and producing proposed actions. Models differ in how well they do those things. We should not pretend that every failure is a problem with infrastructure. Sometimes the model simply makes a poor decision."
        },
        {
          "kind": "prose",
          "text": "The harness supplies the machinery of agency. It constructs the input, exposes tools, validates and routes proposed actions, reports results and decides when another inference is required. Permissions, retries, timeouts and context management may all live here. The model can request that a file be opened; the harness ordinarily arranges for the request to be executed."
        },
        {
          "kind": "prose",
          "text": "In 2022, ReAct showed why it helps to alternate reasoning with action and observation. [3] A test failure gives the agent something it can change its mind about. An integration command it can’t run gives it nothing."
        },
        {
          "kind": "prose",
          "text": "A surprisingly substantial amount of apparent intelligence can therefore be manufactured through better interface design. In 2024, the SWE-agent researchers showed that a purpose-built agent-computer interface improved automated software engineering on their evaluation. [4] OpenAI's 2026 account of harness engineering describes making a repository easier for agents to understand, navigate and verify. Anthropic has reported gains from arranging long-running work around recoverable state and small, testable increments. [5, 6]"
        },
        {
          "kind": "prose",
          "text": "These are different kinds of evidence: an academic experiment and accounts of engineering practice. None establishes a universally best harness. All make a compelling case for examining what surrounds the model."
        },
        {
          "kind": "prose",
          "text": "There is another wrinkle. A harness may compensate for one model's weaknesses while obstructing another's strengths. In March 2026, Anthropic described revisiting the scaffolding it had built for long-running application development as model capabilities changed. [7] Yesterday's useful intervention can become today's unnecessary ceremony."
        }
      ]
    },
    {
      "heading": "The improbable filing cabinet",
      "blocks": [
        {
          "kind": "plate",
          "text": "02-memory.svg"
        },
        {
          "kind": "prose",
          "text": "Go back a step. The lead sent an old schema. The worker could remember every instruction and still be working on the wrong database. The handoff needs to say where the schema came from, when it was checked and whether the next agent ought to look again."
        },
        {
          "kind": "prose",
          "text": "A model's trained parameters are not the same as the information in its current context, and neither is the same as a durable record of what it did yesterday."
        },
        {
          "kind": "prose",
          "text": "In 2023, MemGPT explored a system that moves information between different memory tiers, borrowing an idea from operating systems. [8] The following year, *Lost in the Middle* demonstrated that relevant information could become harder for tested language models to use when buried in long inputs. [9]"
        },
        {
          "kind": "prose",
          "text": "Capacity is not the same as effective recall. A vast context window can contain a perfectly good answer that the machine never makes use of."
        },
        {
          "kind": "sidebar",
          "text": "memory"
        },
        {
          "kind": "prose",
          "text": "A useful memory system needs to preserve not only facts and conversations but decisions, unfinished obligations and the evidence behind them. Yesterday's valid database address may be obsolete today. A speculative suggestion must not quietly mature into an established fact merely because it was stored."
        },
        {
          "kind": "prose",
          "text": "And memory is not necessarily learning in the training sense. A system that records a successful repair and retrieves it next week may behave more competently without a single model parameter having changed. That is a powerful and comparatively accessible form of improvement."
        },
        {
          "kind": "prose",
          "text": "Without provenance, selection and a mechanism for updating knowledge, an agent that remembers everything has essentially reinvented the attic."
        }
      ]
    },
    {
      "heading": "The committee of excellent brains",
      "blocks": [
        {
          "kind": "plate",
          "text": "03-blackboard.svg"
        },
        {
          "kind": "prose",
          "text": "Now read the handoff. Did ‘done’ mean the patch existed, that local tests passed, or that the lead could integrate it? In our example the two agents read the same word and stop at different places."
        },
        {
          "kind": "prose",
          "text": "Hearsay-II used a blackboard to let independent speech-recognition programs leave tentative readings for others to build on. Some process still had to decide which contribution to use. [1] Soar likewise put problem-solving in an architecture of cooperating mechanisms. [2]"
        },
        {
          "kind": "sidebar",
          "text": "history"
        },
        {
          "kind": "prose",
          "text": "Cemri and colleagues investigated multi-agent failures in a study published at NeurIPS 2025. They identified fourteen failure modes, grouped broadly into problems of system design, misalignment between agents and verification. [10]"
        },
        {
          "kind": "prose",
          "text": "More agents can bring parallelism, specialisation and independent criticism. They can also duplicate work, make conflicting changes and spend an extraordinary amount of time explaining to one another how much work they are doing."
        },
        {
          "kind": "prose",
          "text": "Protocols help. MCP connects AI applications to external information and capabilities. A2A addresses communication between independent agent systems. [11, 12] Neither guarantees that a message will contain sufficient context, that a task will have an unambiguous owner, or that its successful completion will be established by evidence."
        },
        {
          "kind": "prose",
          "text": "A telephone network does not make everyone who uses it a competent colleague."
        },
        {
          "kind": "prose",
          "text": "This is where coordination becomes distinct from governance. Coordination concerns the division and exchange of work. Governance concerns intent, permission, boundaries and the evidence required to accept an outcome. Both can be implemented inside a harness; both deserve attention in their own right."
        }
      ]
    },
    {
      "heading": "In praise of the stupid bits",
      "blocks": [
        {
          "kind": "prose",
          "text": "The worker’s local tests really passed. The authority to write a patch and the authority to declare it ready are separate things. If integration is out of reach, the handoff should say who checks it and what evidence they need."
        },
        {
          "kind": "prose",
          "text": "Let the model discover an approach. Let a test establish whether a specified behaviour works. Let the model propose a change. Let the permission system establish whether the action is allowed."
        },
        {
          "kind": "prose",
          "text": "Tests can be inadequate, permissions can be wrong, and an independent reviewer can overlook a defect. But an explanation is not the same thing as a reproducible result."
        },
        {
          "kind": "pullquote",
          "text": "The compiler does not care how persuasive your explanation was."
        },
        {
          "kind": "prose",
          "text": "There is considerable beauty in that."
        },
        {
          "kind": "prose",
          "text": "Then there is the awkward matter of the world outside the agent. CPUs, network connections, filesystems, credentials, rate limits and external services have opinions of their own."
        },
        {
          "kind": "prose",
          "text": "Anthropic's February 2026 infrastructure study varied the resource limits applied to Terminal-Bench 2.0 while keeping the model, harness and tasks fixed. The most and least generously resourced configurations differed by six percentage points. [13] Some approaches became feasible only with more resources. This is one vendor's controlled experiment, not a universal correction to every benchmark."
        },
        {
          "kind": "sidebar",
          "text": "evidence"
        },
        {
          "kind": "prose",
          "text": "A leaderboard is not wrong for measuring a system in particular circumstances. We are wrong if we treat its result as a measurement of an isolated model's universal intelligence."
        }
      ]
    },
    {
      "heading": "What the trace would have to show",
      "blocks": [
        {
          "kind": "prose",
          "text": "In our invented trace, the lead sent the old schema, the harness did not expose the integration command, and nobody made integration part of the finish line. A stronger model might spot the stale schema; it still can’t run a command it doesn’t have. A real trace might show that all three were in order and the model ignored the evidence. The next experiment depends on which story the trace tells."
        },
        {
          "kind": "sidebar",
          "text": "diagnostic"
        },
        {
          "kind": "prose",
          "text": "The useful experiments are to compare models with the same harness, compare harnesses with the same model, and compare complete systems configured for their respective strengths. These answer three different questions. Record the model version, instructions, memory snapshot, tool access, resource budget and task criteria. Repeat trials. Measure not only correctness but cost, elapsed time, recoverability and human intervention."
        },
        {
          "kind": "prose",
          "text": "A shared harness may itself favour particular models, so even controlled comparisons need interpretation. There is no perfectly neutral workshop."
        }
      ]
    },
    {
      "heading": "The small workshop and the enormous brain",
      "blocks": [
        {
          "kind": "prose",
          "text": "A small workshop can give the worker a way to check its schema, expose one well-defined test, or require the result before the lead accepts the patch. Each change can tell us something about where the trouble was."
        },
        {
          "kind": "prose",
          "text": "On this repair I’d ask for the integration result before I asked for a better brain."
        }
      ]
    }
  ],
  "sidebars": {
    "history": {
      "title": "Machine folklore / a short lineage",
      "rows": [
        [
          "1970s / HEARSAY-II",
          "Specialists contribute to a shared blackboard."
        ],
        [
          "1987 / SOAR",
          "An architecture for general problem-solving and learning."
        ],
        [
          "2022 / REACT",
          "Language-model reasoning interleaved with external actions."
        ],
        [
          "2023 / MEMGPT",
          "Memory beyond the immediate context, managed in tiers."
        ],
        [
          "2024 / SWE-AGENT",
          "The agent-computer interface becomes an experimental variable."
        ],
        [
          "2025–26 / HARNESS ENGINEERING",
          "Continuity, recovery and verification become explicit engineering concerns."
        ]
      ],
      "notes": [
        "Sources [1–8]. Selected milestones, not a claim of direct descent."
      ]
    },
    "anatomy": {
      "title": "Specimen 01 / five concerns, one world",
      "rows": [
        [
          "Intelligence",
          "What can it understand and decide?"
        ],
        [
          "Execution",
          "How does it act?"
        ],
        [
          "Continuity",
          "What does it retain, retrieve and resume?"
        ],
        [
          "Coordination",
          "Who does what, with whom?"
        ],
        [
          "Governance",
          "What may it do, and what counts as done?"
        ],
        [
          "Environment",
          "What is actually available and possible?"
        ]
      ],
      "notes": [
        "*Functional distinctions, not six compulsory software modules.*"
      ]
    },
    "memory": {
      "title": "Drawer labels / the many kinds of remembering",
      "rows": [],
      "notes": [
        "**Episodic:** what happened. **Semantic:** facts and relationships. **Procedural:** how to do things. **Operational:** commitments and work in progress. **Evidence:** what supports a conclusion.",
        "These categories overlap. Persistent records become useful only when the relevant information makes it back into the model's context or the system's decisions."
      ]
    },
    "evidence": {
      "title": "Two numbers worth keeping",
      "rows": [
        [
          "6 percentage points",
          "difference between strictest and uncapped resource configurations in Anthropic's Terminal-Bench 2.0 experiment. Same model, harness and tasks. [13]"
        ],
        [
          "14 failure modes",
          "identified by Cemri et al. across their investigated multi-agent systems, grouped into design, alignment and verification. [10]"
        ]
      ],
      "notes": [
        "Different experiments, different questions. Neither is a general rate of agent failure."
      ]
    },
    "diagnostic": {
      "title": "Field notes / before blaming the brain",
      "rows": [
        [
          "Forgets decisions",
          "Retrieval, context, persistence"
        ],
        [
          "Tool fails",
          "Schema, permissions, runtime, model request"
        ],
        [
          "Same mistake returns",
          "Feedback, procedural memory, judgement"
        ],
        [
          "Stops early",
          "Budget, stopping logic, acceptance criteria"
        ],
        [
          "Agents duplicate work",
          "Ownership, messaging, shared state"
        ],
        [
          "Says done; tests fail",
          "Verification and interpretation of success"
        ],
        [
          "Cannot resume",
          "Checkpoint, session log, environment"
        ]
      ],
      "notes": [
        "One symptom can have several causes. Inspect the actual tool requests, returned observations and recorded state before deciding which component failed."
      ]
    }
  },
  "references": [
    {
      "n": 1,
      "credit": "Erman, L. D., Hayes-Roth, F., Lesser, V. R. & Reddy, D. R. (1980).",
      "label": "The Hearsay-II Speech-Understanding System: Integrating Knowledge to Resolve Uncertainty",
      "href": "https://mas.cs.umass.edu/pub/paper_detail.php/229",
      "note": "ACM Computing Surveys. Historical primary publication record."
    },
    {
      "n": 2,
      "credit": "Laird, J. E., Newell, A. & Rosenbloom, P. S. (1987).",
      "label": "SOAR: An Architecture for General Intelligence",
      "href": "https://www.sciencedirect.com/science/article/pii/0004370287900506",
      "note": "Artificial Intelligence 33(1), 1–64. Foundational paper; publisher record checked."
    },
    {
      "n": 3,
      "credit": "Yao, S. et al. (2023).",
      "label": "ReAct: Synergizing Reasoning and Acting in Language Models",
      "href": "https://arxiv.org/abs/2210.03629",
      "note": "ICLR; initially circulated in 2022."
    },
    {
      "n": 4,
      "credit": "Yang, J. et al. (2024).",
      "label": "SWE-agent: Agent-Computer Interfaces Enable Automated Software Engineering",
      "href": "https://papers.nips.cc/paper/2024/hash/5a7c947568c1b1328ccc5230172e1e7c-Abstract-Conference.html",
      "note": "NeurIPS."
    },
    {
      "n": 5,
      "credit": "Lopopolo, R. (11 February 2026).",
      "label": "Harness engineering: leveraging Codex in an agent-first world",
      "href": "https://openai.com/index/harness-engineering/",
      "note": "OpenAI engineering account."
    },
    {
      "n": 6,
      "credit": "Anthropic (2025).",
      "label": "Effective harnesses for long-running agents",
      "href": "https://www.anthropic.com/research/effective-harnesses-for-long-running-agents",
      "note": "Engineering account."
    },
    {
      "n": 7,
      "credit": "Anthropic (2026).",
      "label": "Harness design for long-running application development",
      "href": "https://www.anthropic.com/research/harness-design-long-running-apps",
      "note": "Engineering account."
    },
    {
      "n": 8,
      "credit": "Packer, C. et al. (2023).",
      "label": "MemGPT: Towards LLMs as Operating Systems",
      "href": "https://arxiv.org/abs/2310.08560",
      "note": "Research preprint."
    },
    {
      "n": 9,
      "credit": "Liu, N. F. et al. (2024).",
      "label": "Lost in the Middle: How Language Models Use Long Contexts",
      "href": "https://aclanthology.org/2024.tacl-1.9/",
      "note": "Transactions of the Association for Computational Linguistics 12, 157–173."
    },
    {
      "n": 10,
      "credit": "Cemri, M. et al. (2025).",
      "label": "Why Do Multi-Agent LLM Systems Fail?",
      "href": "https://proceedings.neurips.cc/paper_files/paper/2025/hash/b1041e52d3be19f0a9bc491657488e4a-Abstract-Datasets_and_Benchmarks_Track.html",
      "note": "NeurIPS Datasets and Benchmarks."
    },
    {
      "n": 11,
      "credit": "",
      "label": "Model Context Protocol",
      "href": "https://modelcontextprotocol.io/",
      "note": "Official project documentation."
    },
    {
      "n": 12,
      "credit": "",
      "label": "Agent2Agent Protocol",
      "href": "https://a2a-protocol.org/",
      "note": "Official project documentation."
    },
    {
      "n": 13,
      "credit": "Anthropic (5 February 2026).",
      "label": "Quantifying infrastructure noise in agentic coding evals",
      "href": "https://www.anthropic.com/research/infrastructure-noise",
      "note": "Internal controlled experiment reported by the vendor."
    }
  ],
  "taxonomyNote": "The six concerns in this feature are Toolglass's practical synthesis, informed by the literature. They are not a standard taxonomy, nor a prescription for six separate services."
}
