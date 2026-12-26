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

## From edges to probabilities

Let $I=|\Sigma|$, $K=|Q|$, $O=|\Gamma|$. An unrestricted probabilistic edge has a joint kernel

$$W_a(i,j,b)=P(q_t=j,y_t=b\mid q_{t-1}=i,x_t=a),$$

with $\sum_{j,b} W_a(i,j,b)=1$ for each $(a,i)$. The [forward lab](forward-lab.html) adopts the narrower family

$$W_a(i,j,b)=T_a(i,j) E_a(i,b).$$

This assumes conditional independence of the output and destination given the source and input. For instance, suppose an edge produces $(A,0)$ or $(B,1)$ with probability one half each. Multiplying its two marginals would assign one quarter to each of four pairs, including two impossible ones. The full kernel can also be factored as $T_a(i,j)E_a(i,j,b)$ using a destination-dependent output distribution.

## Relation to WFSTs

Give an arc from $i$ to $j$ the input label $a$, output label $b$ and weight $W_a(i,j,b)$. With sum-product weights, one start state and unit final weights, summing over matching paths gives the conditional probability of an output word for the specified input. A general weighted finite-state transducer can use other weight operations, non-normalized weights and empty labels. The correspondence above relies on one input and one output per step.

[Compare the source-state and destination-state conventions](theory.html).
