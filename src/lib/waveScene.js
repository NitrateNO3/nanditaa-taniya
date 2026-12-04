import * as THREE from 'three'

// "Still singing": a field of points rippling like sound leaving a voice.

const VERT = /* glsl */ `
uniform float uTime;
uniform float uSize;
varying float vH;

void main() {
  vec3 p = position;
  float d = length(p.xz);
  float h = sin(d * 2.6 - uTime * 1.5) * 0.42 * exp(-d * 0.16);
  h += sin(p.x * 1.1 + uTime * 0.7) * 0.14 + cos(p.z * 1.4 - uTime * 0.5) * 0.12;
  p.y += h;
  vH = h;
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_PointSize = uSize * (1.0 / -mv.z);
  gl_Position = projectionMatrix * mv;
}`

const FRAG = /* glsl */ `
varying float vH;
void main() {
  vec2 c = gl_PointCoord - 0.5;
  float a = smoothstep(0.5, 0.1, length(c));
  vec3 lo = vec3(0.42, 0.20, 0.13);
  vec3 hi = vec3(0.97, 0.80, 0.64);
  float k = clamp(vH * 1.6 + 0.5, 0.0, 1.0);
  gl_FragColor = vec4(mix(lo, hi, k), a * (0.25 + k * 0.75));
}`

export default function createWaveScene(el) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75))
  renderer.setClearColor(0x000000, 0)
  el.appendChild(renderer.domElement)

  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 60)
  camera.position.set(0, 2.6, 7.5)
  camera.lookAt(0, -0.2, 0)

  const COLS = 190
  const ROWS = 90
  const pos = new Float32Array(COLS * ROWS * 3)
  let k = 0
  for (let i = 0; i < COLS; i++) {
    for (let j = 0; j < ROWS; j++) {
      pos[k++] = (i / (COLS - 1) - 0.5) * 26
      pos[k++] = 0
      pos[k++] = (j / (ROWS - 1) - 0.5) * 13
    }
  }
  const geo = new THREE.BufferGeometry()
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3))
  const mat = new THREE.ShaderMaterial({
    vertexShader: VERT,
    fragmentShader: FRAG,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    uniforms: { uTime: { value: 0 }, uSize: { value: 26 } },
  })
  const points = new THREE.Points(geo, mat)
  scene.add(points)

  const resize = () => {
    const w = el.clientWidth || 1
    const h = el.clientHeight || 1
    renderer.setSize(w, h, false)
    camera.aspect = w / h
    camera.updateProjectionMatrix()
    mat.uniforms.uSize.value = 26 * renderer.getPixelRatio() * (h / 900)
  }
  resize()

  return {
    resize,
    render(t) {
      mat.uniforms.uTime.value = t
      points.rotation.y = Math.sin(t * 0.08) * 0.25
      renderer.render(scene, camera)
    },
    dispose() {
      geo.dispose()
      mat.dispose()
      renderer.dispose()
      renderer.domElement.remove()
    },
  }
}
