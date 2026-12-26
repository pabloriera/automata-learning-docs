# Equivalence lab

Compare a candidate against the two-state parity target. Both start in A. Edit any row to run the product search again. Each cell gives the next state and the emitted bit.

```{=html}
<div class="lab">
<label for="preset">Candidate machine</label>
<select id="preset"><option value="split">Three states · split B</option><option value="fault">Three states · one wrong output</option><option value="copy">Two states · exact copy</option></select>
<div id="editor"></div><button id="reset">Restore preset</button>
<p id="status" role="status"></p><div id="result"></div>
</div>
```

## Why the first preset works

From the target's point of view, candidate states B and C are interchangeable. Both emit 1, both go to A on input 1, and input 0 swaps them. The reachable pairs form a closed relation. A mismatch in C can only be observed after reaching C and taking the faulty edge. Choose the second preset to find the shortest such experiment.

[Read the equivalence proof](metrics.html).
