# Learning from traces

The [overview](index.html) gave one explanation for the trace **10110 → 01101**. What evidence would force a learner to choose this machine?

## Reconstructing the hidden states

Suppose the memory has two possible values, A and B. Start in A. The first and third inputs are both 1, but their replies differ. The machine must therefore be in B before the third input. The prefix **10** reaches B. The fourth input is also 1 and the reply is 0, so **101** brings the machine back to A.

The table below the diagram shows the destination after each press under the parity rule. The input and output rows are observations. The state row is an inference.

```{=html}
<figure class="demo">
<svg viewBox="0 0 540 175" role="img" aria-label="State A emits 0, B emits 1. Input 1 swaps states and 0 keeps the same state." xmlns="http://www.w3.org/2000/svg">
<defs><marker id="arrow" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto"><path fill="#405574" d="M0,0 L6,3 L0,6 Z"/></marker></defs>
<g fill="none" stroke="#405574" stroke-width="2.1" marker-end="url(#arrow)">
<path d="M50 87H132"/><path d="M201 66 Q270 13 339 66"/><path d="M339 108 Q270 161 201 108"/>
<path d="M144 61 C70 -9 187 -16 169 51"/><path d="M397 61 C469 -9 351 -16 371 51"/>
</g>
<circle id="state0" cx="169" cy="87" r="35"/><circle id="state1" cx="371" cy="87" r="35"/>
<g text-anchor="middle" fill="#263e61" font-size="17"><text x="270" y="28">1 / 0</text><text x="270" y="157">1 / 1</text>
<text x="85" y="29">0 / 0</text><text x="455" y="29">0 / 1</text><text x="79" y="110" font-size="14">start</text>
<text id="A" x="169" y="95" font-size="24">A</text><text id="B" x="371" y="95" font-size="24">B</text></g>
</svg>
<div id="tape"></div>
<div class="row"><button id="prev" aria-label="Previous step">←</button><button id="next">Next step →</button><button id="reset">Reset</button><span id="step" aria-live="polite"></span></div>
<figcaption>Each arrow reads input / output. The machine emits its current bit, then flips it on a 1. <a href="trace-lab.html">Compare the eight matching machines →</a></figcaption>
</figure>
```

## What did the log leave open?

This run never tries a 0 in the initial state. A machine that emits 1 on that edge would fit just as well. Even a machine with the right output there might move to the wrong state. Reset and try **00**. The first reply probes the output, and the second can expose the transition.

In the [trace lab](trace-lab.html), start with the example and add a line containing **00 00**. Of the eight tables that fit the first trace, only one survives. The first 0 forces the reply in A to be 0. If it moved the machine to B, the next 0 would return 1, as B must emit 1 on 0 to explain the earlier trace once the reply in A is fixed. The result depends on the hypothesis class. A sufficiently large machine can memorize every training prefix and behave arbitrarily elsewhere.

## Two kinds of access

**Passive learning** starts with a fixed set of recorded traces. The machine must generalize to unseen inputs. A trace includes a reset boundary, so concatenating logs can change the problem.

**Active learning** lets the learner request new behavior. A membership query in DFA learning asks whether a word belongs to a language. For Mealy learning an output query returns the output word. An equivalence query asks a teacher to confirm a hypothesis or supply a counterexample. With only a physical device, a finite test campaign usually gives weaker evidence.

## What counts as success?

For a simulator with a known finite target, we can prove equality of behavior by [exploring pairs of states](metrics.html). For recorded data we can estimate performance on held-out traces. Group traces by device or session before splitting when nearby logs share long prefixes. Record the reset convention and distinguish wrong output labels from missing input events. A missing input can affect every subsequent prediction.
