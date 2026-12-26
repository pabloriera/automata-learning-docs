'use strict';
const $ = id => document.getElementById(id);
const {target, run, fit, compare, forward} = Automata;
const nameOf = n => 'ABC'[n];
$('menu').onclick = () => {
  const open = $('nav').classList.toggle('open');
  $('menu').setAttribute('aria-expanded', open);
};

function table(headers, rows) {
  const header = headers.map(h => '<th scope="col">'+h+'</th>').join('');
  const body = rows.map(row => '<tr>'+row.map(c => '<td>'+c+'</td>').join('')+'</tr>').join('');
  return '<div class="scroll"><table><thead><tr>'+header+'</tr></thead><tbody>'+body+'</tbody></table></div>';
}

function home() {
  const input = '10110', {states, output} = run(target, input);
  let t = 0;
  function show() {
    const active = states[t];
    for (const q of [0,1]) {
      $('state'+q).classList.toggle('active', q === active);
      $(nameOf(q)).setAttribute('fill', q === active ? 'white' : '#263e61');
    }
    const cells = (label, values) => '<b>'+label+'</b>'+Array.from(values, (v,i) =>
      '<span class="'+(i===t-1?'current':i<t?'past':'')+'">'+v+'</span>').join('');
    $('tape').innerHTML = cells('Input',input)+cells('Output',output)+cells('Next state',states.slice(1).map(nameOf));
    $('prev').disabled = t === 0;
    $('next').disabled = t === input.length;
    $('step').textContent = 'Step '+t+' of '+input.length+' · state '+nameOf(active);
  }
  $('prev').onclick = () => { t--; show(); };
  $('next').onclick = () => { t++; show(); };
  $('reset').onclick = () => { t=0; show(); };
  show();
}

function traceLab() {
  let matches, witness;
  const log = $('log'), pick = $('candidate');
  function show() {
    const machine = matches[Number(pick.value)];
    witness = compare(target, machine).witness;
    $('add').disabled = !witness;
    const rows = machine.flatMap((edges,i) => edges.map(([j,y],x) => [nameOf(i), x, y, nameOf(j)]));
    $('result').innerHTML = table(['Source','Input','Output','Destination'], rows) +
      (witness ? '<p>Shortest counterexample <code>'+witness+'</code></p>'+
        table(['Input','Target reply','Candidate reply'],[[witness,run(target,witness).output,run(machine,witness).output]])
        : '<p class="success">Equivalent to the target on every binary word.</p>');
  }
  function update() {
    const data = log.value.trim().split(/\n/).filter(s=>s.trim()).map(s=>s.trim().split(/\s+/));
    $('fit').hidden = true;
    $('add').disabled = true;
    if (!data.length || data.some(row=>row.length !== 2 || row[0].length !== row[1].length ||
          row.some(word=>!/^[01]+$/.test(word)))) {
      $('status').textContent = 'Use two binary words of equal length per line.';
      return;
    }
    const {best, machines} = fit(data);
    matches = machines;
    $('status').textContent = machines.length+' of 256 tables tie for best fit · '+best+
      ' wrong bit'+(best===1?'':'s')+' out of '+data.reduce((n,[x])=>n+x.length,0);
    pick.replaceChildren(...machines.map((_,i)=>new Option((i+1)+' of '+machines.length,i)));
    $('fit').hidden = false;
    show();
  }
  $('add').onclick = () => {
    const line = witness+' '+run(target,witness).output;
    if (log.value.trim().split(/\n/).some(s=>s.trim().replace(/\s+/g,' ')===line)) {
      $('status').textContent = 'The teacher already supplied this trace. Check for contradictory labels.';
      return;
    }
    log.value = log.value.trim()+'\n'+line;
    update();
  };
  $('reset').onclick = () => { log.value = log.defaultValue; update(); };
  log.oninput = update;
  pick.onchange = show;
  update();
}

function forwardLab() {
  const fmt = n => n.toFixed(3);
  const mass = n => '<span class="mass" style="--pct:'+(100*n)+'%">'+fmt(n)+'</span>';
  function update() {
    const x = $('x').value, y = $('y').value;
    $('trval').value = $('tr').value+'%';
    $('emval').value = $('em').value+'%';
    $('flip').disabled = y.length < 2 || !/^[01]+$/.test(y);
    $('result').replaceChildren();
    if (!/^[01]+$/.test(x+y) || x.length !== y.length) {
      $('status').textContent = 'Enter two binary words of the same length.';
      return;
    }
    const {steps,ce,nll} = forward(x,y,$('tr').value/100,$('em').value/100);
    $('status').textContent = 'Input-only CE  '+fmt(ce)+'   ·   Filtered NLL  '+fmt(nll)+' nats';
    $('result').innerHTML = table(['Step','x','y','p','c','s(B)','α(B)'],
      steps.map(({x,y,p,c,s,alpha},i)=>[i+1,x,y,fmt(p),fmt(c),mass(s),mass(alpha)]));
  }
  const inputs = ['x','y','tr','em'].map($);
  inputs.forEach(el=>el.oninput=update);
  $('reset').onclick = () => { inputs.forEach(el=>el.value=el.defaultValue); update(); };
  $('flip').onclick = () => {
    const y = $('y').value;
    $('y').value = y[0]+(1-Number(y[1]))+y.slice(2);
    update();
  };
  update();
}

function equivalenceLab() {
  let machine;
  function check() {
    const {witness,pairs} = compare(target,machine);
    $('status').textContent = witness ? 'Shortest counterexample · '+witness :
      'Equivalent on every input · '+pairs.length+' reachable state pairs';
    $('result').innerHTML = (witness ? table(['Input','Target','Candidate'],
      [[witness,run(target,witness).output,run(machine,witness).output]]) : '') +
      '<h3>Discovered state pairs</h3>'+table(['Access word','Target','Candidate'],
      pairs.map(([p,q,w])=>[w || 'ε',nameOf(p),nameOf(q)]));
  }
  function load() {
    const preset = $('preset').value;
    machine = preset==='copy' ? target.map(row=>row.map(edge=>edge.slice())) :
      [[[0,0],[1,0]],[[2,1],[0,1]],[[1,1],[0,preset==='fault'?0:1]]];
    const select = (i,x,k,n) => {
      const label = (k?'Output':'Next state')+' from '+nameOf(i)+' on '+x;
      const options = Array.from({length:n},(_,j)=>'<option value="'+j+'" '+
        (j===machine[i][x][k]?'selected':'')+'>'+(k?j:nameOf(j))+'</option>');
      return '<select aria-label="'+label+'" data-edge="'+[i,x,k].join(',')+'">'+options.join('')+'</select>';
    };
    $('editor').innerHTML = table(['Source','Input','Next state','Output'],machine.flatMap((row,i)=>
      row.map((_,x)=>[nameOf(i),x,select(i,x,0,machine.length),select(i,x,1,2)])));
    check();
  }
  $('editor').onchange = e => {
    const [i,x,k] = e.target.dataset.edge.split(',');
    machine[i][x][k] = Number(e.target.value);
    check();
  };
  $('preset').onchange = load;
  $('reset').onclick = load;
  load();
}

function bibliography() {
  const entries = Array.from(document.querySelectorAll('.csl-entry'));
  $('filter').oninput = () => {
    const q = $('filter').value.trim().toLowerCase();
    entries.forEach(el=>el.hidden=!el.textContent.toLowerCase().includes(q));
    $('count').textContent = entries.filter(el=>!el.hidden).length+' of '+entries.length+' references';
  };
  $('filter').oninput();
}

const actions = {index: home, 'trace-lab': traceLab, 'forward-lab': forwardLab,
                 'equivalence-lab': equivalenceLab, bibliography};
actions[document.body.dataset.page]?.();
