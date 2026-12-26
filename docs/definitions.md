# Definitions Summary

A finite-state model summarizes a history by its current state. The models below differ in what is observed, which transitions are allowed, and how competing paths contribute to a prediction.

| Model | Given | Result | Main constraint |
|---|---|---|---|
| [WFST](wfst.html) | Input string | Weighted output strings | Paths combine by a chosen algebra |
| [Probabilistic automata](probabilistic-automata.html) | Input string | Acceptance probability or stochastic replies | Probability mass is normalized |
| [IOHMM](iohmm.html) | Input sequence | Distribution over replies | Hidden transitions and emissions depend on input |
| [HMM](hmm.html) | No external input | Distribution over observations | Hidden dynamics are autonomous |
| [Mealy machines](machines.html) | Input sequence | One output sequence | One reply and destination per state and input |

## How the families fit together

Both an HMM and a deterministic Mealy machine can be represented by a probabilistic transducer. They restrict different parts of the model. To compare them directly, assume finite alphabets and one reply per step for the probabilistic sequence models.

1. A **weighted finite-state transducer** (WFST) can consume an input without producing an output, or produce an output without consuming an input. An arc weight might represent a cost, a score or a probability.
2. A **probabilistic finite automaton** in the acceptor sense assigns a probability of acceptance to an input word. Its input-output extension, a probabilistic transducer, can instead draw a reply and destination together at each step. Either can be encoded in a weighted graph.
3. An **input-output hidden Markov model** (IOHMM) factors a step into an input-dependent state transition and an emission distribution. Which state emits matters. In a common convention, the new state emits the reply.
4. A **hidden Markov model** (HMM) removes the external input from that factorization. It models the probability of the observations themselves.
5. A **deterministic Mealy machine** restricts the input-output branch in a different way. For each current state and input, a single output and destination have probability one. It retains the input, unlike an autonomous HMM.

## One notation for a single step

Write $i$ for the source state, $j$ for the destination, $a$ for an input and $b$ for an output. For a synchronous probabilistic transducer, define

$$W_a(i,j,b)=P(q_t=j,y_t=b\mid q_{t-1}=i,x_t=a).$$

The following formulas show exactly what changes between the models. $T$ denotes a transition distribution, $E$ an emission distribution, and $\mathbf 1$ an indicator.

| Model or convention | Probability of the step |
|---|---|
| Joint probabilistic transducer | $W_a(i,j,b)$ |
| IOHMM, destination emits | $T_a(i,j) E_a(j,b)$ |
| IOHMM, source emits | $T_a(i,j) E_a(i,b)$ |
| HMM, destination emits | $T(i,j) E(j,b)$ |
| Deterministic Mealy machine | $\mathbf 1[j=\delta(i,a)]\mathbf 1[b=\lambda(i,a)]$ |

For a probabilistic acceptor, drop $b$ and check whether the final state belongs to the accepting set. For a general WFST, the step can carry an arbitrary weight and either label can be empty, so this normalized kernel covers only a subset of WFSTs.

## Three questions to ask about a model

**What is supplied at each step?** An HMM treats a recorded sound as an observation. An IOHMM can take a known input, such as a prompted symbol, and model a separate observed reply.

**What can vary?** A deterministic Mealy machine follows a unique path from reset. A probabilistic model can put mass on multiple paths. A WFST can score multiple alignments of strings with different lengths.

**What is learned?** The same graph can support several [learning algorithms](learning.html). State merging changes the graph. Expectation-maximization and gradient methods can fit the parameters of an existing graph.
