# Learning from traces

A black box takes a bit and returns a bit each time you press a button. It has a reset switch. You can record the buttons and the replies, but you cannot see its internal memory.

| Step | Button | Reply | Earlier 1s |
|---:|:---:|:---:|---:|
| 1 | 1 | 0 | 0 |
| 2 | 0 | 1 | 1 |
| 3 | 1 | 1 | 1 |
| 4 | 1 | 0 | 2 |
| 5 | 0 | 1 | 3 |

The same button produces different replies. A memoryless deterministic model fails on steps 1 and 3. A one-bit memory suffices. Store whether the number of earlier ones is odd and report that bit before updating it.

## What did the log leave open?

This run never tries a 0 in the initial state. A machine that emits 1 on that edge would fit just as well. Even a machine with the right output there might move to the wrong state. Reset and try **00**. The first reply probes the output, and the second can expose the transition.

In the [trace lab](trace-lab.html), start with the example and add a line containing **00 00**. Count the machines left. The result depends on the hypothesis class. A sufficiently large machine can memorize every training prefix and behave arbitrarily elsewhere.

## Two kinds of access

**Passive learning** starts with a fixed set of recorded traces. The machine must generalize to unseen inputs. A trace includes a reset boundary, so concatenating logs can change the problem.

**Active learning** lets the learner request new behavior. A membership query in DFA learning asks whether a word belongs to a language. For Mealy learning an output query returns the output word. An equivalence query asks a teacher to confirm a hypothesis or supply a counterexample. With only a physical device, a finite test campaign usually gives weaker evidence.

## What counts as success?

For a simulator with a known finite target, we can prove equality of behavior by [exploring pairs of states](metrics.html). For recorded data we can estimate performance on held-out traces. Group traces by device or session before splitting when nearby logs share long prefixes. Record the reset convention and distinguish wrong output labels from missing input events. A missing input can affect every subsequent prediction.
