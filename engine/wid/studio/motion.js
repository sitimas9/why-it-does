// Pure time sampling. No player state, wall clock, previous frame or random seed.
(() => {
  const { smooth, band, mix } = WIDIllustration,
    sin = Math.sin;
  const clamp = (v) => Math.max(0, Math.min(1, v));
  const O = 'OREN_01',
    J = 'JULES_01';
  function pose(actor, t, dt, length, id, physics) {
    const gaze = id === J ? 0.68 : -0.68,
      blink = band((t + (id === J ? 0 : 1.2)) % 4.9, 2, 2.08, 2.13, 2.25);
    const base = { t, gaze, blink, lookY: id === J ? 0.36 : -0.15, pose: 'idle', amount: 0 };
    if (!actor) return base;
    const a = dt - actor.offset,
      d = length - actor.offset;
    const sharp = ['blink', 'startle', 'hiccup', 'sneeze'].includes(actor.pose);
    const span = sharp
      ? Math.min(d, actor.pose === 'blink' ? 0.45 : actor.pose === 'hiccup' ? 0.62 : 1.12)
      : d;
    const r = clamp(a / span);
    const onset = actor.hold
      ? band(a, 0, Math.min(0.21, d * 0.23), Math.max(d * 0.82, d - 0.24), d)
      : sharp
        ? band(r, 0, 0.115, 0.46, 1)
        : band(a, 0, Math.min(0.38, d * 0.23), Math.max(d * 0.75, d - 0.38), d);
    // The paw and the end of the handle share the same displacement during contact.
    let amount = onset;
    if (actor.action === 'push_object' || actor.action === 'tap_radio') {
      const { reach, release } = physics;
      amount =
        0.33 * smooth(0.04, reach, a) + 0.67 * smooth(reach, release, a) - smooth(release + 0.05, 1.1, a);
    }
    return {
      t,
      pose: actor.pose,
      amount: clamp(amount * (actor.amount ?? 1)),
      gaze: mix(gaze, actor.gaze ?? gaze, onset),
      lookY: mix(base.lookY, actor.lookY ?? base.lookY, onset),
      blink: Math.max(blink, (actor.blink ?? 0) * onset),
    };
  }
  function falling(b, p, x) {
    if (!b.drop) return null;
    const dt = x - b.drop.release,
      lag = x - b.drop.impact;
    const reach = p.catX + (351 - 600 - 226 * 0.33) * p.scale * 0.7;
    const handle = b.drop.prop === 'pan' ? 144 : b.drop.prop === 'spoon' ? 88 : 47;
    const distance = 226 * 0.67 * p.scale * 0.7;
    const push = smooth(p.reach, b.drop.release - b.actors[O].offset, x - b.actors[O].offset);
    const rest = resting(p, b.drop.prop, b.drop.slot),
      start = reach - handle,
      q = clamp(dt / (b.drop.impact - b.drop.release));
    const bounce = lag > 0 ? Math.max(0, 1 - ((lag - 0.12) / 0.12) ** 2) : 0;
    const y = dt <= 0 ? p.counter : lag < 0 ? p.counter + 0.5 * p.gravity * dt * dt : rest.y - 37 * bounce;
    return {
      name: b.drop.prop,
      x: start - distance * push + (rest.x - (start - distance) + 14) * q - 14 * smooth(0, 0.24, lag),
      y,
      angle: -0.14 * push - 2 * Math.PI * q + 0.14 * smooth(0, 0.23, lag) + bounce * 0.28,
      lag,
      contact: push,
    };
  }
  const two = [540, 920, 1];
  function resting(p, k, slot = 0) {
    if (slot) return { x: 503 + slot * 165, y: p.floor + p.landingOffset };
    return {
      x: p.catX + (125 - 600) * p.scale * 0.7 - ({ pan: 144, spoon: 88 }[k] || 47) - 43,
      y: p.floor + p.landingOffset,
    };
  }
  function target(b, f, dt, duration) {
    switch (b.camera) {
      case 'oren_close':
        return [784, 927, 1.66];
      case 'jules_close':
        return [312, 661, 1.68];
      case 'arm':
        return [420, 888, 1.97];
      case 'counter':
        return [644, 985, 1.52];
      case 'push_in':
        return [518, 810, 1.03 + 0.33 * smooth(0, duration, dt)];
      case 'follow_falling_object': {
        const amt = smooth(0.045, Math.min(0.63, duration - b.drop.impact), dt - b.drop.impact);
        const fly = smooth(b.drop.release - 0.08, b.drop.impact, dt);
        return [
          mix(537 - 49 * fly, 540, amt),
          mix(794 + 694 * fly, 897, amt),
          mix(1.11 + 0.31 * fly, 1, amt),
        ];
      }
      default:
        return two;
    }
  }
  function sample(data, c, frame) {
    if (!Number.isInteger(frame) || frame < 0 || frame >= data.total) throw Error('Frame di luar rentang');
    const i = data.beats.findIndex((b) => b.end > frame),
      b = data.beats[i];
    const P = c.physics,
      fps = c.format.fps,
      t = frame / fps,
      dt = (frame - b.start) / fps,
      d = b.frames / fps;
    const fall = falling(b, P, dt);
    let camera = target(b, fall, dt, d);
    const before = data.beats[i - 1],
      blend = Math.min(0.48, d * 0.35);
    if (before && dt < blend) {
      const len = before.frames / fps,
        prev = target(before, falling(before, P, len), len, len);
      camera = camera.map((v, j) => mix(prev[j], v, smooth(0, blend, dt)));
    }
    if (i === data.beats.length - 1) {
      const first = data.beats[0],
        begin = target(first, falling(first, P, 0), 0, first.frames / fps);
      camera = camera.map((v, j) => mix(v, begin[j], smooth(d - blend, d, dt)));
    }
    const damp = 1 - smooth(data.total / fps - 0.5, data.total / fps, t);
    camera[0] += 5 * sin(t * 1.18) * damp;
    camera[1] += 4 * sin(t * 1.37) * damp;
    const actors = {};
    for (const id of [J, O]) actors[id] = pose(b.actors[id], t, dt, d, id, P);
    if (b.drop && b.actors[J]?.after === 'impact' && dt < b.actors[J].offset) {
      actors[J].pose = 'curious';
      actors[J].amount = 1 - smooth(b.drop.release, b.actors[J].offset, dt);
    }
    return { frame, t, dt, d, r: dt / d, index: i, b, fall, camera, actors, P };
  }
  window.WIDMotion = Object.freeze({ sample, falling, resting });
})();
