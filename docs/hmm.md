# Hidden Markov models

An **HMM** describes how an unobserved Markov chain generates a sequence of observations. Imagine a recording divided into short frames. We observe acoustic features at every frame, while the underlying speech or silence state remains unknown.

The HMM assigns a likelihood to the observed sequence $y_{1:L}$. An [IOHMM](iohmm.html) additionally takes an external input at every step. An ordinary HMM is recovered when every input selects the same transition and emission distributions.

## The generative model

Use $\pi$ for the distribution of the first **emitting** state $q_1$. With $K$ states, let

$$T(i,j)=P(q_t=j\mid q_{t-1}=i),\qquad E_j(b)=P(y_t=b\mid q_t=j).$$

The hidden chain is first-order Markov. Given the current state the observation is independent of other states and observations. For a finite observation alphabet, each row of $T$ and each $E_j$ sums to one. For continuous acoustic features, $E_j$ is a density. The joint likelihood is

$$P(q_{1:L},y_{1:L})=\pi(q_1)E_{q_1}(y_1)
\prod_{t=2}^L T(q_{t-1},q_t)E_{q_t}(y_t).$$

The IOHMM chapter starts at $q_0$ and transitions before the first destination emission. To match that convention, set the first emitting distribution here to $\pi_1=\pi_0T$.

## Three different inference questions

**How likely are the observations?** The forward variable $f_t(j)$ sums the joint probability of all partial paths ending at $j$.

$$f_1(j)=\pi(j)E_j(y_1),\qquad
f_t(j)=E_j(y_t)\sum_i f_{t-1}(i)T(i,j).$$

$$P(y_{1:L})=\sum_j f_L(j).$$

Use log-sum-exp or normalize the forward vector at each step and accumulate the log normalizers to avoid numerical underflow.

**Which state are we in now?** Normalize $f_t$ to obtain $P(q_t=j\mid y_{1:t})$. This is filtering. If later observations are also available, the backward message $d_t(i)=P(y_{t+1:L}\mid q_t=i)$ lets us smooth the state estimate.

$$d_L(i)=1,\qquad d_t(i)=\sum_j T(i,j)E_j(y_{t+1})d_{t+1}(j).$$

$$P(q_t=i\mid y_{1:L})=\frac{f_t(i)d_t(i)}{P(y_{1:L})}.$$

**Which complete path is most likely?** Viterbi decoding replaces the forward sum over predecessors with a maximum, records the winning predecessor at each step and traces back from the best final state. Maximizing each smoothed state marginal separately can give a different sequence.

## Example · A quiet frame

Suppose the prior probability of speech is 0.60, a speech frame is quiet with probability 0.20, and a silence frame is quiet with probability 0.90. A quiet first frame has probability $0.60(0.20)+0.40(0.90)=0.48$. The posterior probability of speech falls to $0.12/0.48=0.25$.

If speech persists with probability 0.90 and silence changes to speech with probability 0.10, the predicted speech probability before seeing the second frame is

$$0.25(0.90)+0.75(0.10)=0.30.$$

No action or prompt was supplied. The change came from observing the frame and propagating the updated state distribution.

## Learning from observation sequences

Baum–Welch is expectation-maximization for HMMs. For one sequence, let $\gamma_t(i)$ be the smoothed state occupancy and $\xi_t(i,j)$ the posterior probability of the edge from $i$ at $t$ to $j$ at $t+1$.

$$\xi_t(i,j)=\frac{f_t(i)T(i,j)E_j(y_{t+1})d_{t+1}(j)}{P(y_{1:L})}.$$

For categorical observations, the M-step normalizes expected counts.

$$T^{\mathrm{new}}(i,j)=\frac{\sum_{t=1}^{L-1}\xi_t(i,j)}{\sum_{t=1}^{L-1}\gamma_t(i)},\qquad
E_i^{\mathrm{new}}(b)=\frac{\sum_{t=1}^L\gamma_t(i)\mathbf 1[y_t=b]}{\sum_{t=1}^L\gamma_t(i)}.$$

For multiple independent sequences, pool counts before dividing and average first-step posteriors to estimate $\pi$. Retain the old row if its denominator vanishes. Another option is to parameterize the rows with logits and differentiate the forward log likelihood. Both HMMs and IOHMMs support forward scoring, forward-backward inference and gradient-based fitting.

See [Rabiner's tutorial](bibliography.html#ref-rabiner1989) for the classical speech recognition setting and [WFST composition](wfst.html) for the role of HMM structure in a larger decoder.
