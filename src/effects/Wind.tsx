import { useEffect, useLayoutEffect, useRef } from 'react'
import { useNight } from '../data/night'
import type { Painting } from './plants'

const MAX = 12
const STIFFNESS = 30
const DAMPING = 5

const vertex = `#version 300 es
in vec2 corner;
out vec2 uv;
void main() {
  uv = vec2(corner.x, 1.0 - corner.y);
  gl_Position = vec4(corner * 2.0 - 1.0, 0.0, 1.0);
}`

// Cada planta se dobla más cuanto más lejos está de su maceta. Se mueve solo su silueta, sobre el fondo ya limpio.
const fragment = `#version 300 es
precision highp float;
uniform sampler2D painting;
uniform sampler2D back;
uniform vec4 plants[${MAX}];
uniform float gusts[${MAX}];
uniform int count;
uniform float time;
uniform float ratio;
in vec2 uv;
out vec4 color;
float leaves(vec2 point) {
  return texture(back, vec2(point.x, clamp(point.y, 0.002, 0.998) * 0.5 + 0.5)).r;
}
void main() {
  float shift = 0.0;
  for (int i = 0; i < count; i++) {
    vec4 plant = plants[i];
    float up = (plant.y - uv.y) / plant.w;
    float side = abs(uv.x - plant.x) / plant.z;
    if (up <= 0.0 || up >= 1.15 || side >= 1.0) continue;
    float weight = pow(up, 1.4) * (1.0 - smoothstep(0.85, 1.15, up)) * (1.0 - smoothstep(0.6, 1.0, side));
    float seed = float(i) * 1.7;
    float breeze = sin(time * 1.2 + uv.x * 14.0 + seed) * 0.6 + sin(time * 2.1 + seed * 2.0) * 0.4;
    float flutter = sin(time * 4.2 + uv.x * 90.0 + uv.y * 70.0) * 0.14;
    float reach = min(abs(plant.w) * ratio, 0.12);
    shift += weight * reach * (gusts[i] + (breeze + flutter) * 0.03);
  }
  color = texture(painting, uv);
  // Contra el borde del dibujo no hay más hoja para mostrar.
  shift *= smoothstep(0.0, 0.03, uv.x) * smoothstep(0.0, 0.03, 1.0 - uv.x);
  if (shift == 0.0) return;
  vec2 moved = vec2(uv.x - shift, uv.y);
  // Al doblarse, borra también el contorno que rodea a la planta.
  vec2 edge = vec2(ratio, 1.0) * 0.0035;
  float around = max(
    max(leaves(uv + edge), leaves(uv - edge)),
    max(leaves(uv + edge * vec2(1.0, -1.0)), leaves(uv + edge * vec2(-1.0, 1.0)))
  );
  float hole = max(leaves(uv), around * smoothstep(0.0008, 0.003, abs(shift)));
  vec4 behind = texture(back, vec2(uv.x, clamp(uv.y, 0.002, 0.998) * 0.5));
  color = mix(color, behind, smoothstep(0.12, 0.45, hole));
  color = mix(color, texture(painting, moved), smoothstep(0.25, 0.75, leaves(moved)));
}`

function compile(gl: WebGL2RenderingContext) {
  const program = gl.createProgram()
  for (const [type, source] of [
    [gl.VERTEX_SHADER, vertex],
    [gl.FRAGMENT_SHADER, fragment],
  ] as const) {
    const shader = gl.createShader(type)!
    gl.shaderSource(shader, source)
    gl.compileShader(shader)
    gl.attachShader(program, shader)
  }
  gl.linkProgram(program)
  return gl.getProgramParameter(program, gl.LINK_STATUS) ? program : null
}

/**
 * Viento sobre la pintura del `<picture>` anterior: las plantas se mecen solas y se sacuden al pasarles el mouse.
 * Sin WebGL queda la imagen de siempre.
 */
export default function Wind({ painting, className }: { painting: Painting; className: string }) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const night = useNight()
  const dark = useRef(night)

  // Al cambiar entre día y noche se esconde hasta volver a dibujarse: mientras, se ve la imagen nueva.
  useLayoutEffect(() => {
    dark.current = night
    canvas.current!.style.opacity = '0'
  }, [night])

  useEffect(() => {
    const node = canvas.current!
    const image = node.previousElementSibling!.querySelector('img')!
    const back = new Image()
    const still = matchMedia('(prefers-reduced-motion: reduce)')

    let gl: WebGL2RenderingContext | null = null
    let program: WebGLProgram | null = null
    let source = ''
    let view = painting.wide
    let springs = view.plants.map(() => ({ bend: 0, speed: 0 }))
    let visible = false
    let frame = 0
    let last = 0

    function prepare() {
      if (!gl) {
        gl = node.getContext('webgl2', { alpha: true, antialias: false })
        program = gl && compile(gl)
        if (!gl || !program) return false
        gl.useProgram(program)
        gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), gl.STATIC_DRAW)
        const corner = gl.getAttribLocation(program, 'corner')
        gl.enableVertexAttribArray(corner)
        gl.vertexAttribPointer(corner, 2, gl.FLOAT, false, 0, 0)
        for (const [unit, name] of ['painting', 'back'].entries()) {
          gl.uniform1i(gl.getUniformLocation(program, name), unit)
          gl.activeTexture(gl.TEXTURE0 + unit)
          gl.bindTexture(gl.TEXTURE_2D, gl.createTexture())
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
        }
      }
      if (!program) return false
      // La imagen cambia al girar el celular o al hacerse de noche: ahí se cargan sus propias plantas.
      if (source !== image.currentSrc) {
        const ratio = image.naturalHeight / image.naturalWidth
        view = ratio > 2 && painting.long ? painting.long : ratio > 1 ? painting.tall : painting.wide
        const behind = dark.current ? view.nightBack : view.back
        if (back.getAttribute('src') !== behind) back.src = behind
        if (!back.complete || !back.naturalWidth) return false
        source = image.currentSrc
        for (const [unit, picture] of [image, back].entries()) {
          gl.activeTexture(gl.TEXTURE0 + unit)
          gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, picture)
        }
        springs = view.plants.map(() => ({ bend: 0, speed: 0 }))
        gl.uniform4fv(
          gl.getUniformLocation(program, 'plants'),
          view.plants.flat().map((value) => value / 100),
        )
        gl.uniform1i(gl.getUniformLocation(program, 'count'), view.plants.length)
        gl.uniform1f(gl.getUniformLocation(program, 'ratio'), image.naturalHeight / image.naturalWidth)
      }
      return true
    }

    function draw(now: number) {
      frame = requestAnimationFrame(draw)
      if (!image.complete || !image.naturalWidth) return
      const calm = springs.every((spring) => Math.abs(spring.speed) < 0.004)
      // La brisa suave alcanza con 30 cuadros por segundo.
      if (calm && now - last < 30) return
      const step = Math.min((now - last) / 1000, 0.033)
      last = now
      for (const spring of springs) {
        spring.speed += (-spring.bend * STIFFNESS - spring.speed * DAMPING) * step
        spring.bend += spring.speed * step
      }
      if (!prepare() || !gl || !program) return

      const width = Math.round(Math.min(node.clientWidth * devicePixelRatio, image.naturalWidth))
      const height = Math.round((width * node.clientHeight) / node.clientWidth)
      if (node.width !== width || node.height !== height) {
        node.width = width
        node.height = height
        gl.viewport(0, 0, width, height)
      }
      gl.uniform1fv(
        gl.getUniformLocation(program, 'gusts'),
        springs.map((spring) => spring.bend),
      )
      gl.uniform1f(gl.getUniformLocation(program, 'time'), (now / 1000) % 3600)
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)
      node.style.opacity = ''
    }

    function push(spring: { speed: number }, force: number) {
      spring.speed = Math.max(-0.4, Math.min(0.4, spring.speed + force))
    }

    function onPointer(event: PointerEvent) {
      if (!frame) return
      const tap = event.type === 'pointerdown'
      const force = tap ? (Math.random() < 0.5 ? -0.35 : 0.35) : event.movementX * 0.006
      const box = node.getBoundingClientRect()
      const x = ((event.clientX - box.left) / box.width) * 100
      const y = ((event.clientY - box.top) / box.height) * 100
      view.plants.forEach(([px, py, half, tall], index) => {
        const up = (py - y) / tall
        if (up > 0 && up < 1.1 && Math.abs(x - px) < half) push(springs[index], force)
      })
    }

    // Bajar rápido también levanta un poco de aire.
    let lastScroll = scrollY
    function onScroll() {
      const force = Math.max(-0.06, Math.min(0.06, (scrollY - lastScroll) * 0.0007))
      lastScroll = scrollY
      if (frame) for (const spring of springs) push(spring, force)
    }

    function update() {
      const run = visible && !still.matches
      if (run && !frame) frame = requestAnimationFrame(draw)
      if (!run) {
        cancelAnimationFrame(frame)
        frame = 0
      }
      node.style.visibility = still.matches ? 'hidden' : ''
    }
    function onLost() {
      visible = false
      observer.disconnect()
      update()
      node.style.visibility = 'hidden'
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      update()
    })
    observer.observe(node)
    still.addEventListener('change', update)
    node.addEventListener('webglcontextlost', onLost)
    addEventListener('pointermove', onPointer, { passive: true })
    addEventListener('pointerdown', onPointer, { passive: true })
    addEventListener('scroll', onScroll, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      still.removeEventListener('change', update)
      node.removeEventListener('webglcontextlost', onLost)
      removeEventListener('pointermove', onPointer)
      removeEventListener('pointerdown', onPointer)
      removeEventListener('scroll', onScroll)
    }
  }, [painting])

  return <canvas ref={canvas} className={className} aria-hidden="true" />
}
