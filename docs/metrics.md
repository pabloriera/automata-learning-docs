# Metrics and equivalence

A machine may fit every logged trace and fail on the next input. Separate predictive accuracy, behavioral equivalence and size.

## Count the errors

Let $m_n$ be the number of incorrect symbols in trace $n$ and $L_n$ its length. For nonempty traces the pooled symbol error rate and exact trace accuracy are

$$\mathrm{SER}=\frac{\sum_n m_n}{\sum_n L_n},\qquad
\mathrm{Acc}_{\mathrm{trace}}=\frac1N\sum_n\mathbf 1[m_n=0].$$

One error in a 99-step trace plus a correct one-step trace yields 1% pooled error and 50% exact trace accuracy. A macro-average of per-trace error rates would be about 0.51%. Report the denominator.

For a soft model, report the [prediction protocol](iohmm.html#conditioning) with the loss. A filtered predictor needs earlier observed outputs. A deployed input-only transducer may never receive them. Evaluate the extracted deterministic machine separately.

## Check every input word

Let $M$ and $H$ be complete deterministic Mealy machines over the same input alphabet with comparable output symbols. We seek

$$\forall w\in\Sigma^*,\qquad M(w)=H(w).$$

1. Put the pair of initial states in a FIFO queue. Its reaching word is empty.
2. Remove a pair $(i,j)$ with reaching word $w$. For each input $a$, compare the two emitted symbols.
3. If they differ, return $wa$. If they agree, enqueue the pair of successors with reaching word $wa$ unless already discovered.
4. An empty queue proves equivalence. Every reachable pair agrees on its outputs and leads to another checked pair.

Breadth-first order gives a shortest counterexample because an earlier mismatch would have been encountered at a shallower depth. There are at most $|Q_M||Q_H|$ pairs. Tracking one parent pointer per pair gives linear space in the number of pairs and $O(|\Sigma||Q_M||Q_H|)$ time. The [trace lab](trace-lab.html) uses this search to find counterexamples and stores complete reaching words for readability.

## Why size can mislead

Split state B into B and C with identical future outputs. Send B to C and C back to B on zero. As long as both return to A on one and emit the same symbol on each input, the extra state cannot be observed. Starting in A, input **1** reaches B and **10** reaches C. The reachable pairs are $(A,A)$, $(B,B)$ and $(B,C)$. Each pair agrees on both outputs, and every successor belongs to this same set.

Remove unreachable states and minimize before comparing sizes. If alphabets differ, specify a mapping and the treatment of missing inputs first. This product check applies to deterministic machines. Comparing probability distributions over all output words requires a different algorithm.
