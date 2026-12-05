import * as THREE from 'three'

// Hero backdrop: ribbons of copper silk drifting through stage dust.
// The form echoes the flame in her logo; pointer and scroll gently steer it.

const VERT = /* glsl */ `
uniform float uTime;
uniform float uPhase;
uniform float uAmp;
varying vec3 vN;
varying vec3 vPos;
varying vec2 vUv;

vec3 curve(float x, float w) {
  float t = uTime * 0.32 + uPhase;
  float y = sin(x * 0.55 + t) * uAmp + sin(x * 1.3 - t * 1.4) * uAmp * 0.32;
  float z = cos(x * 0.45 + t * 0.8) * uAmp * 1.3;
  float tw = x * 0.55 + t * 0.7 + sin(x * 0.9 + t) * 0.7;
  vec3 c = vec3(x, y, z);
  c.y += cos(tw) * w;
  c.z += sin(tw) * w;
  return c;
}

void main() {
  vUv = uv;
  float x = position.x;
  float w = position.y;
  vec3 p = curve(x, w);
  float e = 0.02;
  vec3 n = normalize(cross(curve(x + e, w) - p, curve(x, w + e) - p));
  vN = normalize(normalMatrix * n);
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  vPos = mv.xyz;
  gl_Position = projectionMatrix * mv;
}`

const FRAG = /* glsl */ `
uniform vec3 uA;
uniform vec3 uB;
uniform float uOpacity;
varying vec3 vN;
varying vec3 vPos;
varying vec2 vUv;

void main() {
  vec3 n = normalize(vN);
  if (!gl_FrontFacing) n = -n;
  vec3 v = normalize(-vPos);
  vec3 l = normalize(vec3(0.35, 0.85, 0.6));
  float diff = max(dot(n, l), 0.0);
  float fres = pow(1.0 - max(dot(n, v), 0.0), 2.4);
  float spec = pow(max(dot(reflect(-l, n), v), 0.0), 42.0);
  vec3 col = mix(uA * 0.16, uA, diff);
  col = mix(col, uB, fres * 0.85) + spec * vec3(1.0, 0.94, 0.82) * 0.9;
  float ends = smoothstep(0.0, 0.16, vUv.x) * smoothstep(1.0, 0.84, vUv.x);
  gl_FragColor = vec4(col, ends * uOpacity);
}`

const RIBBONS = [
  { phase: 0.0, amp: 0.95, y: 0.5, z: 0, width: 1.15, a: '#a8894f', b: '#f1e4c8', o: 1 },
  { phase: 2.1, amp: 0.7, y: -0.9, z: -1.6, width: 0.8, a: '#7d6336', b: '#d8c08f', o: 0.9 },
  { phase: 4.0, amp: 1.2, y: 1.7, z: -3.2, width: 0.6, a: '#3b4d6e', b: '#a9b6cf', o: 0.7 },
  { phase: 5.4, amp: 0.55, y: -2.1, z: -0.8, width: 0.42, a: '#cdb47f', b: '#fbf5e8', o: 0.85 },
]

export default function createRibbonScene(el) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75))
  renderer.setClearColor(0x000000, 0)
  el.appendChild(renderer.domElement)

  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 60)
  camera.position.set(0, 0, 10)

  const group = new THREE.Group()
  group.rotation.z = -0.32
  scene.add(group)

  const materials = RIBBONS.map((r) => {
    const mat = new THREE.ShaderMaterial({
      vertexShader: VERT,
      fragmentShader: FRAG,
      side: THREE.DoubleSide,
      transparent: true,
      uniforms: {
        uTime: { value: 0 },
        uPhase: { value: r.phase },
        uAmp: { value: r.amp },
        uA: { value: new THREE.Color(r.a) },
        uB: { value: new THREE.Color(r.b) },
        uOpacity: { value: r.o },
      },
    })
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(22, r.width, 320, 10), mat)
    mesh.position.set(0, r.y, r.z)
    group.add(mesh)
    return mat
  })

  // stage dust caught in the light
  const COUNT = 520
  const pos = new Float32Array(COUNT * 3)
  for (let i = 0; i < COUNT; i++) {
    pos[i * 3] = (Math.random() - 0.5) * 22
    pos[i * 3 + 1] = (Math.random() - 0.5) * 12
    pos[i * 3 + 2] = (Math.random() - 0.5) * 10
  }
  const dustGeo = new THREE.BufferGeometry()
  dustGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3))
  const dust = new THREE.Points(
    dustGeo,
    new THREE.PointsMaterial({ color: 0xf3cdaa, size: 0.035, transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending, depthWrite: false }),
  )
  dust.visible = false
  scene.add(dust)

  const pointer = { x: 0, y: 0, tx: 0, ty: 0 }
  const onMove = (e) => {
    pointer.tx = e.clientX / window.innerWidth - 0.5
    pointer.ty = e.clientY / window.innerHeight - 0.5
  }
  window.addEventListener('pointermove', onMove, { passive: true })

  const resize = () => {
    const w = el.clientWidth || 1
    const h = el.clientHeight || 1
    renderer.setSize(w, h, false)
    camera.aspect = w / h
    // keep the ribbons filling narrow (portrait) screens
    camera.position.z = w / h < 0.8 ? 13 : 10
    camera.updateProjectionMatrix()
  }
  resize()

  return {
    resize,
    render(t) {
      pointer.x += (pointer.tx - pointer.x) * 0.04
      pointer.y += (pointer.ty - pointer.y) * 0.04
      const scroll = Math.min(window.scrollY / window.innerHeight, 1.5)
      materials.forEach((m) => { m.uniforms.uTime.value = t })
      group.rotation.y = pointer.x * 0.35
      group.rotation.x = pointer.y * 0.25 + scroll * 0.35
      group.position.y = scroll * 1.6
      dust.rotation.y = t * 0.02 + pointer.x * 0.2
      dust.position.y = (t * 0.06) % 1
      renderer.render(scene, camera)
    },
    dispose() {
      window.removeEventListener('pointermove', onMove)
      group.children.forEach((m) => { m.geometry.dispose(); m.material.dispose() })
      dustGeo.dispose()
      dust.material.dispose()
      renderer.dispose()
      renderer.domElement.remove()
    },
  }
}
