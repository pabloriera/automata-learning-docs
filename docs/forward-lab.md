# Forward lab

Compare input-only prediction with output-conditioned filtering. Both use the same noisy parity machine. Edit the observations or move a slider to recompute the full trace.

```{=html}
<div class="lab">
<div class="fields">
<label>Input word<input id="x" value="10110" maxlength="64" spellcheck="false"></label>
<label>Observed output<input id="y" value="01101" maxlength="64" spellcheck="false"></label>
<label>Transition error <output id="trval" for="tr"></output><input type="range" min="0" max="50" value="15" id="tr"></label>
<label>Output error <output id="emval" for="em"></output><input type="range" min="1" max="50" value="10" id="em"></label>
</div>
<div class="row"><button id="flip">Flip second output</button><button id="reset">Reset</button></div>
<p id="status" role="status"></p><div id="result"></div>
</div>
```

## Reading the columns

**p** and **c** give the probability of the observed symbol before updating the state. **s(B)** and **α(B)** give the mass on B after the update. Each transition error sends the machine to the opposite of the intended destination. Output errors flip the emitted bit independently.

Flip the second output and inspect row three. Only the filtered prediction changes there. Set transition error to zero and the two recurrences coincide. The output error slider starts at 1% to keep all log scores finite. Compare the [input-only recurrence](machines.html#soft) with the [filtered recurrence](iohmm.html#conditioning).
