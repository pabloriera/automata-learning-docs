# Automata learning

<div class="lead">What does a system need to remember about the past to predict what it will do next?</div>

An **automaton** represents memory as a set of states. Each time the system reads a symbol, it follows a transition that can change the state or leave it unchanged. It may also produce an output. Learning an automaton means inferring those states, transitions or output rules from observations.

The central decision is which histories can share a state. If two histories lead to the same replies for every possible continuation, a deterministic machine can treat them alike. If even one continuation makes their replies differ, the machine needs to remember the distinction.

## Learning from a single trace

Imagine a device with two buttons, **0** and **1**, and a display that shows one bit after each press. You reset the device, make five presses and record the replies. The two rows together form a **trace**.

| Step | 1 | 2 | 3 | 4 | 5 |
|:---|:---:|:---:|:---:|:---:|:---:|
| Input | **1** | 0 | **1** | 1 | 0 |
| Output | **0** | 1 | **1** | 0 | 1 |

The first and third presses use the same button but produce different replies. A rule that sees only the current button cannot explain both. Something about the first two presses changed the device.

One bit of memory is enough. Start in **A**. Let **A** represent an even number of earlier ones and **B** an odd number. On each press, report the current bit, then switch states if the button was 1.

| State before the press | Reply | Next state on 0 | Next state on 1 |
|---|:---:|:---:|:---:|
| A · even | 0 | A | B |
| B · odd | 1 | B | A |

This [Mealy machine](machines.html) explains the entire trace and makes predictions for inputs of any length. For example, after **10110** it has seen three ones. It is in B, so the next reply will be 1 whichever button is pressed.

**How much of that rule did we actually observe?** The trace never shows a 0 pressed in A under this explanation. Several other machines fit the same five observations. A second trace, **00 → 00** from reset, settles the ambiguity within the class of deterministic two-state machines with a fixed start. [Learning from traces](project.html) shows how the states can be inferred and how the choice of model limits the conclusion.

## What changes when the data are noisy?

Suppose two runs from reset give different replies to the same button sequence. The device might change state unpredictably, or the recorder might occasionally flip an output bit. Those explanations make different predictions. A recording error can affect just one bit. A different state can change many future replies.

A [probabilistic automaton](probabilistic-automata.html) can distribute probability across several states. An [input-output hidden Markov model](iohmm.html) can also use the observed replies to revise the probabilities of those states. When the data consist of a single stream of observations, a [hidden Markov model](hmm.html) can instead describe how hidden states generate that stream.

## Learning a speech recognition decoder

In automatic speech recognition (ASR), a recording may contain hundreds of acoustic frames and only a few words. A training transcript tells us which words were spoken, often without saying which frames belong to each word. Several paths through a decoder can therefore explain the same transcript.

Consider a Spanish speaker who pronounces *casa* and *caza* identically. After *volvemos a*, the words *casa* and *caza* may receive similar acoustic scores. A language model can use the preceding words to favor *volvemos a casa*. The state now carries information about linguistic context as well as progress through a pronunciation.

A [weighted finite-state transducer (WFST)](wfst.html) represents competing paths and assigns them scores. A decoder designer can supply a pronunciation lexicon and the structure of the graph. A learner can estimate language-model weights from text or adjust transition scores using paired recordings and transcripts. At recognition time the decoder searches the graph for a likely word sequence.

## What is being learned?

The two-button device illustrates **structure learning**. We infer which histories need distinct states and where each transition leads. The speech decoder illustrates **parameter learning**. We can keep the graph fixed and learn how strongly the data support each path. Many systems combine both, for example by selecting which word histories to retain and estimating the probabilities of the words that follow them.

The [Definitions Summary](definitions.html) compares the models by what they read, what they produce and what their weights mean.
