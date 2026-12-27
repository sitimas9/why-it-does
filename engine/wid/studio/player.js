(() => {
  const $ = (id) => document.getElementById(id),
    c = $('screen'),
    g = c.getContext('2d', { alpha: false });
  const data = PROJECT,
    { doc, beats, total } = data,
    fps = CATALOG.format.fps;
  const put = (id, str) => {
    $(id).textContent = str;
  };
  const showTime = (f) => (f / fps).toFixed(2);
  let index = -1,
    frame = beats[0].sample,
    lang = 'en',
    plain = false,
    base = 0,
    playing = false,
    request;
  function draw(f, language = lang, clean = plain) {
    return WIDRender.draw(g, data, CATALOG, f, language, clean);
  }
  function paint(f) {
    frame = (f + total) % total;
    const s = draw(frame),
      b = s.b;
    $('seek').value = frame;
    put('time', showTime(frame) + ' / ' + showTime(total) + 's');
    if (s.index === index) return;
    index = s.index;
    put('title', doc.topic[lang]);
    put('label', 'Adegan ' + String(index + 1).padStart(2, '0') + ' / ' + beats.length);
    put('range', showTime(b.start) + ' – ' + showTime(b.end) + ' s');
    put('speech', b[lang].split('|').join(' ') || 'Tanpa narasi');
    put('action', b.note);
    put('focus', b.scene.replaceAll('_', ' ') + '   /   ' + b.camera.replaceAll('_', ' '));
    const actions = b.characters.map(
      (p) => (p.id === 'OREN_01' ? 'Si Oren' : 'Jules') + ' · ' + p.action.replaceAll('_', ' '),
    );
    if (b.diagram) actions.push(b.diagram.replaceAll('_', ' '));
    $('actions').replaceChildren(
      ...actions.map((x) => {
        const a = document.createElement('span');
        a.textContent = x;
        return a;
      }),
    );
    for (const [j, a] of [...$('beats').children].entries())
      a.setAttribute('aria-pressed', String(j === index));
    for (const p of ['en', 'id', 'clean'])
      $(p).setAttribute('aria-pressed', String(p === 'clean' ? plain : p === lang));
  }
  function stop() {
    cancelAnimationFrame(request);
    playing = false;
    put('play', 'Putar');
  }
  function tick(now) {
    if (playing) {
      paint(Math.floor(((now - base) * fps) / 1000));
      request = requestAnimationFrame(tick);
    }
  }
  function step(n) {
    stop();
    paint(frame + n);
  }
  $('play').onclick = () => {
    if (playing) {
      stop();
      return;
    }
    playing = true;
    put('play', 'Jeda');
    if (frame === beats[0].sample) frame = 0;
    base = performance.now() - (frame * 1000) / fps;
    request = requestAnimationFrame(tick);
  };
  $('seek').max = total - 1;
  $('seek').oninput = (e) => {
    stop();
    paint(+e.target.value);
  };
  $('prev').onclick = () => step(-1);
  $('next').onclick = () => step(1);
  $('png').onclick = () => {
    stop();
    const a = document.createElement('a');
    a.download = 'EP' + doc.ep + '-' + (plain ? 'clean' : lang) + '-' + frame + '.png';
    a.href = c.toDataURL();
    a.click();
  };
  for (const l of ['en', 'id', 'clean'])
    $(l).onclick = () => {
      if (l === 'clean') plain = !plain;
      else {
        plain = false;
        lang = l;
      }
      index = -1;
      paint(frame);
    };
  beats.forEach((b, i) => {
    const el = document.createElement('button');
    el.textContent = String(i + 1).padStart(2, '0');
    el.title = b.key;
    el.onclick = () => {
      stop();
      paint(b.sample);
    };
    $('beats').append(el);
  });
  put('version', doc.canon);
  put('ep', (doc.ep ? 'EP.' + doc.ep : 'DEMO') + '  /  ' + doc.stage.toUpperCase());
  put('summary', '1080 × 1920   ·   ' + fps + ' fps   ·   ' + total + ' frame');
  window.addEventListener('error', (e) => put('warning', e.message));
  window.WIDReady = (async () => {
    if (WIDCast.version !== doc.canon) throw Error('Versi tokoh berbeda');
    const faces = await document.fonts.load('850 60px M29');
    if (!faces.length) throw Error('Font Montserrat belum dimuat');
    paint(frame);
    window.WIDFrame = (f, l, clean, type = 'image/png') => {
      stop();
      draw(f, l, clean);
      return c.toDataURL(type, 0.96).split(',')[1];
    };
    return true;
  })();
})();
