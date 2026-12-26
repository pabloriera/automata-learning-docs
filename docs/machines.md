# Mealy machines

A deterministic, complete Mealy machine is a tuple

$$M=(Q,\Sigma,\Gamma,q_0,\delta,\lambda).$$

Here $Q$ is a finite set of states, $\Sigma$ and $\Gamma$ are the input and output alphabets, and $q_0$ is the reset state. Each state and input select exactly one destination and one output.

$$\delta:Q\times\Sigma\to Q,\qquad \lambda:Q\times\Sigma\to\Gamma.$$

For an input word $x_{1:L}$ the computation at time $t$ is

$$y_t=\lambda(q_{t-1},x_t),\qquad q_t=\delta(q_{t-1},x_t).$$

Both functions read the **source state**. In the example $A=0$, $B=1$, $q_0=A$, $\lambda(q,x)=q$ and $\delta(q,x)=q\oplus x$.

| Source | Input | Output | Destination |
|:---|:---:|:---:|:---:|
| A | 0 | 0 | A |
| A | 1 | 0 | B |
| B | 0 | 1 | B |
| B | 1 | 1 | A |

This particular output function ignores the input, so it also admits a Moore description with a pre-update observation convention. A general Mealy output can depend on both arguments.

## Learning a deterministic table

Suppose the start is known and the trace contains input **10110** and output **01101**. The first step fixes $\lambda(A,1)=0$. Step three uses the same input but emits 1, so its source must be B if there are only two states. A learner can use these constraints to eliminate incompatible tables. The [trace lab](trace-lab.html) keeps every table with the fewest disagreements.

A second route is to relax each discrete choice to a probability vector, optimize continuous parameters and then extract a table. During training the machine can occupy several states with different probabilities.

## A differentiable relaxation {#soft}

Let $I=|\Sigma|$, $K=|Q|$ and $O=|\Gamma|$. For input $a$, source $i$, destination $j$ and output $b$, let $A$ and $B$ be unconstrained logits.

$$ A\in\mathbb R^{I\times K\times K}, \qquad B\in\mathbb R^{I\times K\times O}. $$

Normalize the last index of each tensor separately.

$$T_a(i,j)=\frac{\exp A_{aij}}{\sum_{k=1}^K\exp A_{aik}},\qquad
E_a(i,b)=\frac{\exp B_{aib}}{\sum_{r=1}^O\exp B_{air}}.$$

The two rows define a source-emitting [probabilistic transducer](probabilistic-automata.html) with $W_a(i,j,b)=T_a(i,j)E_a(i,b)$. For an initial row distribution $s_0$ and $a=x_t$, compute

$$p_t=s_{t-1} E_a,\qquad s_t=s_{t-1}T_a.$$

Both operations read the state **before** the transition. The vector $p_t$ predicts the output given the input prefix. At fixed parameters, changing an observed label changes the loss but leaves all future $s_t$ unchanged. [Filtering](iohmm.html#conditioning) instead uses the observed label to update the state distribution.

## Position-wise objectives

For $u_t=p_t(y_t)$ define the mean loss over the $L$ steps of a trace.

$$\mathcal L_{\mathrm{pos}}=\frac1L\sum_{t=1}^L \ell(u_t).$$

Ordinary cross-entropy uses $\ell(u)=-\log u$. Focal loss downweights confident correct predictions. Generalized cross-entropy limits the penalty for a label that the model assigns very low probability.

$$\ell_{\mathrm{focal}}(u)=-(1-u)^\gamma\log u,\qquad
\ell_{\mathrm{GCE}}(u)=\frac{1-u^r}{r},\quad r>0.$$

The [DiMA manuscript](bibliography.html#dima) uses this input-driven recurrence with a fixed one-hot start, focal loss for clean traces and generalized cross-entropy for noisy traces. Its batch reduction averages over all observed positions. The [forward lab](forward-lab.html) uses summed ordinary cross-entropy so that its two log scores share a scale.

## Learning the start and encouraging fewer states

Another choice is to learn the initial distribution $s_0$ with a softmax and minimize squared error against one-hot targets $e_{y_t}$. A penalty on the entropy of the average state occupancy encourages the use of fewer states.

$$\bar s=\frac{1}{L+1}\sum_{t=0}^L s_t,\qquad
H(\bar s)=-\sum_i\bar s_i\log\bar s_i,$$

$$\mathcal L=\sum_{t=1}^L\lVert p_t-e_{y_t}\rVert_2^2+\beta H(\bar s).$$

A deterministic run spending equal time in A and B has $H(\bar s)=\log 2$, even though every individual state vector has zero entropy. The [Google Research tutorial](bibliography.html#ref-diff2022) uses this combination of a learned start, squared error and an occupancy penalty.

## Extracting a Mealy machine

For every source and input, select one destination and one output, resolving ties consistently.

$$\hat\delta(i,a)=\arg\max_j T_a(i,j),\qquad
\hat\lambda(i,a)=\arg\max_b E_a(i,b).$$

For a learned start, select the most likely initial state too. When every row and the start are already one-hot, the recurrence follows the deterministic table exactly. Otherwise an output predicted from a mixture of states can differ from the extracted machine's reply. Recompute [behavioral metrics](metrics.html) after extraction.
