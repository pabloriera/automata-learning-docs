# DiMA and IOHMMs

Two models can use the same parameters and still assign different scores to the same trace. The key question is whether seeing an output changes the state distribution used for the next prediction.

## Shared parameters

For input $a$, source $i$, destination $j$ and output $b$, let $A$ and $B$ be unconstrained logits.

$$ A\in\mathbb R^{I\times K\times K}, \qquad B\in\mathbb R^{I\times K\times O}. $$

Normalize the last index of each tensor separately.

$$T_a(i,j)=\frac{\exp A_{aij}}{\sum_{k=1}^K\exp A_{aik}},\qquad
E_a(i,b)=\frac{\exp B_{aib}}{\sum_{r=1}^O\exp B_{air}}.$$

Throughout this comparison, outputs depend on the source state. The original Bengio–Frasconi formulation uses the updated state for the output. We hold the source convention fixed here so that the effect of conditioning is visible.

## Input-driven prediction

Set $s_0$ to a one-hot row vector at the start state. With $a=x_t$ compute

$$p_t=s_{t-1} E_a,\qquad s_t=s_{t-1}T_a.$$

The observed $y_t$ enters the loss. It never changes $s_t$ for fixed parameters. For $u_t=p_t(y_t)$ the position-wise objective is

$$\mathcal L_{\mathrm{pos}}=\frac1L\sum_{t=1}^L \ell(u_t).$$

Cross-entropy uses $\ell(u)=-\log u$. The DiMA formulation uses focal loss for clean logs and generalized cross-entropy for noisy labels. Their respective forms are

$$\ell_{\mathrm{focal}}(u)=-(1-u)^\gamma\log u,\qquad
\ell_{\mathrm{GCE}}(u)=\frac{1-u^r}{r},\quad r>0.$$

For comparison, the lab uses plain cross-entropy and reports **sums** in natural log units. This isolates a single change in the recurrence.

## Output-conditioned prediction

Let $\alpha_0=s_0$ and $e_t=E_{x_t}(:,y_t)^\top$ be the row of emission likelihoods. Weight each possible source by how well it explains the observed symbol, normalize, then move.

$$c_t=\sum_i\alpha_{t-1}(i)e_t(i),\qquad
\alpha_t=\frac{\alpha_{t-1}\odot e_t}{c_t}T_{x_t}.$$

Here $c_t=P(y_t\mid x_{1:t},y_{1:t-1})$. For exogenous inputs and unit final weights, summing over hidden paths gives

$$P(y_{1:L}\mid x_{1:L})=\prod_{t=1}^L c_t,\qquad
\mathcal L_{\mathrm{seq}}=-\sum_{t=1}^L\log c_t.$$

If emissions depend on the destination instead, first compute $v_t=\alpha_{t-1}T_{x_t}$ and then normalize $v_t\odot e_t$. In the general joint kernel use the matrix with entries $W_{x_t}(i,j,y_t)$ directly.

## Where the numbers separate

In the [forward lab](forward-lab.html) each intended transition fails with probability 0.15 and each output flips independently with probability 0.10. After the first input, both methods assign state B probability 0.85. The second input is 0 and the second output is 1.

$$c_2=0.15(0.10)+0.85(0.90)=0.78.$$

The filtered posterior on B before the transition is $0.85(0.90)/0.78\approx0.981$. After the transition the two masses are

$$s_2(B)=0.15+0.70(0.85)=0.745,$$

$$\alpha_2(B)=0.15+0.70(0.981)\approx0.837.$$

At step three the two predictors assign the observed 1 probabilities **0.696** and **0.769**. If the starting state and all transitions are deterministic and the observations have positive probability, conditioning cannot move mass to a different state. Try zero transition error.

## How learning uses the forward pass

A forward pass suffices to evaluate the sequence likelihood. For maximum likelihood by gradient descent, differentiate the negative log likelihood through that computation. Reverse-mode differentiation propagates information backward. Adam chooses updates using those gradients.

In EM the E-step instead computes expected transition and emission counts using forward and backward messages. For example, with $d_t(j)$ the likelihood of future observations after arriving at $j$, the posterior edge weight satisfies

$$\xi_t(i,j)\propto\alpha_{t-1}(i)E_{x_t}(i,y_t)T_{x_t}(i,j)d_t(j).$$

Normalize over both indices. For free categorical rows, sum these counts by input and normalize over destinations in the M-step. Sum over destinations to get source occupancies for the emission counts. Rows with zero total count require a convention such as retaining the previous row. More complex parameterizations may require a numerical M-step.

Changing EM to Adam can retain the same likelihood. Changing the recurrence to $s_t=s_{t-1}T_{x_t}$ generally changes the objective even with the same optimizer.
