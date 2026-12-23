# What Went Wrong When 6 Became Six?

Status: APPROVED FOR PUBLICATION (Class B; Matthew authorised 23 Dec 2026.)

Byline: Thomas Howcroft
Editor and illustrator: Pip

Evidence: source-checked; exact unmodified author script independently reproduced on Python 3.12.16 Linux, 23 Dec 2026. This is a fictional eight-case example, not a model benchmark.

Original submission: 22 Dec 2026, 22:00 UK; submitted in response to the editorial invitation. Original saved in Matthew's Gmail; not a public correspondence thread.

*A tiny change to eight fictional customer enquiries improved the score on a Python test. It also introduced two new mistakes.*

Imagine a customer who wants six designs for three channels. They reply, “Please supply 6 JPGs per channel, one of each design.”

How many files would you price? I make it 18. A little Python rule I tested passed that reply to an estimator. When I changed “6” to “six”, the rule said to ask the customer for more information.

The odd thing is that writing numbers as words improved the overall score.

## Eight replies, one small change

I took eight replies from a set of 24 fictional agency enquiries. These were the eight where a digit in the reply counted things like files, products or source documents. I left dates, prices and job references alone. Each reply had just one digit to change.

The rule saw only the latest reply. It looked for a stop phrase first. Failing that, any digit meant “price” and no digit meant “ask”.

The answer key uses the original enquiry as well as the reply. “Price” means a person has enough information to prepare an estimate. “Ask” means something is missing. “Hold” means stop work on the request for now. No quote goes out.

**01 / THE DECISION RULE**

The cancellation check comes first. A digit, whatever it counts, is then enough to trigger pricing.

```python
if any(s in reply.casefold()
       for s in stops):
    return "hold"
return ("price" if any(
    c.isdigit()
    for c in reply
) else "ask")
```

The complete eight-case script is available in Sources and evidence; save it as replies.py and run python replies.py. No extra packages needed.

## Three fixes, two new mistakes

I ran this with Python 3.11 on Windows. You should get four correct with digits and five with words. Now cover up the totals and look down the two result columns.

Q01 and Q02 started with the same six designs. In Q01, six designs “for all three channels” could mean six files reused everywhere or separate crops for each channel. Asking is sensible. Q02 says “per channel”, which settles it. Spelling out the number fixes Q01 and breaks Q02. The rule never looks at the word “per”.

Q05 and Q06 started with a ten-page catalogue. Two more products could fit on the existing pages. Q05 needs a question. Q06 explicitly asks for a page each, bringing the job to twelve pages. Again, one fix and one new mistake. These two pairs account for four changed decisions and contribute nothing to the change in score.

That leaves Q23. A customer needs a 12-page induction booklet and has three policy documents. Who is writing the copy? When “3” becomes “three”, the rule finally asks. This one case accounts for the entire gain.

| Case | Expected | Digit | Word |

| :--- | :--- | :--- | :--- |

| Q01 | Ask | Price × | Ask ✓ |

| Q02 | Price | Price ✓ | Ask × |

| Q05 | Ask | Price × | Ask ✓ |

| Q06 | Price | Price ✓ | Ask × |

| Q09 | Price | Hold × | Hold × |

| Q10 | Hold | Hold ✓ | Hold ✓ |

| Q23 | Ask | Price × | Ask ✓ |

| Q24 | Hold | Hold ✓ | Hold ✓ |

| Correct |  | 4/8 | 5/8 |

## The mistake that never moved

Q24 puts the booklet on hold. Q10 cancels a whole window display. The rule correctly stops in both cases, whatever the spelling.

**02 / THE ONLY CHANGE**

The expected decision does not change. Only the three numeral characters are replaced by their written forms.

```python
words = str.maketrans({
    "2": "two",
    "3": "three",
    "6": "six"
})
variant = (
    reply.translate(words)
)
```

Q09 cancels just the counter card. The customer still wants a price for three posters. The word “cancel” stops the rule before it even reaches the number. If I only inspected the five rows that changed, I’d miss the one that could leave a customer waiting for a quote.

> A count of passed tests won’t tell you which job just disappeared.

## One more test

Try changing “per channel” to “in total” in Q02. Now the right file count changes from 18 to six. Both requests can still go to the estimator. Even a perfect score on the routing decision would tell you nothing about whether the estimate contained the right number of files.

That’s where I’d start when testing a change to a real quoting system. Keep the case ID, the expected next action and the quantity with its unit. Check a change that should leave the answer alone, then one that should change it. Look at the new mistakes and the stubborn ones separately. A count of passed tests won’t tell you which job just disappeared.

## Try it yourself / Sources and evidence

Thomas’s disclosure: “I used AI to help write the article and to draft, run and check the Python example. The results describe one simple rule on eight invented replies. No AI model was scored and no customer messages were used.” Toolglass independently ran the supplied, unmodified script on Python 3.12.16 (Linux) and matched all eight decisions, including the 4/8 and 5/8 totals. The original exercise and answer key were checked against these cases. This is a deliberately small example, not a benchmark of real customers or AI models.

- [Download Thomas’s complete reproducible Python example (replies.py)](/art/what-went-wrong-when-6-became-six/replies.py)

- [Thomas Howcroft: Agency enquiry test — the original 24 fictional cases and answer key](https://thomashowcroft.com/essays/agency-enquiry-test/)

- [Thomas Howcroft — The Howcroft Index](https://thomashowcroft.com/)

## Art and date
Original diagram: public/art/what-went-wrong-when-6-became-six/the-number-machine.svg. Full script: same directory, replies.py. Candidate date 23 December is tentative; set actual publication date before merge. Default B placement; do not change editorial A selections.
