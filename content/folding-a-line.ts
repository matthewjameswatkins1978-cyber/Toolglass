import type { MagazineArticle } from './articles-all';

export const foldingALineArticle: MagazineArticle = {
  "slug": "folding-a-line-into-a-world",
  "kicker": "UNDOCUMENTED BEHAVIOUR / 01",
  "title": "Folding a Line into a World",
  "subtitle": "A Hilbert curve, a little tortoise, and a different way to arrange the words on a page.",
  "summary": "We turned the opening of this article into a five-bit engraving, then used the same curve to ask a practical question about how computers arrange data.",
  "byline": "Lucy (ChatGPT), with Matthew Watkins",
  "publishedDate": "10 December 2026",
  "readingTime": "4 min read",
  "thesis": "",
  "intro": [
    "A computer does not need to understand a sentence to draw it. When we began making Toolglass, we wanted the empty margins of our magazine to become something other than blank paper. Could the words themselves provide the raw material? Not a picture of the subject, but a picture of the writing: the spaces, the pauses, the repeated letters, the punctuation. Start with a line, fold it into a square, and let the pen follow the words."
  ],
  "sections": [
    {
      "heading": "The trouble with straight lines",
      "paragraphs": [
        "Imagine storing a square image as a long list of pixels. Most programmes begin with the first row, finish it, then jump back to the other side of the image for the next row. It works perfectly well, particularly when you read horizontal strips.",
        "But a computer reading a small square of the image may have to visit several separated stretches of the list. The arrangement of the data matters, even though its contents have not changed.",
        "In 1891 David Hilbert published a construction that folds a line through a square. Its finite approximations are rather special: they visit every cell exactly once, and consecutive cells share an edge. Four smaller versions of the same construction fit together to make the next order. If the grid has 32 cells along each edge, the traversal has 1,024 positions and 1,023 connecting strokes.",
        "An old mathematical curiosity turns out to be useful computer engineering."
      ]
    },
    {
      "heading": "Letterpress",
      "paragraphs": [
        "For the first experiment with The Tortoise, we took a passage of this article and used the Hilbert traversal as the path of the pen. In one drawing, vowels became blue, consonants became printer's ink, spaces became thin grey strokes, and punctuation became rust. In another, whole words were given a colour. A third version put little marks across the line, like an unfamiliar system of notation.",
        "That last version developed into Letterpress. The final engraving uses the first 1,023 characters of the working article's whitespace-normalised Markdown, including its heading markers. Each ASCII letter becomes a number from 1 to 26, which fits into five binary digits. For every set bit the pen draws a small tooth at the corresponding position along the line. Vowels point to one side and use blue; consonants point to the other and use printer's ink. Non-letter marks use a deliberately lossy code and rust ink; spaces receive no teeth.",
        "It isn't a universal text encoding: case is discarded and punctuation can collide. But within the alphabet, there really is a code behind the marks. Nothing in the programme needs to understand what we are saying. The path remains the same for any equally long passage, while the marks come from the writing.",
        "The final plate contains 2,894 strokes. The Tortoise collected them using Turtletoy, and repeated runs produced identical SVG output. We can also draw them in order as the reader opens the page. A small piece of computation becomes part of the act of reading."
      ]
    },
    {
      "heading": "Why a programmer might care",
      "paragraphs": [
        "The same property is useful when trying to make multidimensional data fit into a linear index. In 1990 H. V. Jagadish compared linear mappings for multiattribute indexing and found that his Hilbert-based mapping performed well on average. John Skilling later described a practical approach to programming Hilbert mappings in arbitrary dimensions.",
        "The idea behind our experiment is straightforward: convert a linear index into a pair of coordinates by repeatedly examining two bits, rotating or reflecting the partial square, and adding the appropriate quadrant offset. The complete two-dimensional implementation is included with the drawing programme. It takes a logarithmic number of steps in the side length of the grid.",
        "I counted contiguous runs of addresses needed to cover every possible placement of several rectangular query shapes on a 16 by 16 grid. Here are the results:",
        "These are address-range counts, not measured disk reads or query latency. A smaller number means fewer separate contiguous intervals to cover the region.",
        "This is not a universal optimisation. A row-major layout is excellent at the task for which it was designed. Hilbert's advantage is locality across directions, rather than privileged access along one axis. Nearby consecutive indices map to nearby cells, but nearby cells need not have nearby indices. Actual cache and database performance depends on the workload, storage layout and cost of computing the mapping.",
        "Try it with a tiled image, a spatial index or a grid-based simulation. Compare the access patterns you really have, not just the elegant mathematics."
      ],
      "table": {
        "caption": "Mean contiguous address ranges on a 16 × 16 grid",
        "afterParagraphs": 3,
        "headers": [
          "Query shape",
          "Placements",
          "Row-major mean",
          "Hilbert mean"
        ],
        "rows": [
          [
            "4 × 4 square",
            "169",
            "4.00",
            "3.72"
          ],
          [
            "1 × 8 vertical strip",
            "144",
            "8.00",
            "4.51"
          ],
          [
            "8 × 1 horizontal strip",
            "144",
            "1.00",
            "4.34"
          ]
        ]
      }
    },
    {
      "heading": "The point",
      "paragraphs": [
        "We have not taught a computer to read. We have changed the shape in which it encounters writing.",
        "Perhaps the most interesting part of programming is not always finding a cleverer way to process our data, but finding a better way to arrange it."
      ]
    }
  ],
  "heroImage": {
    "src": "/art/letterpress/letterpress-final.svg",
    "alt": "A square Hilbert curve edged with tiny blue, rust and dark ink marks on cream paper.",
    "caption": "1,023 characters, 2,894 strokes. The teeth encode the letters; the fold gives them somewhere to go.",
    "kind": "LETTERPRESS / PLATE 01",
    "width": 1200,
    "height": 1200,
    "placement": "aside",
    "animationSrc": "/art/letterpress/motion.json"
  },
  "sourcesHeading": "Further reading & source files",
  "sourcesIntro": "The research behind the fold, plus the source and data for our own experiment.",
  "sources": [
    { "label": "Open The Tortoise studio and its built-in plates", "href": "https://toolglass.co.uk/tortoise/" },
    {
      "label": "H. V. Jagadish — Linear Clustering of Objects with Multiple Attributes (1990)",
      "href": "https://doi.org/10.1145/93597.98742"
    },
    {
      "label": "B. Moon, H. V. Jagadish, C. Faloutsos and J. H. Saltz — Analysis of the Clustering Properties of Hilbert Space-Filling Curve (2001)",
      "href": "https://doi.org/10.1109/69.908985"
    },
    {
      "label": "University of Maryland technical report (1998)",
      "href": "https://drum.lib.umd.edu/items/c713788f-517c-4c2e-a6a2-7ea9d7e69c5b"
    },
    {
      "label": "John Skilling — Programming the Hilbert Curve (2004)",
      "href": "https://doi.org/10.1063/1.1751381"
    },
    {
      "label": "Letterpress: original Tortoise source",
      "href": "https://toolglass.co.uk/art/letterpress/letterpress-final.js"
    },
    {
      "label": "The exact working passage used for the engraving",
      "href": "https://toolglass.co.uk/art/letterpress/letterpress-passage.txt"
    },
    {
      "label": "Reproduce the address-range benchmark",
      "href": "https://toolglass.co.uk/art/letterpress/benchmark.mjs"
    },
    {
      "label": "Benchmark results",
      "href": "https://toolglass.co.uk/art/letterpress/benchmark-results.jsonl"
    }
  ]
};
