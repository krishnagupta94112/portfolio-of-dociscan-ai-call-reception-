import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import type { CallStatus } from '../utils/demoProtocol';

export interface VoiceOrb3DProps {
  visitorLevel: number;
  agentLevel: number;
  callStatus: CallStatus;
  size?: 'hero' | 'demo';
}

function detectSoftwareGl(): boolean {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) ?? '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

function createFibonacciSpherePositions(count: number, radius: number): Float32Array {
  const positions = new Float32Array(count * 3);
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < count; i++) {
    const y = 1 - (i / (count - 1)) * 2;
    const r = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = goldenAngle * i;
    positions[i * 3] = Math.cos(theta) * r * radius;
    positions[i * 3 + 1] = y * radius;
    positions[i * 3 + 2] = Math.sin(theta) * r * radius;
  }
  return positions;
}

export default function VoiceOrb3D({
  visitorLevel,
  agentLevel,
  callStatus,
  size = 'hero',
}: VoiceOrb3DProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [webglUnavailable, setWebglUnavailable] = useState(false);

  const liveStateRef = useRef({
    visitorLevel: 0,
    agentLevel: 0,
    callStatus: 'idle' as CallStatus,
    pointerX: 0,
    pointerY: 0,
  });

  useEffect(() => {
    liveStateRef.current.visitorLevel = visitorLevel;
    liveStateRef.current.agentLevel = agentLevel;
    liveStateRef.current.callStatus = callStatus;
  }, [visitorLevel, agentLevel, callStatus]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareGl();
    const isMobile = window.innerWidth < 768;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglUnavailable(true);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);

    const width = Math.max(container.clientWidth, 240);
    const height = Math.max(container.clientHeight, 240);
    renderer.setSize(width, height);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTarget = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(0, 0, size === 'hero' ? 5.1 : 5.3);

    // Three-point monochrome lighting rig
    const keyLight = new THREE.DirectionalLight(0xffffff, 2.0);
    keyLight.position.set(4, 5, 5);
    scene.add(keyLight);

    const fillLight = new THREE.HemisphereLight(0xf4f4f5, 0x18181b, 0.9);
    scene.add(fillLight);

    const rimLight = new THREE.DirectionalLight(0xe4e4e7, 1.5);
    rimLight.position.set(-4, -3, -4);
    scene.add(rimLight);

    // Composite 3D Voice Orb Group (5 distinct sub-parts)
    const orbGroup = new THREE.Group();
    scene.add(orbGroup);

    // Part 1: Inner crystalline obsidian core
    const coreGeom = new THREE.IcosahedronGeometry(0.92, isMobile ? 2 : 3);
    const coreMat = new THREE.MeshPhysicalMaterial({
      color: 0x121214,
      metalness: 0.85,
      roughness: 0.22,
      clearcoat: 1.0,
      clearcoatRoughness: 0.12,
      flatShading: true,
    });
    const coreMesh = new THREE.Mesh(coreGeom, coreMat);
    orbGroup.add(coreMesh);

    // Part 2: Subtle inner wireframe lattice
    const latticeGeom = new THREE.IcosahedronGeometry(1.06, 2);
    const latticeMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      wireframe: true,
      transparent: true,
      opacity: 0.14,
      roughness: 0.65,
      metalness: 0.2,
    });
    const latticeMesh = new THREE.Mesh(latticeGeom, latticeMat);
    orbGroup.add(latticeMesh);

    // Part 3: Particle cloud shell with custom GLSL audio-wave shader
    const particleCount = isMobile ? 720 : 1850;
    const basePositions = createFibonacciSpherePositions(particleCount, 1.48);
    const particleGeom = new THREE.BufferGeometry();
    particleGeom.setAttribute('position', new THREE.BufferAttribute(basePositions, 3));

    const seeds = new Float32Array(particleCount);
    for (let i = 0; i < particleCount; i++) {
      seeds[i] = (i * 0.61803398875) % 1;
    }
    particleGeom.setAttribute('aSeed', new THREE.BufferAttribute(seeds, 1));

    const particleShaderMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uVisitorLevel: { value: 0 },
        uAgentLevel: { value: 0 },
        uPointSize: { value: isMobile ? 4.2 : 3.8 },
      },
      vertexShader: `
        attribute float aSeed;
        uniform float uTime;
        uniform float uVisitorLevel;
        uniform float uAgentLevel;
        uniform float uPointSize;
        varying float vAlpha;

        void main() {
          vec3 dir = normalize(position);
          float idleWave = sin(position.x * 2.6 + uTime * 1.4) * cos(position.y * 2.6 - uTime * 1.1) * 0.045;
          float visitorRipple = sin(position.y * 7.5 - uTime * 7.0 + aSeed * 6.2831) * uVisitorLevel * 0.26;
          float agentPulse = (sin(position.x * 4.2 + uTime * 4.6) + cos(position.z * 4.2 + uTime * 3.8)) * 0.5 * uAgentLevel * 0.24;
          float radialBoost = (uVisitorLevel * 0.14) + (uAgentLevel * 0.18);

          vec3 displaced = position + dir * (idleWave + visitorRipple + agentPulse + radialBoost);
          vec4 mvPosition = modelViewMatrix * vec4(displaced, 1.0);
          gl_Position = projectionMatrix * mvPosition;

          float energy = clamp(uVisitorLevel + uAgentLevel, 0.0, 1.0);
          gl_PointSize = (uPointSize + energy * 2.4) * (4.8 / max(1.0, -mvPosition.z));
          vAlpha = 0.52 + 0.35 * sin(uTime * 1.8 + aSeed * 6.2831) * 0.5 + energy * 0.42;
        }
      `,
      fragmentShader: `
        varying float vAlpha;
        void main() {
          vec2 cxy = 2.0 * gl_PointCoord - 1.0;
          float r2 = dot(cxy, cxy);
          if (r2 > 1.0) discard;
          float falloff = pow(1.0 - r2, 1.8);
          gl_FragColor = vec4(1.0, 1.0, 1.0, falloff * clamp(vAlpha, 0.12, 0.95));
        }
      `,
    });

    const particlePoints = new THREE.Points(particleGeom, particleShaderMat);
    orbGroup.add(particlePoints);

    // Part 4 & 5: Precision orbital harmonic rings
    const ring1Geom = new THREE.TorusGeometry(1.78, 0.008, 12, isMobile ? 64 : 112);
    const ring1Mat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.35,
      metalness: 0.5,
      transparent: true,
      opacity: 0.35,
    });
    const ring1 = new THREE.Mesh(ring1Geom, ring1Mat);
    ring1.rotation.x = Math.PI * 0.36;
    ring1.rotation.y = Math.PI * 0.12;
    orbGroup.add(ring1);

    const ring2Geom = new THREE.TorusGeometry(1.96, 0.006, 12, isMobile ? 64 : 112);
    const ring2Mat = new THREE.MeshStandardMaterial({
      color: 0xd4d4d8,
      roughness: 0.5,
      metalness: 0.4,
      transparent: true,
      opacity: 0.2,
    });
    const ring2 = new THREE.Mesh(ring2Geom, ring2Mat);
    ring2.rotation.x = -Math.PI * 0.28;
    ring2.rotation.z = Math.PI * 0.22;
    orbGroup.add(ring2);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    const handlePointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      liveStateRef.current.pointerX = THREE.MathUtils.clamp(nx, -1, 1);
      liveStateRef.current.pointerY = THREE.MathUtils.clamp(ny, -1, 1);
    };
    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    const handleResize = () => {
      if (!container) return;
      const w = Math.max(container.clientWidth, 240);
      const h = Math.max(container.clientHeight, 240);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      setWebglUnavailable(true);
    };
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost);

    let frameId = 0;
    let disposed = false;
    let smoothVisitor = 0;
    let smoothAgent = 0;
    let elapsed = 0;
    let lastTime = performance.now();

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (typeof gl.fenceSync === 'function') {
        const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
        gl.flush();
        const poll = () => {
          if (disposed) return;
          const state = sync ? gl.getSyncParameter(sync, gl.SYNC_STATUS) : gl.SIGNALED;
          if (state === gl.UNSIGNALED) {
            frameId = window.setTimeout(poll, 5);
          } else {
            if (sync) gl.deleteSync(sync);
            frameId = window.setTimeout(cb, 80);
          }
        };
        frameId = window.setTimeout(poll, 5);
      } else {
        frameId = window.setTimeout(cb, 80);
      }
    }

    function tick() {
      if (disposed) return;

      const now = performance.now();
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;
      elapsed += dt;

      const state = liveStateRef.current;
      const statusBoost =
        state.callStatus === 'agent_speaking'
          ? 0.22
          : state.callStatus === 'listening'
            ? 0.08
            : state.callStatus === 'connecting'
              ? 0.14
              : 0;

      const targetVisitor = prefersReducedMotion ? 0 : state.visitorLevel;
      const targetAgent = prefersReducedMotion ? 0 : Math.max(state.agentLevel, statusBoost * 0.5);

      smoothVisitor = THREE.MathUtils.damp(smoothVisitor, targetVisitor, 9, dt);
      smoothAgent = THREE.MathUtils.damp(smoothAgent, targetAgent, 7, dt);

      particleShaderMat.uniforms.uTime.value = prefersReducedMotion ? 0 : elapsed;
      particleShaderMat.uniforms.uVisitorLevel.value = smoothVisitor;
      particleShaderMat.uniforms.uAgentLevel.value = smoothAgent;

      const totalEnergy = smoothVisitor + smoothAgent;
      const breath = prefersReducedMotion ? 1 : 1 + Math.sin(elapsed * 1.4) * 0.015;
      const coreScale = breath + smoothAgent * 0.12 + smoothVisitor * 0.08;
      coreMesh.scale.setScalar(coreScale);
      latticeMesh.scale.setScalar(coreScale * 1.04);

      ring1.scale.setScalar(1 + smoothVisitor * 0.1 + smoothAgent * 0.08);
      ring2.scale.setScalar(1 + smoothAgent * 0.12);
      ring1Mat.opacity = 0.28 + Math.min(0.55, totalEnergy * 0.5);
      latticeMat.opacity = 0.12 + Math.min(0.35, totalEnergy * 0.35);

      if (!prefersReducedMotion) {
        orbGroup.rotation.y += dt * (0.18 + totalEnergy * 0.55);
        ring1.rotation.z += dt * (0.22 + smoothVisitor * 0.8);
        ring2.rotation.y -= dt * (0.16 + smoothAgent * 0.7);
      }

      // Smooth mouse parallax
      const targetRotX = state.pointerY * 0.24;
      const targetRotZ = -state.pointerX * 0.18;
      orbGroup.rotation.x = THREE.MathUtils.damp(orbGroup.rotation.x, targetRotX, 4.5, dt);
      orbGroup.rotation.z = THREE.MathUtils.damp(orbGroup.rotation.z, targetRotZ, 4.5, dt);

      renderer.render(scene, camera);

      if (prefersReducedMotion) return;
      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('resize', handleResize);
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);

      coreGeom.dispose();
      coreMat.dispose();
      latticeGeom.dispose();
      latticeMat.dispose();
      particleGeom.dispose();
      particleShaderMat.dispose();
      ring1Geom.dispose();
      ring1Mat.dispose();
      ring2Geom.dispose();
      ring2Mat.dispose();
      envTarget.dispose();
      renderer.dispose();

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [size]);

  if (webglUnavailable) {
    return (
      <div
        className="relative flex h-full w-full items-center justify-center"
        data-testid="voice-orb-fallback"
      >
        <div className="relative flex h-56 w-56 items-center justify-center rounded-full border border-white/25 bg-white/[0.04] shadow-[0_0_80px_rgba(255,255,255,0.12)]">
          <div className="h-36 w-36 rounded-full border border-white/30 bg-gradient-to-b from-white/20 to-white/5" />
        </div>
      </div>
    );
  }

  return (
    <div
      ref={mountRef}
      data-testid={`voice-orb-${size}`}
      data-call-status={callStatus}
      className="relative h-full w-full select-none"
      aria-label="Interactive 3D voice orb reacting to audio"
    />
  );
}
