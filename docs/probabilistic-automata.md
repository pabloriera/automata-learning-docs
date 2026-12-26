# Probabilistic automata

A probabilistic transition selects a destination from a distribution. After reading a prefix, the learner can track how much probability mass lies in each state. What that distribution predicts depends on whether the machine accepts a word or emits a sequence of replies.

## Acceptance at the end of a word

In the [probabilistic acceptor formulation](bibliography.html#ref-rabin1963), the input is supplied to the machine. Let $Q$ have $K$ states, let $\pi$ be the initial row distribution, and let $F\subseteq Q$ be the accepting states. Each symbol $a$ selects a row-stochastic matrix.

$$T_a(i,j)=P(q_t=j\mid q_{t-1}=i,x_t=a),\qquad \sum_j T_a(i,j)=1.$$

With $f_i=\mathbf 1[i\in F]$ and $f$ a column vector, the probability of acceptance is

$$P(\mathrm{accept}\mid x)=\pi T_{x_1}\cdots T_{x_L}f.$$

The probability is conditional on the supplied word. A model that generates a distribution over words also needs probabilities for symbol generation and a stopping rule.

### Example · Noisy parity

Let A be the initial state and B the only accepting state. A 1 should switch states and a 0 should preserve the state. Suppose either operation fails with probability 0.15.

$$T_0=\begin{pmatrix}0.85&0.15\\0.15&0.85\end{pmatrix},\qquad
T_1=\begin{pmatrix}0.15&0.85\\0.85&0.15\end{pmatrix}.$$

After **1**, the state distribution is $(0.15,0.85)$. After **10**, it is $(0.255,0.745)$. Therefore the acceptance probability for **10** is 0.745. If only accept/reject labels are observed, this scalar can be trained with binary cross-entropy.

## A reply on each transition

For input-output traces a **probabilistic transducer** extends the model with an output alphabet $\Gamma$. Given source $i$ and input $a$, draw a destination $j$ and an output $b$ together.

$$W_a(i,j,b)=P(q_t=j,y_t=b\mid q_{t-1}=i,x_t=a),$$

$$W_a(i,j,b)\geq0,\qquad \sum_{j,b}W_a(i,j,b)=1.$$

For a fixed observed pair $(a,b)$ let $M_{a,b}(i,j)=W_a(i,j,b)$. Summing over the unobserved states gives the probability of a complete output word.

$$P(y_{1:L}\mid x_{1:L})=\pi M_{x_1,y_1}\cdots M_{x_L,y_L}\mathbf 1.$$

The final column of ones allows every final state. In contrast, summing over outputs before multiplying gives $T_a=\sum_b M_{a,b}$ and tracks the state using the inputs alone.

## What does the output tell us about the next state?

Suppose a single source and input can produce exactly two equally likely outcomes, $(A,0)$ and $(B,1)$. Observing 1 identifies B with certainty. If we drew the destination and output independently from their marginals, all four pairs would have probability one quarter, including $(A,1)$ and $(B,0)$.

The joint distribution always permits the factorization

$$W_a(i,j,b)=T_a(i,j)E_a(i,j,b).$$

For positive transition probabilities, $E_a(i,j,b)=W_a(i,j,b)/T_a(i,j)$. On a zero-probability edge its value has no effect. Restricting $E$ to depend on just the source or just the destination yields the two [IOHMM conventions](iohmm.html). Setting all probability mass on one pair for each state and input gives a [deterministic Mealy machine](machines.html).

## Connection to weighted graphs

Use an arc for each nonzero $W_a(i,j,b)$, with labels $a,b$ and that probability as its weight. Use initial weights $\pi$, unit final weights and sum-product operations. The resulting [WFST](wfst.html) computes the same conditional probability. The reverse translation requires compatible normalization and timing. A transducer with arbitrary costs and empty labels need not define a synchronous probabilistic model.
