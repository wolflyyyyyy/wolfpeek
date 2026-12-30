// WolfPeek · timed steps for a local, synchronous, side-effect-free sample.
// Each beat is [delay in ms, function]. Hooks can also be used with a framework.
function peekScene(stage, beats, render) {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)')
  let visible = false, mode = 'ready', i = 0
  let timer, deadline, left = 0

  function cancel() {
    if (timer == null) return
    clearTimeout(timer)
    timer = null
    left = Math.max(0, deadline - performance.now())
  }
  function set(next) {
    cancel()
    mode = next
    render(mode)
    schedule()
  }
  function schedule() {
    if (mode !== 'playing' || !visible || document.hidden || timer != null) return
    deadline = performance.now() + left
    timer = setTimeout(() => {
      timer = null
      if (mode !== 'playing' || document.hidden || !visible) return
      beats[i++][1]()
      if (mode !== 'playing') return
      if (i === beats.length) return set('done')
      left = beats[i][0]
      schedule()
    }, left)
  }
  function start() {
    cancel()
    i = 0
    left = beats[0][0]
    set('playing')
  }
  function sync() {
    if (!visible || document.hidden) return cancel()
    if (mode === 'ready' && !reduce.matches) start()
    else schedule()
  }
  function take() {
    if (mode !== 'manual') set('manual')
  }
  const events = ['pointerdown','focusin','input','keydown','click']
  events.forEach(type => stage.addEventListener(type, take, true))
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting && entry.intersectionRatio >= 0.25
    sync()
  }, {threshold: [0, 0.25]})
  observer.observe(stage)
  document.addEventListener('visibilitychange', sync)
  function preference() {
    if (reduce.matches && mode === 'playing') set('paused')
  }
  reduce.addEventListener('change', preference)
  render(mode)
  return {
    start, take,
    toggle() {
      if (mode === 'playing') set('paused')
      else if (mode === 'paused') set('playing')
      else start()
    },
    destroy() {
      cancel()
      observer.disconnect()
      document.removeEventListener('visibilitychange', sync)
      reduce.removeEventListener('change', preference)
      events.forEach(type => stage.removeEventListener(type, take, true))
    }
  }
}
