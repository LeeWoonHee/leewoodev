"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { SCENE_THEME_PRESETS, type SectionThemeId } from "@/lib/constants";

export interface HeroSceneProps {
  activeTheme: SectionThemeId;
  overdrive: boolean;
  onBurst?: () => void;
}

const CORE_VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uMorph;
  uniform float uRippleTime;
  uniform vec3 uRippleOrigin;
  uniform float uOverdrive;

  varying vec3 vNormal;
  varying vec3 vWorldPos;
  varying float vNoise;
  varying float vRipple;

  // Compact 3D Simplex Noise
  vec4 permute(vec4 x) { return mod(((x * 34.0) + 1.0) * x, 289.0); }
  vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }

  float snoise(vec3 v) {
    const vec2 C = vec2(1.0 / 6.0, 1.0 / 3.0);
    const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
    vec3 i  = floor(v + dot(v, C.yyy));
    vec3 x0 = v - i + dot(i, C.xxx);
    vec3 g  = step(x0.yzx, x0.xyz);
    vec3 l  = 1.0 - g;
    vec3 i1 = min(g.xyz, l.zxy);
    vec3 i2 = max(g.xyz, l.zxy);
    vec3 x1 = x0 - i1 + C.xxx;
    vec3 x2 = x0 - i2 + C.yyy;
    vec3 x3 = x0 - D.yyy;
    i = mod(i, 289.0);
    vec4 p = permute(permute(permute(
              i.z + vec4(0.0, i1.z, i2.z, 1.0))
            + i.y + vec4(0.0, i1.y, i2.y, 1.0))
            + i.x + vec4(0.0, i1.x, i2.x, 1.0));
    float n_ = 1.0 / 7.0;
    vec3 ns = n_ * D.wyz - D.xzx;
    vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
    vec4 x_ = floor(j * ns.z);
    vec4 y_ = floor(j - 7.0 * x_);
    vec4 x = x_ * ns.x + ns.yyyy;
    vec4 y = y_ * ns.x + ns.yyyy;
    vec4 h = 1.0 - abs(x) - abs(y);
    vec4 b0 = vec4(x.xy, y.xy);
    vec4 b1 = vec4(x.zw, y.zw);
    vec4 s0 = floor(b0) * 2.0 + 1.0;
    vec4 s1 = floor(b1) * 2.0 + 1.0;
    vec4 sh = -step(h, vec4(0.0));
    vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
    vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;
    vec3 p0 = vec3(a0.xy, h.x);
    vec3 p1 = vec3(a0.zw, h.y);
    vec3 p2 = vec3(a1.xy, h.z);
    vec3 p3 = vec3(a1.zw, h.w);
    vec4 norm = taylorInvSqrt(vec4(dot(p0, p0), dot(p1, p1), dot(p2, p2), dot(p3, p3)));
    p0 *= norm.x;
    p1 *= norm.y;
    p2 *= norm.z;
    p3 *= norm.w;
    vec4 m = max(0.6 - vec4(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3)), 0.0);
    m = m * m;
    return 42.0 * dot(m * m, vec4(dot(p0, x0), dot(p1, x1), dot(p2, x2), dot(p3, x3)));
  }

  void main() {
    float speed = mix(0.42, 1.35, uOverdrive);
    float freq = mix(1.15, 2.25, uMorph);
    float n1 = snoise(position * freq + vec3(uTime * speed, uTime * speed * 0.6, -uTime * speed * 0.4));
    float n2 = snoise(position * (freq * 1.9) - vec3(0.0, uTime * speed * 0.9, uTime * speed * 0.5));
    float combined = n1 * 0.72 + n2 * 0.28;

    // Harmonic ridge morphing based on scroll section
    float ridge = sin(position.x * 4.2 + uTime * 1.1) * cos(position.y * 4.2 - uTime * 0.8) * 0.16 * uMorph;
    float disp = (combined * (0.24 + uMorph * 0.16 + uOverdrive * 0.14)) + ridge;

    // Click ripple pulse across surface
    float dist = distance(position, uRippleOrigin);
    float waveRadius = uRippleTime * 4.5;
    float rippleEnv = exp(-uRippleTime * 2.2) * exp(-abs(dist - waveRadius) * 3.8);
    float rippleWave = sin((dist - waveRadius) * 14.0) * rippleEnv * 0.22;

    vec3 newPosition = position + normal * (disp + rippleWave);
    vec4 worldPosition = modelMatrix * vec4(newPosition, 1.0);

    vNoise = combined;
    vRipple = rippleEnv;
    vWorldPos = worldPosition.xyz;
    vNormal = normalize(mat3(modelMatrix) * normal);

    gl_Position = projectionMatrix * viewMatrix * worldPosition;
  }
`;

const CORE_FRAGMENT_SHADER = /* glsl */ `
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  uniform vec3 uAccent;
  uniform float uTime;
  uniform float uOverdrive;
  uniform float uOpacity;

  varying vec3 vNormal;
  varying vec3 vWorldPos;
  varying float vNoise;
  varying float vRipple;

  void main() {
    vec3 viewDir = normalize(cameraPosition - vWorldPos);
    vec3 norm = normalize(vNormal);
    float fresnel = pow(1.0 - max(dot(viewDir, norm), 0.0), 2.6);

    float mixFactor = smoothstep(-0.65, 0.75, vNoise);
    vec3 baseColor = mix(uColorA, uColorB, mixFactor);

    // Subtle key light specular
    vec3 lightDir = normalize(vec3(2.4, 3.0, 4.0));
    vec3 halfDir = normalize(lightDir + viewDir);
    float spec = pow(max(dot(norm, halfDir), 0.0), 32.0) * 0.55;

    // Subtle holographic scanline sheen
    float scan = sin(vWorldPos.y * 24.0 - uTime * 2.2) * 0.04;

    vec3 rimColor = uAccent * fresnel * (1.25 + uOverdrive * 0.75);
    vec3 rippleGlow = uAccent * vRipple * 1.4;

    vec3 color = baseColor * (0.42 + 0.58 * max(dot(norm, lightDir), 0.0))
      + rimColor
      + rippleGlow
      + vec3(spec)
      + scan * uAccent;

    // Overdrive chromatic pulse
    if (uOverdrive > 0.01) {
      vec3 neon = vec3(
        0.5 + 0.5 * sin(uTime * 3.0 + vWorldPos.x * 2.0),
        0.5 + 0.5 * sin(uTime * 3.0 + vWorldPos.y * 2.0 + 2.094),
        0.5 + 0.5 * sin(uTime * 3.0 + vWorldPos.z * 2.0 + 4.188)
      );
      color = mix(color, color * 0.55 + neon * 0.85, uOverdrive * 0.45);
    }

    gl_FragColor = vec4(color, uOpacity);
  }
`;

const OVERDRIVE_COLORS = {
  colorA: new THREE.Color("#ff007a"),
  colorB: new THREE.Color("#6d28d9"),
  accent: new THREE.Color("#00ffd5"),
};

interface BurstParticle {
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  life: number;
  maxLife: number;
}

export default function HeroScene({ activeTheme, overdrive, onBurst }: HeroSceneProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const themeRef = useRef<SectionThemeId>(activeTheme);
  const overdriveRef = useRef<boolean>(overdrive);
  const onBurstRef = useRef<(() => void) | undefined>(onBurst);

  useEffect(() => {
    themeRef.current = activeTheme;
  }, [activeTheme]);

  useEffect(() => {
    overdriveRef.current = overdrive;
  }, [overdrive]);

  useEffect(() => {
    onBurstRef.current = onBurst;
  }, [onBurst]);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let prefersReducedMotion = reducedMotionQuery.matches;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      document.documentElement.classList.add("no-webgl");
      return;
    }

    if (!renderer || !renderer.getContext()) {
      document.documentElement.classList.add("no-webgl");
      return;
    }
    document.documentElement.classList.remove("no-webgl");

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      46,
      window.innerWidth / Math.max(window.innerHeight, 1),
      0.1,
      100
    );
    camera.position.set(0, 0.05, 6.2);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x000000, 0);

    // Master Group
    const coreGroup = new THREE.Group();
    scene.add(coreGroup);

    const initialPreset = SCENE_THEME_PRESETS[themeRef.current];

    // 1. Custom Shader Morphing Icosahedron Core
    const coreGeo = new THREE.IcosahedronGeometry(1.48, 32);
    const coreUniforms = {
      uTime: { value: 0 },
      uMorph: { value: initialPreset.morph },
      uRippleTime: { value: 10 },
      uRippleOrigin: { value: new THREE.Vector3(0, 0, 1.5) },
      uOverdrive: { value: 0 },
      uOpacity: { value: 0.86 },
      uColorA: { value: new THREE.Color(initialPreset.colorA) },
      uColorB: { value: new THREE.Color(initialPreset.colorB) },
      uAccent: { value: new THREE.Color(initialPreset.accent) },
    };

    const coreMat = new THREE.ShaderMaterial({
      vertexShader: CORE_VERTEX_SHADER,
      fragmentShader: CORE_FRAGMENT_SHADER,
      uniforms: coreUniforms,
      transparent: true,
    });

    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    coreGroup.add(coreMesh);

    // 2. Wireframe TorusKnot Shell
    const knotGeo = new THREE.TorusKnotGeometry(2.05, 0.038, 144, 12, 2, 3);
    const knotMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(initialPreset.accent),
      wireframe: true,
      transparent: true,
      opacity: 0.24,
      blending: THREE.AdditiveBlending,
    });
    const knotMesh = new THREE.Mesh(knotGeo, knotMat);
    coreGroup.add(knotMesh);

    // 3. Dual Orbital Rings
    const ringGeo1 = new THREE.TorusGeometry(2.58, 0.008, 12, 128);
    const ringMat1 = new THREE.MeshBasicMaterial({
      color: new THREE.Color(initialPreset.accent),
      transparent: true,
      opacity: 0.32,
      blending: THREE.AdditiveBlending,
    });
    const ring1 = new THREE.Mesh(ringGeo1, ringMat1);
    ring1.rotation.set(Math.PI * 0.36, Math.PI * 0.14, 0);
    coreGroup.add(ring1);

    const ringGeo2 = new THREE.TorusGeometry(3.15, 0.006, 12, 128);
    const ringMat2 = new THREE.MeshBasicMaterial({
      color: new THREE.Color(initialPreset.colorB),
      transparent: true,
      opacity: 0.22,
      blending: THREE.AdditiveBlending,
    });
    const ring2 = new THREE.Mesh(ringGeo2, ringMat2);
    ring2.rotation.set(-Math.PI * 0.28, Math.PI * 0.25, 0);
    coreGroup.add(ring2);

    // 4. Interactive Ambient Particle Field (Mouse Repulsion + Shockwave)
    const isMobile = window.innerWidth < 768;
    const particleCount = isMobile ? 850 : 1700;
    const basePositions = new Float32Array(particleCount * 3);
    const curPositions = new Float32Array(particleCount * 3);
    const velocities = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);

    const c1 = new THREE.Color("#38f2ff");
    const c2 = new THREE.Color("#7c5cff");
    const c3 = new THREE.Color("#ffffff");
    const tmpColor = new THREE.Color();

    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      const radius = 2.6 + Math.random() * 8.2;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);

      const x = radius * Math.sin(phi) * Math.cos(theta) * 1.35;
      const y = radius * Math.sin(phi) * Math.sin(theta) * 0.92;
      const z = (Math.random() - 0.5) * 8.5 - 1.2;

      basePositions[i3] = x;
      basePositions[i3 + 1] = y;
      basePositions[i3 + 2] = z;

      curPositions[i3] = x;
      curPositions[i3 + 1] = y;
      curPositions[i3 + 2] = z;

      const r = Math.random();
      if (r < 0.45) tmpColor.copy(c1);
      else if (r < 0.8) tmpColor.copy(c2);
      else tmpColor.copy(c3);

      colors[i3] = tmpColor.r;
      colors[i3 + 1] = tmpColor.g;
      colors[i3 + 2] = tmpColor.b;
    }

    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute("position", new THREE.BufferAttribute(curPositions, 3));
    particleGeo.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    const particleMat = new THREE.PointsMaterial({
      size: isMobile ? 0.042 : 0.036,
      vertexColors: true,
      transparent: true,
      opacity: 0.78,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const particlePoints = new THREE.Points(particleGeo, particleMat);
    scene.add(particlePoints);

    // 5. Click Particle Burst Pool
    const burstPoolSize = 260;
    const burstPositions = new Float32Array(burstPoolSize * 3);
    const burstColors = new Float32Array(burstPoolSize * 3);
    const burstItems: BurstParticle[] = [];

    for (let i = 0; i < burstPoolSize; i++) {
      burstPositions[i * 3] = 9999;
      burstPositions[i * 3 + 1] = 9999;
      burstPositions[i * 3 + 2] = 9999;
      burstItems.push({
        x: 9999,
        y: 9999,
        z: 9999,
        vx: 0,
        vy: 0,
        vz: 0,
        life: 0,
        maxLife: 1,
      });
    }

    const burstGeo = new THREE.BufferGeometry();
    burstGeo.setAttribute("position", new THREE.BufferAttribute(burstPositions, 3));
    burstGeo.setAttribute("color", new THREE.BufferAttribute(burstColors, 3));

    const burstMat = new THREE.PointsMaterial({
      size: 0.072,
      vertexColors: true,
      transparent: true,
      opacity: 0.95,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const burstPoints = new THREE.Points(burstGeo, burstMat);
    scene.add(burstPoints);

    // Interaction State
    const pointerNdc = new THREE.Vector2(0, 0);
    const smoothPointer = new THREE.Vector2(0, 0);
    const pointerWorld = new THREE.Vector3(0, 0, 0);
    const raycaster = new THREE.Raycaster();
    const interactionPlane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);
    let pointerActive = false;

    const targetColorA = new THREE.Color(initialPreset.colorA);
    const targetColorB = new THREE.Color(initialPreset.colorB);
    const targetAccent = new THREE.Color(initialPreset.accent);
    const targetCameraPos = new THREE.Vector3(...initialPreset.cameraPos);
    const targetCoreOffset = new THREE.Vector3(...initialPreset.coreOffset);
    const targetGroupScaleVec = new THREE.Vector3(1, 1, 1);
    const targetKnotScaleVec = new THREE.Vector3(1, 1, 1);

    let scrollRatio = 0;
    let burstCursor = 0;

    const screenToWorld = (clientX: number, clientY: number, out: THREE.Vector3) => {
      const nx = (clientX / Math.max(window.innerWidth, 1)) * 2 - 1;
      const ny = -(clientY / Math.max(window.innerHeight, 1)) * 2 + 1;
      raycaster.setFromCamera(new THREE.Vector2(nx, ny), camera);
      raycaster.ray.intersectPlane(interactionPlane, out);
    };

    const triggerBurst = (worldPoint: THREE.Vector3) => {
      const count = overdriveRef.current ? 70 : 42;
      const accentColor = overdriveRef.current ? OVERDRIVE_COLORS.accent : targetAccent;
      const secondaryColor = overdriveRef.current ? OVERDRIVE_COLORS.colorA : targetColorB;

      for (let i = 0; i < count; i++) {
        const idx = burstCursor % burstPoolSize;
        burstCursor += 1;

        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(2 * Math.random() - 1);
        const speed = (overdriveRef.current ? 2.6 : 1.7) + Math.random() * 2.8;

        const p = burstItems[idx];
        p.x = worldPoint.x;
        p.y = worldPoint.y;
        p.z = worldPoint.z;
        p.vx = Math.sin(phi) * Math.cos(theta) * speed;
        p.vy = Math.sin(phi) * Math.sin(theta) * speed;
        p.vz = Math.cos(phi) * speed * 0.7;
        p.maxLife = 0.75 + Math.random() * 0.55;
        p.life = p.maxLife;

        const c = i % 2 === 0 ? accentColor : secondaryColor;
        burstColors[idx * 3] = c.r;
        burstColors[idx * 3 + 1] = c.g;
        burstColors[idx * 3 + 2] = c.b;
      }
      burstGeo.attributes.color.needsUpdate = true;

      // Shockwave impulse on nearby ambient particles
      for (let i = 0; i < particleCount; i++) {
        const i3 = i * 3;
        const dx = curPositions[i3] - worldPoint.x;
        const dy = curPositions[i3 + 1] - worldPoint.y;
        const dz = curPositions[i3 + 2] - worldPoint.z;
        const distSq = dx * dx + dy * dy + dz * dz;
        if (distSq < 9.0 && distSq > 0.0001) {
          const dist = Math.sqrt(distSq);
          const force = (1 - dist / 3.0) * (overdriveRef.current ? 0.28 : 0.17);
          velocities[i3] += (dx / dist) * force;
          velocities[i3 + 1] += (dy / dist) * force;
          velocities[i3 + 2] += (dz / dist) * force;
        }
      }

      // Trigger shader ripple on core mesh
      const localOrigin = coreGroup.worldToLocal(worldPoint.clone()).normalize().multiplyScalar(1.48);
      coreUniforms.uRippleOrigin.value.copy(localOrigin);
      coreUniforms.uRippleTime.value = 0;

      onBurstRef.current?.();
    };

    // Event Listeners
    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      pointerActive = true;
      pointerNdc.x = (e.clientX / Math.max(window.innerWidth, 1)) * 2 - 1;
      pointerNdc.y = -(e.clientY / Math.max(window.innerHeight, 1)) * 2 + 1;
      screenToWorld(e.clientX, e.clientY, pointerWorld);
    };

    const handlePointerLeave = () => {
      pointerActive = false;
    };

    const handleClick = (e: MouseEvent) => {
      if (prefersReducedMotion) return;
      const target = e.target as HTMLElement | null;
      if (
        target &&
        target.closest("a, button, input, textarea, [data-work-card], .tech-pill, .mobile-drawer")
      ) {
        return;
      }
      const clickWorld = new THREE.Vector3();
      screenToWorld(e.clientX, e.clientY, clickWorld);
      triggerBurst(clickWorld);
    };

    const handleScroll = () => {
      const maxScroll = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1
      );
      scrollRatio = Math.min(Math.max(window.scrollY / maxScroll, 0), 1);
    };

    const handleResize = () => {
      if (!renderer) return;
      const width = window.innerWidth;
      const height = Math.max(window.innerHeight, 1);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(width, height);
    };

    const handleReducedMotionChange = (e: MediaQueryListEvent) => {
      prefersReducedMotion = e.matches;
    };

    let isTabVisible = !document.hidden;
    let isContainerVisible = true;
    let rafId = 0;
    let lastTime = performance.now();

    const handleVisibilityChange = () => {
      isTabVisible = !document.hidden;
      if (isTabVisible && isContainerVisible && rafId === 0) {
        lastTime = performance.now();
        rafId = requestAnimationFrame(animate);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        isContainerVisible = entry ? entry.isIntersecting : true;
        if (isTabVisible && isContainerVisible && rafId === 0) {
          lastTime = performance.now();
          rafId = requestAnimationFrame(animate);
        }
      },
      { threshold: 0.01 }
    );
    observer.observe(container);

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerleave", handlePointerLeave, { passive: true });
    window.addEventListener("click", handleClick);
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleResize);
    document.addEventListener("visibilitychange", handleVisibilityChange);
    reducedMotionQuery.addEventListener("change", handleReducedMotionChange);
    handleScroll();

    const animate = (now: number) => {
      if (!isTabVisible || !isContainerVisible || !renderer) {
        rafId = 0;
        return;
      }

      const rawDt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      const motionScale = prefersReducedMotion ? 0.14 : 1.0;
      const dt = rawDt * motionScale;

      // Update Theme Targets
      const preset = SCENE_THEME_PRESETS[themeRef.current] ?? SCENE_THEME_PRESETS.hero;
      const isOd = overdriveRef.current;

      if (isOd) {
        targetColorA.copy(OVERDRIVE_COLORS.colorA);
        targetColorB.copy(OVERDRIVE_COLORS.colorB);
        targetAccent.copy(OVERDRIVE_COLORS.accent);
      } else {
        targetColorA.set(preset.colorA);
        targetColorB.set(preset.colorB);
        targetAccent.set(preset.accent);
      }

      const colorLerp = Math.min(rawDt * 3.2, 1);
      coreUniforms.uColorA.value.lerp(targetColorA, colorLerp);
      coreUniforms.uColorB.value.lerp(targetColorB, colorLerp);
      coreUniforms.uAccent.value.lerp(targetAccent, colorLerp);
      coreUniforms.uTime.value += dt;
      coreUniforms.uRippleTime.value = Math.min(coreUniforms.uRippleTime.value + rawDt, 10);
      coreUniforms.uMorph.value += (preset.morph - coreUniforms.uMorph.value) * Math.min(rawDt * 2.5, 1);
      coreUniforms.uOverdrive.value +=
        ((isOd ? 1 : 0) - coreUniforms.uOverdrive.value) * Math.min(rawDt * 4.0, 1);

      const mobileCompact = window.innerWidth < 860;
      const isHeroSection = themeRef.current === "hero";

      const desiredCoreOpacity = mobileCompact
        ? isOd
          ? 0.44
          : 0.34
        : isHeroSection
          ? 0.88
          : isOd
            ? 0.62
            : 0.52;
      coreUniforms.uOpacity.value +=
        (desiredCoreOpacity - coreUniforms.uOpacity.value) * Math.min(rawDt * 3.2, 1);

      knotMat.color.lerp(targetAccent, colorLerp);
      ringMat1.color.lerp(targetAccent, colorLerp);
      ringMat2.color.lerp(targetColorB, colorLerp);

      const baseKnotOpacity = isOd ? 0.44 : isHeroSection ? 0.22 : 0.14;
      knotMat.opacity = mobileCompact ? baseKnotOpacity * 0.55 : baseKnotOpacity;
      ringMat1.opacity = mobileCompact ? 0.14 : isHeroSection ? 0.28 : 0.18;
      ringMat2.opacity = mobileCompact ? 0.1 : isHeroSection ? 0.2 : 0.13;
      particleMat.opacity = mobileCompact ? 0.48 : 0.72;

      // Smooth pointer parallax
      smoothPointer.x += (pointerNdc.x - smoothPointer.x) * Math.min(rawDt * 5.0, 1);
      smoothPointer.y += (pointerNdc.y - smoothPointer.y) * Math.min(rawDt * 5.0, 1);

      targetCameraPos.set(
        preset.cameraPos[0] + smoothPointer.x * (prefersReducedMotion ? 0.08 : 0.36),
        preset.cameraPos[1] + smoothPointer.y * (prefersReducedMotion ? 0.06 : 0.24),
        preset.cameraPos[2] + (mobileCompact ? 1.45 : 0)
      );
      camera.position.lerp(targetCameraPos, Math.min(rawDt * 2.6, 1));
      camera.lookAt(0, 0, 0);

      // Core Object Scroll Position, Scale & Rotation (kept clear of text column)
      targetCoreOffset.set(
        mobileCompact ? 0.88 : preset.coreOffset[0],
        mobileCompact ? -1.18 : preset.coreOffset[1],
        mobileCompact ? -1.45 : preset.coreOffset[2]
      );
      coreGroup.position.lerp(targetCoreOffset, Math.min(rawDt * 2.4, 1));

      const desiredGroupScale = mobileCompact ? 0.64 : isHeroSection ? 0.9 : 0.82;
      targetGroupScaleVec.setScalar(desiredGroupScale);
      coreGroup.scale.lerp(targetGroupScaleVec, Math.min(rawDt * 2.8, 1));

      const rotSpeed = isOd ? 1.45 : 0.32;
      coreMesh.rotation.y += dt * rotSpeed;
      coreMesh.rotation.x += dt * rotSpeed * 0.45;
      coreGroup.rotation.z =
        THREE.MathUtils.lerp(coreGroup.rotation.z, scrollRatio * Math.PI * 0.65, Math.min(rawDt * 3, 1));

      const targetScale = preset.knotScale * (isOd ? 1.08 : 1.0);
      targetKnotScaleVec.setScalar(targetScale);
      knotMesh.scale.lerp(targetKnotScaleVec, Math.min(rawDt * 2.5, 1));
      knotMesh.rotation.x -= dt * (isOd ? 1.1 : 0.22);
      knotMesh.rotation.y += dt * (isOd ? 1.3 : 0.28);

      ring1.rotation.z += dt * (isOd ? 1.2 : 0.26);
      ring2.rotation.z -= dt * (isOd ? 0.95 : 0.19);
      ring1.rotation.x = Math.PI * 0.36 + scrollRatio * 0.9;

      // Ambient Particles: Floating + Mouse Repulsion + Spring Restore
      const posAttr = particleGeo.attributes.position as THREE.BufferAttribute;
      const timeVal = coreUniforms.uTime.value;
      const repelRadiusSq = isOd ? 5.2 : 3.2;

      for (let i = 0; i < particleCount; i++) {
        const i3 = i * 3;
        const bx = basePositions[i3] + Math.sin(timeVal * 0.45 + i * 0.17) * 0.14;
        const by = basePositions[i3 + 1] + Math.cos(timeVal * 0.38 + i * 0.23) * 0.14;
        const bz = basePositions[i3 + 2];

        let px = curPositions[i3];
        let py = curPositions[i3 + 1];
        let pz = curPositions[i3 + 2];

        if (pointerActive && !prefersReducedMotion) {
          const dx = px - pointerWorld.x;
          const dy = py - pointerWorld.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < repelRadiusSq && distSq > 0.0001) {
            const dist = Math.sqrt(distSq);
            const repel = (1 - dist / Math.sqrt(repelRadiusSq)) * 0.045;
            velocities[i3] += (dx / dist) * repel;
            velocities[i3 + 1] += (dy / dist) * repel;
          }
        }

        // Spring pull back to floating base
        velocities[i3] += (bx - px) * 0.025;
        velocities[i3 + 1] += (by - py) * 0.025;
        velocities[i3 + 2] += (bz - pz) * 0.025;

        // Damping
        velocities[i3] *= 0.88;
        velocities[i3 + 1] *= 0.88;
        velocities[i3 + 2] *= 0.88;

        px += velocities[i3];
        py += velocities[i3 + 1];
        pz += velocities[i3 + 2];

        curPositions[i3] = px;
        curPositions[i3 + 1] = py;
        curPositions[i3 + 2] = pz;
      }
      posAttr.needsUpdate = true;
      particlePoints.rotation.y = smoothPointer.x * 0.12 + scrollRatio * 0.55;
      particlePoints.rotation.x = -smoothPointer.y * 0.08;

      // Update Burst Pool Particles
      let burstActive = false;
      for (let i = 0; i < burstPoolSize; i++) {
        const p = burstItems[i];
        const i3 = i * 3;
        if (p.life > 0) {
          burstActive = true;
          p.life -= rawDt;
          p.x += p.vx * rawDt;
          p.y += p.vy * rawDt;
          p.z += p.vz * rawDt;
          p.vx *= 0.94;
          p.vy *= 0.94;
          p.vz *= 0.94;

          if (p.life <= 0) {
            burstPositions[i3] = 9999;
            burstPositions[i3 + 1] = 9999;
            burstPositions[i3 + 2] = 9999;
          } else {
            burstPositions[i3] = p.x;
            burstPositions[i3 + 1] = p.y;
            burstPositions[i3 + 2] = p.z;
          }
        }
      }
      if (burstActive) {
        (burstGeo.attributes.position as THREE.BufferAttribute).needsUpdate = true;
      }

      renderer.render(scene, camera);
      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerleave", handlePointerLeave);
      window.removeEventListener("click", handleClick);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      reducedMotionQuery.removeEventListener("change", handleReducedMotionChange);

      coreGeo.dispose();
      coreMat.dispose();
      knotGeo.dispose();
      knotMat.dispose();
      ringGeo1.dispose();
      ringMat1.dispose();
      ringGeo2.dispose();
      ringMat2.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      burstGeo.dispose();
      burstMat.dispose();
      renderer?.dispose();
    };
  }, []);

  return (
    <div ref={containerRef} className="scene-container" aria-hidden="true">
      <canvas ref={canvasRef} className="scene-canvas" />
      <div className="webgl-fallback" aria-hidden="true">
        <div className="fallback-orb fallback-orb--1" />
        <div className="fallback-orb fallback-orb--2" />
        <div className="fallback-orb fallback-orb--3" />
      </div>
      <div className="scene-vignette" />
      <div className="scene-noise" />
    </div>
  );
}
