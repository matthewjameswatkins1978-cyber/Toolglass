# The Toolglass Trials — v0.1
A recurring experimental format for Polyglotting Around the Universe. Not a benchmark or a leaderboard. The same contract is applied to each language; if the paradigm makes a trial inapplicable, document why and negotiate an equally meaningful substitute before judging it.

## Labyrinth — finding a way
Given a directed graph with positive integer corridor weights, return the shortest path by edge count and the cheapest path by total cost. Unreachable must return null; ties use lexicographic path order. Fixture A→B→F costs 18 but two steps; A→C→D→E→F costs 4 but four steps. Swap weights as a control. Larger fixture: 12×12 grid, seed 1978, row-major east/south edges, omit when Python Random.randrange(4)==0, otherwise two directions of equal weight 1..9. Record both routes. Future languages should accept a general graph, not just these paths.

## Electric Garden — making something live
5×5 row-major binary board, synchronous Conway B3/S23, dead exterior; 25 input bits. Horizontal blinker at (1,2),(2,2),(3,2) must become vertical then return. Seed 1978 with Python Random.randrange(2), record generation ten; alternative B36/S23 (HighLife) for creative variation. Python PRNG defines fixture generation only; use exported inputs when porting. Future trials should allow other seeds, generations, and dimensions.

## Bank of Nowhere — keeping a promise
100 integer accounts holding 100 units each. Ordered 500 seeded transfers as defined in reference.py, then five invalid/replayed/overspend requests. Unique request IDs are consumed even on rejection; reject non-positive amount, invalid account, self-transfer, duplicate ID, or insufficient funds; never partially apply. Total stays 10,000 and individual balances nonnegative after every request. Deterministic replay. For production-like implementations also test overflow, interrupted commits and concurrent submissions; this reference is intentionally serial, in-memory, and does not establish durability or isolation.

## Native Tongue (optional)
Show the distinctive feature of the language by actually exercising it, with a negative control when meaningful. Do not force the experiment to pretend all languages are alike.

## Bend 2, first outing
Evidence snapshot 2026-12-19. Pinned https://github.com/bendlang/bend/tree/6dda2093ab084e21529e1906b3d0e55b8b5ebe50 (CLI source version 2.0.41). Official guide: https://github.com/bendlang/bend/blob/6dda2093ab084e21529e1906b3d0e55b8b5ebe50/guide/GUIDE.md . The official Bun CLI was unavailable. Node 24.24 executes the unmodified TypeScript checker and normalizer via runner.mjs; no Bun CLI, native backend, GPU, Lean kernel or performance measurement. Node permission mode, read-only working directory, 256 MB heap, 15 second timeout, empty environment except PATH/HOME; not a complete OS sandbox. Sources fetched via GitHub connector and blob hashes checked; no installation/purchase.

All three small experiments compare exactly against independent Python fixtures. Labyrinth calculates two fixed candidate paths, not general graph search; garden one 5×5 tick (not generator or creative variant); bank two-account core with fresh/duplicate flag supplied, not a 100-account ledger, validation or actual deduplication. The proof of moving one natural-number token conserves the sum, separate from the implementation. No claim that the full bank is proved. Not a measurement of parallel speed.

Run Python 3 reference.py and python verify.py to reproduce the reference/check recorded output. To regenerate Bend output, obtain upstream files from the pinned commit in upstream/bend2 (bend.ts, base.bend); verify hash with git hash-object and run the command below for each experiment, saving stdout/stderr into evidence/<name>.log. Broken proof is expected to fail.
```sh
root="$PWD"
env -i PATH="$PATH" HOME="$root" timeout 15 node --permission --allow-fs-read="$root" --max-old-space-size=256 runner.mjs "$root/experiments/labyrinth.bend"
```
Bend blob SHA1: bend.ts 193cd6f331ca17cfb0ca945cd363b6a996166ec6; base.bend 593ef216dff3048bd83277038b076bffc857b272.
Editorial ownership: Pip reviews and decides publication. No publication wiring, no new workflow.
