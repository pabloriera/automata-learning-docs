# Automata Learning

[Open the documentation site](https://pabloriera.github.io/automata-learning-docs/)

A documentation site about learning finite-state input-output behavior from traces. Its chapter structure and lab format follow [Reading Fluency Documentation](https://github.com/habla-liaa/fluidez-lectora-docs). The examples, implementation and text were written for automata learning.

## Start here

After building the site, open `_site/index.html` in a modern browser. All computations and math rendering work offline. The generated directory is ignored by Git.

| Source | Question |
|---|---|
| [Overview](docs/index.md) | What does it mean to learn an automaton? |
| [Learning from traces](docs/project.md) | What do the data leave undetermined? |
| [Definitions Summary](docs/definitions.md) | What changes across the five model families? |
| [WFST](docs/wfst.md) | How can we learn path scores for an ASR decoder? |
| [Probabilistic automata](docs/probabilistic-automata.md) | How do acceptance probabilities differ from stochastic replies? |
| [IOHMM](docs/iohmm.md) | How do earlier replies affect the state posterior? |
| [HMM](docs/hmm.md) | How can hidden states generate observations without a separate input? |
| [Mealy machines](docs/machines.md) | How do transition and emission tables describe a transducer? |
| [Learning algorithms](docs/learning.md) | How do enumeration, merging, queries and gradient methods differ? |
| [Metrics and equivalence](docs/metrics.md) | How can two machines agree on every input? |
| [Trace lab](docs/trace-lab.md) | Which of 256 tables explain the observations? |
| [Forward lab](docs/forward-lab.md) | What changes when the second observation flips? |
| [Glossary](docs/knowledge/index.md) and [BibTeX](docs/knowledge/references.bib) | Which conventions and sources are used? |

The trace lab fits machines exactly by enumeration. The forward lab evaluates fixed parameters. It does not train a model or reproduce a benchmark. All examples are synthetic.

## Build and test

Use Python 3.10+, Pandoc 3.x and Node.js 20+. No pip or npm dependencies are required for the build and core checks.

```sh
python3 scripts/build_site.py
python3 tests/check_site.py
node --test tests/*.test.js
python3 -m http.server 8000 --bind 127.0.0.1 --directory _site
```

Open [the local site](http://127.0.0.1:8000/). The Python script runs Pandoc to convert Markdown and TeX to HTML and MathML. Edit the sources under `docs/`. Page order is controlled by `GROUPS` in the build script. The lab calculations live in `docs/assets/models.js`, separate from the page controls in `docs/assets/site.js`.

## GitHub Pages

The [workflow](.github/workflows/static.yml) builds and tests pull requests. Pushes to `main` and manual runs on `main` also deploy the generated site when Pages is configured. Select **Settings → Pages → Build and deployment → GitHub Actions** on the destination repository before deploying. Check the intended visibility of the site before enabling Pages. Only the contents of `_site/` enter the deployment artifact.
