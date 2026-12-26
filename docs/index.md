# Automata learning

<div class="lead">Eight different two-state machines can explain this trace. Which input would tell them apart?</div>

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
<figcaption>Each arrow reads input / output. The machine emits its current bit, then flips it on a 1. <a href="trace-lab.html">Find the other seven machines →</a></figcaption>
</figure>
```

## Three experiments

[Learn from observations](trace-lab.html)
:   Fit all 256 binary two-state machines to the log. Add the shortest input that rules out a wrong candidate.

[Follow a noisy trace](forward-lab.html)
:   Change one observed bit. Watch how conditioning on the past affects the next prediction.

[Prove equivalence](equivalence-lab.html)
:   Split a state into two copies. Find out why a three-state machine can pass every possible test against a two-state target.

## Reading path

Start with [the learning problem](project.html) and its [mathematical notation](machines.html). Compare [state merging and differentiable learning](learning.html), derive [two forward passes](theory.html), then choose [evaluation metrics](metrics.html). The [bibliography](bibliography.html) links each topic to further reading.
