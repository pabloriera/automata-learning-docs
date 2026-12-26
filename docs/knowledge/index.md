# Knowledge base

## Terms used in the labs

**Trace**
:   A pair of aligned input and output words from one reset. A run additionally records the visited states.

**Access word**
:   A word that reaches a given state from reset. In the [split machine](metrics.html#why-size-can-mislead), 10 reaches C.

**Distinguishing suffix**
:   A continuation on which two states produce different replies. For parity states A and B, a single 0 suffices.

**Counterexample**
:   An input word on which a hypothesis disagrees with the target. An exact oracle can also certify that none exists.

**Identifiability**
:   Whether the data and assumptions determine a unique solution, possibly up to state renaming. Unreachable states cannot be identified through input-output observations alone.

**Filtering and smoothing**
:   Filtering incorporates observations through the current step. Smoothing also uses later observations to infer earlier latent states.

**Extraction**
:   Turning the learned probabilities into a discrete transition and output table. Report how ties, unused states and minimization are handled.

## Evidence checklist

- Specify reset handling, observation timing, alphabet mappings and which outputs are available at prediction time.
- For synthetic targets, save the target tables, random seeds, trace lengths and noise process.
- Report performance on clean held-out words separately from fit to corrupted observations.
- State the search budget, number of seeds and fraction of **extracted** machines passing exact equivalence.
- Distinguish an algorithm described in a paper from an implementation tested here. The labs use small, constructed examples. They provide no benchmark rankings.

[Browse the reading list](bibliography.html).
