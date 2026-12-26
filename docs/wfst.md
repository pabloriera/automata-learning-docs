# Weighted finite-state transducers

A **WFST** assigns a weight to a pair of strings. One string labels the input side of a path, the other labels its output side. A speech decoder can therefore use a path to relate a long sequence of acoustic labels to a short sequence of words.

## Paths, alignments and weights

Write an arc as $i\xrightarrow{a:b\,/\,w}j$. It leaves state $i$, consumes $a$, emits $b$, contributes weight $w$ and arrives at $j$. Either label may be the empty string $\varepsilon$.

One pronunciation of the Spanish word *casa* can be encoded by four arcs. The last arc emits the whole word.

| Move | Input phone | Output word |
|:---|:---:|:---:|
| $0\to1$ | k | $\varepsilon$ |
| $1\to2$ | a | $\varepsilon$ |
| $2\to3$ | s | $\varepsilon$ |
| $3\to4$ | a | casa |

For speakers with *seseo*, a parallel path can spell *caza* from the same phone sequence. The paths agree on the input side and differ on the output side.

Let $\Pi(x,y)$ contain all successful paths spelling input $x$ and output $y$. Include start and final weights in the path weight. The total is

$$F(x,y)=\bigoplus_{\pi\in\Pi(x,y)}\ \bigotimes_{e\in\pi} w_e.$$

The operations $\otimes$ and $\oplus$ specify how to extend a path and combine alternatives. They form part of a **semiring**. When empty-label cycles give infinitely many paths, the total must be well defined.

| Semiring | Extend a path | Combine paths | Result |
|---|---|---|---|
| Probability | Multiply | Sum | Total mass |
| Log scores | Add | Log-sum-exp | Log total mass |
| Tropical costs | Add | Minimum | Cheapest path cost |

For example, two paths for *casa* with masses 0.30 and 0.25 together outweigh a single 0.45 path for *caza*. The best individual path spells *caza*, while the word with the highest total mass is *casa*. This distinction matters whenever multiple alignments can produce one transcript.

## Composing an ASR decoder

Composition connects one graph's output to another's input and combines over matching intermediate strings $z$.

$$(F\circ G)(x,y)=\bigoplus_z F(x,z)\otimes G(z,y).$$

A classical hybrid speech decoder uses the composition $H\circ C\circ L\circ G$, commonly abbreviated **HCLG**.

| Graph | Role |
|---|---|
| $H$ | Maps HMM transition identifiers to context-dependent phone units. |
| $C$ | Resolves phonetic context to yield context-independent phones. |
| $L$ | Maps phone sequences to words using a pronunciation lexicon. |
| $G$ | Scores word sequences with a grammar or language model. |

An acoustic model supplies time-dependent scores during search. The graph constrains which alignments and word sequences can compete. A CTC system can instead use a topology that handles blank labels and repeated symbols before the lexicon. The appropriate topology depends on the acoustic model.

## Learning the weights {#training}

With a fixed graph, one can estimate an $n$-gram model from text and insert its probabilities into $G$. Paired audio and transcripts also allow discriminative training. Let $u$ be an utterance, $\Pi(u)$ the allowed paths through a finite time-expanded graph, and $\Pi(u,y)$ the subset spelling reference $y$. For an additive log score $S_\theta(\pi,u)$, one possible loss is

$$\mathcal L(\theta)=
\log\sum_{\pi\in\Pi(u)}e^{S_\theta(\pi,u)}
-\log\sum_{\pi\in\Pi(u,y)}e^{S_\theta(\pi,u)}.$$

The first term includes every competing alignment. The second includes every alignment of the reference. If a learnable scalar $w_e$ contributes once per traversal of arc $e$, its derivative is a difference of expected counts.

$$\frac{\partial\mathcal L}{\partial w_e}=
\mathbb E_{\pi\mid u}[N_e(\pi)]-
\mathbb E_{\pi\mid u,y}[N_e(\pi)].$$

Both expectations use normalized exponentiated scores over their respective path sets. If reference paths use an arc more often than competing paths do on average, gradient descent increases its log score. Forward-backward computes these counts without enumerating paths. The reference must have at least one path. A missing pronunciation may require editing the lexicon before any weight update can help.

The graph, the quantities being trained and the decoding algorithm are separate choices. The [WFST survey](bibliography.html#ref-mohri2002) and [Kaldi graph construction notes](https://www.kaldi-asr.org/doc/graph.html) describe speech decoding. [Hannun et al.](bibliography.html#ref-hannun2020) develop differentiation through weighted graph operations.
