const test = require('node:test');
const assert = require('node:assert/strict');
const {target, run, fit, compare, forward} = require('../docs/assets/models');
const close = (u,v) => assert.ok(Math.abs(u-v)<1e-10, u+' != '+v);

test('trace and version space', () => {
  assert.deepEqual(run(target,'10110'), {states:[0,1,1,0,1,1],output:'01101'});
  const data = [['10110','01101']];
  assert.equal(fit(data).machines.length,8);
  data.push(['00','00']);
  assert.deepEqual(fit(data),{best:0,machines:[target]});
  data.push(['00','01']);
  assert.equal(fit(data).best,1);
});

test('split states and shortest counterexample', () => {
  const split = [[[0,0],[1,0]],[[2,1],[0,1]],[[1,1],[0,1]]];
  assert.equal(compare(target,split).witness,null);
  split[2][1][1]=0;
  assert.equal(compare(target,split).witness,'101');
});

test('exhaustive check of shortest witnesses for binary two-state candidates', () => {
  const words = Array.from({length:31},(_,i)=>(i+1).toString(2).slice(1));
  for (const m of fit([]).machines) {
    const first = words.find(w=>run(target,w).output!==run(m,w).output);
    assert.equal(compare(target,m).witness,first??null);
  }
});

test('conditioned likelihood equals explicit sum over paths', () => {
  const x='10110', y='01101', tr=.15, em=.1;
  let joint=0;
  for(let id=0;id<2**x.length;id++) {
    let mass=1,s=0;
    for(let i=0;i<x.length;i++) {
      const next = (id>>i)&1;
      mass *= (s===+y[i]?1-em:em)*((s^+x[i])===next?1-tr:tr);
      s=next;
    }
    joint+=mass;
  }
  const f=forward(x,y,tr,em);
  close(Math.exp(-f.nll),joint);
  close(f.steps[2].p,.696);
  close(f.steps[2].c,10/13);
  const g=forward(x,'00101',tr,em);
  close(f.steps[2].p,g.steps[2].p);
  assert.notEqual(f.steps[2].c,g.steps[2].c);
  const h=forward(x,y,0,em);
  close(h.nll,h.ce);
});
