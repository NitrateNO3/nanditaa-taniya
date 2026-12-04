import * as THREE from 'three'

// "What do I do now?": embers drifting in the dark that stretch into streaks
// as the question accelerates. The host element's `__warp` (0..1) is driven by
// the scroll timeline.

const VERT = /* glsl */ `
attribute vec4 aSeed;   // angle, radius, z offset, tint
attribute float aEnd;   // 0 = head, 1 = tail
uniform float uTravel;
uniform float uStretch;
uniform float uSize;
varying float vAlpha;
varying float vTint;

const float DEPTH = 60.0;

void main() {
  float z = mod(aSeed.z + uTravel, DEPTH) - DEPTH;
  float tail = aEnd * uStretch * (0.6 + aSeed.w);
  float a = aSeed.x + z * 0.012;
  vec3 p = vec3(cos(a) * aSeed.y, sin(a) * aSeed.y, z - tail);
  float near = smoothstep(0.0, -5.0, z);
  float far = smoothstep(-DEPTH, -DEPTH * 0.45, z);
  vAlpha = near * far * (1.0 - aEnd * 0.85);
  vTint = aSeed.w;
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_PointSize = uSize * (0.5 + aSeed.w) / -mv.z;
  gl_Position = projectionMatrix * mv;
}`

const FRAG = /* glsl */ `
uniform float uPoints;
uniform float uGain;
varying float vAlpha;
varying float vTint;
void main() {
  float a = 1.0;
  if (uPoints > 0.5) {
    a = smoothstep(0.5, 0.05, length(gl_PointCoord - 0.5));
  }
  vec3 col = mix(vec3(0.62, 0.30, 0.18), vec3(1.0, 0.86, 0.70), vTint);
  gl_FragColor = vec4(col, a * vAlpha * uGain);
}`

export default function createTunnelScene(el) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75))
  renderer.setClearColor(0x000000, 0)
  el.appendChild(renderer.domElement)

  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(70, 1, 0.1, 80)

  const N = 1500
  const pos = new Float32Array(N * 2 * 3)
  const seed = new Float32Array(N * 2 * 4)
  const end = new Float32Array(N * 2)
  for (let i = 0; i < N; i++) {
    const angle = Math.random() * Math.PI * 2
    const radius = 1.6 + Math.pow(Math.random(), 0.7) * 11
    const z = Math.random() * 60
    const tint = Math.random()
    for (let v = 0; v < 2; v++) {
      const o = (i * 2 + v) * 4
      seed[o] = angle; seed[o + 1] = radius; seed[o + 2] = z; seed[o + 3] = tint
      end[i * 2 + v] = v
    }
  }
  const geo = new THREE.BufferGeometry()
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3))
  geo.setAttribute('aSeed', new THREE.BufferAttribute(seed, 4))
  geo.setAttribute('aEnd', new THREE.BufferAttribute(end, 1))
  geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 200)

  const uniforms = {
    uTravel: { value: 0 },
    uStretch: { value: 0 },
    uSize: { value: 60 },
    uPoints: { value: 0 },
    uGain: { value: 1 },
  }
  const base = { vertexShader: VERT, fragmentShader: FRAG, transparent: true, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending }
  const lineMat = new THREE.ShaderMaterial({ ...base, uniforms: { ...uniforms, uPoints: { value: 0 }, uGain: { value: 0.9 } } })
  const pointMat = new THREE.ShaderMaterial({ ...base, uniforms: { ...uniforms, uPoints: { value: 1 }, uGain: { value: 1 } } })
  // uTravel / uStretch / uSize objects are shared between both materials
  const lines = new THREE.LineSegments(geo, lineMat)
  const points = new THREE.Points(geo, pointMat)
  lines.frustumCulled = points.frustumCulled = false
  scene.add(lines, points)

  const resize = () => {
    const w = el.clientWidth || 1
    const h = el.clientHeight || 1
    renderer.setSize(w, h, false)
    camera.aspect = w / h
    camera.updateProjectionMatrix()
    uniforms.uSize.value = 60 * renderer.getPixelRatio() * (h / 900)
  }
  resize()

  let last = 0
  let warp = 0
  return {
    resize,
    render(t) {
      const dt = Math.min(Math.max(t - last, 0), 0.05)
      last = t
      const target = el.__warp ?? 0
      warp += (target - warp) * Math.min(1, dt * 6)
      uniforms.uTravel.value += dt * (0.9 + warp * 46)
      uniforms.uStretch.value = 0.02 + warp * warp * 9
      scene.rotation.z = t * 0.03
      renderer.render(scene, camera)
    },
    dispose() {
      geo.dispose()
      lineMat.dispose()
      pointMat.dispose()
      renderer.dispose()
      renderer.domElement.remove()
    },
  }
}
