// Machines are indexed by [source state][input] and store [destination, output].
const Automata = (() => {
  const target = [[[0,0],[1,0]], [[1,1],[0,1]]];

  function run(machine, input) {
    let q = 0, output = '';
    const states = [q];
    for (const x of input) {
      const [next, y] = machine[q][x];
      output += y;
      q = next;
      states.push(q);
    }
    return {states, output};
  }

  // Breadth-first order gives a shortest distinguishing word.
  function compare(a, b) {
    const queue = [[0, 0, '']], seen = new Set(['0,0']);
    for (const [i, j, prefix] of queue) {
      for (const x of [0,1]) {
        const [p, u] = a[i][x], [q, v] = b[j][x];
        if (u !== v) return {witness: prefix + x, pairs: queue};
        const key = [p,q].join(',');
        if (!seen.has(key)) {
          seen.add(key);
          queue.push([p, q, prefix + x]);
        }
      }
    }
    return {witness: null, pairs: queue};
  }

  function decode(id) {
    const row = i => [(id >> (2*i)) & 1, (id >> (2*i+1)) & 1];
    return [[row(0), row(1)], [row(2), row(3)]];
  }

  function fit(traces) {
    let best = Infinity, machines = [];
    for (let id = 0; id < 256; id++) {
      const machine = decode(id);
      let errors = 0;
      for (const [x, y] of traces) {
        const guess = run(machine, x).output;
        for (let t = 0; t < x.length; t++) errors += Number(guess[t] !== y[t]);
      }
      if (errors < best) {
        best = errors;
        machines = [];
      }
      if (errors === best) machines.push(machine);
    }
    return {best, machines};
  }

  // The target flips its state on a 1. Each transition and emission can err
  // independently. alpha and s store the mass of state B, with A implicit.
  function forward(input, output, transitionError, emissionError) {
    let s = 0, alpha = 0, ce = 0, nll = 0;
    const steps = [];
    for (let t = 0; t < input.length; t++) {
      const x = Number(input[t]), y = Number(output[t]);
      const move = b => transitionError + (1 - 2*transitionError) * (x ? 1-b : b);
      const eB = y ? 1-emissionError : emissionError, eA = 1-eB;
      const p = (1-s)*eA + s*eB, c = (1-alpha)*eA + alpha*eB;
      ce -= Math.log(p);
      nll -= Math.log(c);
      s = move(s);
      alpha = move(alpha*eB/c);
      steps.push({x,y,p,c,s,alpha});
    }
    return {steps, ce, nll};
  }
  return {target, run, fit, compare, forward};
})();
if (typeof module !== 'undefined') module.exports = Automata;
