# Trace lab

Fit a binary Mealy machine with two labeled states and a fixed start at A. Each new line starts a fresh run. The learner checks all 256 tables and minimizes the total number of wrong output bits.

```{=html}
<div class="lab">
<label for="log">Training traces · input and output separated by a space</label>
<textarea id="log" rows="3" maxlength="1600" spellcheck="false">10110 01101</textarea>
<div class="row"><button id="add">Add counterexample</button><button id="reset">Reset</button></div>
<p id="status" role="status"></p>
<div id="fit"><label for="candidate">Best-fitting candidate</label> <select id="candidate"></select>
<div id="result"></div></div>
</div>
```

## What did the learner discover?

Inspect the tied candidates before adding any data. Each candidate agrees on the training trace. The teacher knows the target and answers the shortest distinguishing input for the selected candidate. Adding the reply turns a passive dataset into a small active learning exercise.

Try adding **00 00** to the initial log. Then add **00 01** as well. The last two traces contradict each other, so even the best deterministic machine must make at least one error. The teacher always uses the original parity target, even when you change the data.
