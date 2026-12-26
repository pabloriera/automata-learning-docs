# Input-output hidden Markov models

An **IOHMM** models a sequence of observations $y_{1:L}$ conditional on a supplied input sequence $x_{1:L}$. Its state is hidden. Each new observation provides evidence about which path the system followed.

For example, consider a reading task with one aligned response per prompted word. The prompt is the input, the response might be *correct* or *incorrect*, and a hidden state might represent a period of fluent or hesitant reading. The next prompt can affect both the probability of changing state and the probability of a correct reply. A latent state needs independent validation before it can be given a behavioral interpretation.

## Which state emits the output?

Use $a=x_t$, $b=y_t$, $i=q_{t-1}$ and $j=q_t$. The [original IOHMM formulation](bibliography.html#ref-bengio1994) uses the updated state to produce an output. For categorical variables the corresponding joint kernel is

$$W_a(i,j,b)=T_a(i,j)E_a(j,b).$$

Given the destination and current input, the output is independent of the source. If $\alpha_{t-1}$ is the filtered state distribution, first predict a destination distribution $v_t$, then weight it by the likelihood of the observation.

$$v_t=\alpha_{t-1}T_a,\qquad c_t=\sum_j v_t(j)E_a(j,b),$$

$$\alpha_t(j)=\frac{v_t(j)E_a(j,b)}{c_t}.$$

A source-emitting variant instead uses $W_a(i,j,b)=T_a(i,j)E_a(i,b)$. This matches the timing of a [Mealy readout](machines.html#soft). It lets us compare two prediction rules using identical parameters. The emission likelihood now weights the possible source states **before** the transition.

## Conditioning on previous outputs {#conditioning}

For this variant let $\alpha_0=\pi$ and $e_t(i)=E_{x_t}(i,y_t)$. Define $\alpha_t(j)=P(q_t=j\mid x_{1:t},y_{1:t})$. The scaling factor and updated row distribution are

$$c_t=\sum_i\alpha_{t-1}(i)e_t(i),\qquad
\alpha_t=\frac{\alpha_{t-1}\odot e_t}{c_t}T_{x_t}.$$

Here $\odot$ denotes elementwise multiplication. For a fixed externally supplied input sequence, $c_t=P(y_t\mid x_{1:t},y_{1:t-1})$. When $c_t=0$, the observation is impossible under the current parameters and the posterior is undefined. Otherwise the sequence likelihood and its negative logarithm are

$$P(y_{1:L}\mid x_{1:L})=\prod_{t=1}^L c_t,\qquad
\mathcal L_{\mathrm{seq}}=-\sum_{t=1}^L\log c_t.$$

Compare this with $s_t=s_{t-1}T_{x_t}$, which propagates the state using the inputs alone. Both predictors can be computed from the same joint model. One scores the conditional probability of each reply given the earlier replies, while the other scores each marginal separately. In general the product of those marginals differs from the joint likelihood.

## Where the numbers separate

In the [forward lab](forward-lab.html) each intended transition fails with probability 0.15 and each output flips independently with probability 0.10. For the trace **10110 → 01101**, both methods assign state B probability 0.85 after the first input. The second input is 0 and the second output is 1.

$$c_2=0.15(0.10)+0.85(0.90)=0.78.$$

The filtered posterior on B before the transition is $0.85(0.90)/0.78\approx0.981$. After the transition the two masses are

$$s_2(B)=0.15+0.70(0.85)=0.745,$$

$$\alpha_2(B)=0.15+0.70(0.981)\approx0.837.$$

At step three the two predictors assign the observed 1 probabilities **0.696** and **0.769**. If the starting state and all transitions are deterministic and the observations have positive probability, conditioning cannot move mass to a different state. Try zero transition error.

## Estimating the parameters

A forward pass suffices to evaluate the sequence likelihood. For maximum likelihood by gradient descent, differentiate the negative log likelihood through that computation. Reverse-mode differentiation propagates information backward. Adam chooses updates using those gradients.

In expectation-maximization (EM), the E-step computes expected transition and emission counts using forward and backward messages. For example, with $d_t(j)$ the likelihood of future observations after arriving at $j$, the posterior edge weight satisfies

$$\xi_t(i,j)\propto\alpha_{t-1}(i)E_{x_t}(i,y_t)T_{x_t}(i,j)d_t(j).$$

Normalize over both indices. For free categorical rows, sum these counts by input and normalize over destinations in the M-step. Sum over destinations to get source occupancies for the emission counts. Rows with zero total count require a convention such as retaining the previous row. More complex parameterizations may require a numerical M-step.

Changing EM to Adam can retain the same likelihood. Changing the recurrence to $s_t=s_{t-1}T_{x_t}$ generally changes the objective even with the same optimizer.

For the destination-emitting model, replace $E_{x_t}(i,y_t)$ by $E_{x_t}(j,y_t)$ in the edge posterior and accumulate emission counts at the destination. Removing the input dependence gives the [HMM](hmm.html).
