import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Html, OrbitControls } from '@react-three/drei';
import { useReducedMotion } from 'framer-motion';
import { ArrowUpRight, ChevronLeft, ChevronRight, Move3d, Pause, Play, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import * as THREE from 'three';

export interface IndustryNode {
  id: string;
  name: string;
  tagline: string;
  lat: number;
  lon: number;
  color: string;
  link: string;
}

export const CTA_INDUSTRIES: IndustryNode[] = [
  { id: 'manufacturing', name: 'Industrial & Auto', tagline: 'Smart Industry 4.0 MES', lat: 48.7758, lon: 9.1829, color: '#38BDF8', link: '/industries/industrial-manufacturing' },
  { id: 'logistics', name: 'Supply Chain & TM', tagline: 'Autonomous Yard & TM', lat: 51.9244, lon: 4.4777, color: '#FBBF77', link: '/industries/distribution' },
  { id: 'healthcare', name: 'Healthcare & Pharma', tagline: 'FDA & Track-and-Trace', lat: 42.3601, lon: -71.0589, color: '#F9A8D4', link: '/industries/healthcare' },
  { id: 'energy', name: 'Energy & Utilities', tagline: 'Smart Grid & HSE Safety', lat: 24.7136, lon: 46.6753, color: '#5EEAD4', link: '/industries/energy-services' },
  { id: 'retail', name: 'Retail & Commerce', tagline: 'Omnichannel POS Sync', lat: 35.6762, lon: 139.6503, color: '#FDBA9B', link: '/industries/consumer-goods' },
  { id: 'banking', name: 'Banking & FinTech', tagline: 'ISO 20022 Core Rail', lat: 40.7128, lon: -74.0060, color: '#A5B4FC', link: '/industries/banking' },
  { id: 'aerospace', name: 'Aerospace & Defense', tagline: 'Mission MRO Avionics', lat: 43.6047, lon: 1.4442, color: '#93C5FD', link: '/industries/aerospace-defense' },
  { id: 'hightech', name: 'High-Tech & SaaS', tagline: 'Semiconductor Cleanroom', lat: 12.9716, lon: 77.5946, color: '#C4A8FF', link: '/industries/high-tech' },
  { id: 'infra', name: 'Real Estate & Infra', tagline: 'Capital Project EVM', lat: 25.2048, lon: 55.2708, color: '#FDE68A', link: '/industries/real-estate' },
];

const GLOBE_RADIUS = 2.15;
const CAMERA_POSITION: [number, number, number] = [8, 4.5, -5];
const INDUSTRY_ROTATION_INTERVAL_MS = 1500;
const INDUSTRY_REVIEW_PAUSE_MS = 3000;
const ROUTE_PAIRS = [[0, 1], [1, 2], [2, 5], [5, 4], [4, 7], [7, 3], [3, 8], [8, 6], [6, 0]];

function industryPosition({ lat, lon }: IndustryNode, radius: number) {
  const latitude = THREE.MathUtils.degToRad(lat);
  const longitude = THREE.MathUtils.degToRad(lon);
  return new THREE.Vector3(
    radius * Math.cos(latitude) * Math.cos(longitude),
    radius * Math.sin(latitude),
    -radius * Math.cos(latitude) * Math.sin(longitude),
  );
}

function createRoute(from: IndustryNode, to: IndustryNode) {
  const start = industryPosition(from, 1);
  const end = industryPosition(to, 1);
  const angle = start.angleTo(end);
  const rotation = new THREE.Quaternion();
  const axis = new THREE.Vector3().crossVectors(start, end).normalize();

  // Follow the globe's curvature so even long routes stay above the surface.
  const points = Array.from({ length: 33 }, (_, index) => {
    const t = index / 32;
    const lift = Math.sin(Math.PI * t) * Math.min(0.56, angle * 0.28);
    rotation.setFromAxisAngle(axis, angle * t);
    return start.clone().applyQuaternion(rotation).multiplyScalar(GLOBE_RADIUS + 0.04 + lift);
  });
  return new THREE.CatmullRomCurve3(points);
}

const globeVertexShader = /* glsl */ `
  varying vec3 surfaceNormal;
  varying vec3 viewNormal;
  varying vec3 viewPosition;

  void main() {
    surfaceNormal = normal;
    viewNormal = normalMatrix * normal;
    vec4 positionInView = modelViewMatrix * vec4(position, 1.0);
    viewPosition = -positionInView.xyz;
    gl_Position = projectionMatrix * positionInView;
  }
`;

const globeFragmentShader = /* glsl */ `
  varying vec3 surfaceNormal;
  varying vec3 viewNormal;
  varying vec3 viewPosition;

  float gridLine(float coordinate) {
    float distanceToLine = abs(fract(coordinate + 0.5) - 0.5);
    return 1.0 - smoothstep(0.018, 0.018 + fwidth(coordinate), distanceToLine);
  }

  void main() {
    vec3 surface = normalize(surfaceNormal);
    vec3 normal = normalize(viewNormal);
    float facing = max(dot(normal, normalize(viewPosition)), 0.0);
    float rim = pow(1.0 - facing, 3.2);
    float light = max(dot(normal, normalize(vec3(-0.65, 0.85, 0.65))), 0.0);
    float violetLight = max(dot(normal, normalize(vec3(0.9, -0.45, 0.55))), 0.0);
    float highlight = pow(max(dot(normal, normalize(vec3(-0.40, 0.58, 1.0))), 0.0), 16.0);
    float latitude = asin(clamp(surface.y, -1.0, 1.0));
    float longitude = atan(surface.z, surface.x);
    float parallels = gridLine(latitude * 3.81972);
    float meridians = gridLine(longitude * 3.81972) * smoothstep(0.05, 0.30, cos(latitude));

    vec3 color = vec3(0.006, 0.012, 0.058);
    color += vec3(0.014, 0.15, 0.32) * pow(light, 2.0);
    color += vec3(0.14, 0.045, 0.33) * pow(violetLight, 2.5);
    color += vec3(0.035, 0.12, 0.20) * highlight;
    color += mix(vec3(0.095, 0.065, 0.23), vec3(0.028, 0.22, 0.24), light) * max(parallels, meridians) * facing;
    color += mix(vec3(0.23, 0.10, 0.72), vec3(0.035, 0.54, 0.60), smoothstep(-0.62, 0.48, -normal.x)) * rim;
    gl_FragColor = vec4(color, 1.0);
    #include <colorspace_fragment>
  }
`;

const atmosphereFragmentShader = /* glsl */ `
  varying vec3 viewNormal;
  varying vec3 viewPosition;

  void main() {
    vec3 normal = normalize(viewNormal);
    float facing = abs(dot(normal, normalize(viewPosition)));
    float glow = smoothstep(0.0, 0.39, facing);
    vec3 color = mix(vec3(0.33, 0.12, 0.84), vec3(0.034, 0.50, 0.56), smoothstep(-0.65, 0.5, -normal.x));
    gl_FragColor = vec4(color, 0.26 * glow);
    #include <colorspace_fragment>
  }
`;

function IndustryScene({
  selectedIndustry,
  onSelect,
  animate,
  autoRotate,
  onDragChange,
  onContextLost,
}: {
  selectedIndustry: IndustryNode | null;
  onSelect: (industry: IndustryNode | null) => void;
  animate: boolean;
  autoRotate: boolean;
  onDragChange: (dragging: boolean) => void;
  onContextLost: () => void;
}) {
  const { camera, gl, size, invalidate } = useThree();
  const [hoveredIndustry, setHoveredIndustry] = useState<IndustryNode | null>(null);
  const cameraAngle = useRef(new THREE.Spherical());
  const focusAngle = useRef<THREE.Spherical | null>(null);
  const surface = useRef<THREE.Mesh>(null!);
  const pulses = useRef<THREE.Group>(null);
  const elapsed = useRef(0);
  const routes = useMemo(() => ROUTE_PAIRS.map(([from, to]) => ({
    from: CTA_INDUSTRIES[from],
    to: CTA_INDUSTRIES[to],
    curve: createRoute(CTA_INDUSTRIES[from], CTA_INDUSTRIES[to]),
  })), []);

  useEffect(() => {
    const canvas = gl.domElement;
    canvas.addEventListener('webglcontextlost', onContextLost);
    return () => canvas.removeEventListener('webglcontextlost', onContextLost);
  }, [gl, onContextLost]);

  useEffect(() => {
    gl.domElement.style.cursor = hoveredIndustry ? 'pointer' : '';
    return () => { gl.domElement.style.cursor = ''; };
  }, [gl, hoveredIndustry]);

  useEffect(() => {
    if (!size.width || !size.height) return;
    const halfVerticalFov = THREE.MathUtils.degToRad(45 / 2);
    const halfHorizontalFov = Math.atan(Math.tan(halfVerticalFov) * size.width / size.height);
    const distance = 3.1 / Math.sin(Math.min(halfVerticalFov, halfHorizontalFov));
    camera.position.setLength(distance);
    invalidate();
  }, [camera, size.width, size.height, invalidate]);

  useEffect(() => {
    focusAngle.current = selectedIndustry
      ? new THREE.Spherical().setFromVector3(industryPosition(selectedIndustry, 1))
      : null;
    invalidate();
  }, [selectedIndustry, invalidate]);

  useFrame((_, delta) => {
    const step = Math.min(delta, 0.05);
    const target = focusAngle.current;
    if (target) {
      const angle = cameraAngle.current.setFromVector3(camera.position);
      const turn = THREE.MathUtils.euclideanModulo(target.theta - angle.theta + Math.PI, 2 * Math.PI) - Math.PI;
      const finished = !animate || Math.max(Math.abs(turn), Math.abs(target.phi - angle.phi)) < 0.003;
      angle.theta += finished ? turn : turn * (1 - Math.exp(-6 * step));
      angle.phi = finished ? target.phi : THREE.MathUtils.damp(angle.phi, target.phi, 6, step);
      camera.position.setFromSpherical(angle);
      camera.lookAt(0, 0, 0);
      if (finished) focusAngle.current = null;
    } else if (autoRotate) {
      const angle = cameraAngle.current.setFromVector3(camera.position);
      angle.theta += step * 0.15;
      camera.position.setFromSpherical(angle);
      camera.lookAt(0, 0, 0);
    }

    if (animate && pulses.current) {
      elapsed.current += step;
      pulses.current.children.forEach((pulse, index) => {
        routes[index].curve.getPoint((elapsed.current * 0.28 + index / routes.length) % 1, pulse.position);
      });
    }
  });

  const labeledIndustry = hoveredIndustry ?? selectedIndustry;

  return (
    <>
      <OrbitControls
        enableZoom={false}
        enablePan={false}
        enableDamping={animate}
        dampingFactor={0.09}
        rotateSpeed={0.65}
        onStart={() => {
          focusAngle.current = null;
          onDragChange(true);
        }}
        onEnd={() => onDragChange(false)}
      />

      <mesh ref={surface} onPointerOver={(event) => event.stopPropagation()} onClick={(event) => {
        event.stopPropagation();
        onSelect(null);
      }}>
        <sphereGeometry args={[GLOBE_RADIUS, 64, 48]} />
        <shaderMaterial vertexShader={globeVertexShader} fragmentShader={globeFragmentShader} />
      </mesh>

      <mesh>
        <sphereGeometry args={[GLOBE_RADIUS * 1.13, 48, 32]} />
        <shaderMaterial
          vertexShader={globeVertexShader}
          fragmentShader={atmosphereFragmentShader}
          side={THREE.BackSide}
          blending={THREE.AdditiveBlending}
          transparent
          depthWrite={false}
        />
      </mesh>

      <mesh rotation={[1.15, 0.30, -0.42]}>
        <torusGeometry args={[2.66, 0.012, 6, 96]} />
        <meshBasicMaterial color="#5EEAD4" transparent opacity={0.47} depthWrite={false} />
      </mesh>
      <mesh rotation={[-1.05, -0.16, 0.48]}>
        <torusGeometry args={[2.94, 0.009, 6, 96]} />
        <meshBasicMaterial color="#C4A8FF" transparent opacity={0.36} depthWrite={false} />
      </mesh>

      {routes.map(({ from, to, curve }) => {
        const highlighted = selectedIndustry === from || selectedIndustry === to;
        return (
          <mesh key={from.id}>
            <tubeGeometry args={[curve, 36, highlighted ? 0.018 : 0.009, 6, false]} />
            <meshBasicMaterial
              color={highlighted ? selectedIndustry.color : from.color}
              transparent
              opacity={highlighted ? 0.94 : selectedIndustry ? 0.30 : 0.62}
              depthWrite={false}
            />
          </mesh>
        );
      })}
      {animate && (
        <group ref={pulses}>
          {routes.map(({ from }) => (
            <mesh key={from.id}>
              <sphereGeometry args={[0.028, 8, 8]} />
              <meshBasicMaterial color={from.color} />
            </mesh>
          ))}
        </group>
      )}

      {CTA_INDUSTRIES.map((industry) => {
        const selected = selectedIndustry === industry;
        const position = industryPosition(industry, GLOBE_RADIUS + 0.085);
        return (
          <group key={industry.id} position={position} quaternion={new THREE.Quaternion().setFromUnitVectors(
            new THREE.Vector3(0, 0, 1), position.clone().normalize(),
          )}>
            <mesh>
              <sphereGeometry args={[selected ? 0.075 : 0.049, 12, 12]} />
              <meshBasicMaterial color={selected ? '#FFFFFF' : industry.color} />
            </mesh>
            <mesh>
              <ringGeometry args={[selected ? 0.10 : 0.068, selected ? 0.15 : 0.087, 24]} />
              <meshBasicMaterial color={industry.color} side={THREE.DoubleSide} transparent opacity={selected ? 0.85 : 0.6} depthWrite={false} />
            </mesh>
            <mesh
              onPointerOver={(event) => {
                event.stopPropagation();
                setHoveredIndustry(industry);
              }}
              onPointerOut={() => setHoveredIndustry(null)}
              onClick={(event) => {
                event.stopPropagation();
                onSelect(selected ? null : industry);
              }}
            >
              <sphereGeometry args={[0.125, 10, 10]} />
              <meshBasicMaterial visible={false} />
            </mesh>
          </group>
        );
      })}

      {labeledIndustry && (
        <Html
          position={industryPosition(labeledIndustry, GLOBE_RADIUS + 0.14)}
          occlude={[surface]}
          center
          zIndexRange={[10, 0]}
          wrapperClass="pointer-events-none"
        >
          <span aria-hidden="true" className="relative -top-6 block whitespace-nowrap rounded-full border border-sky-300/40 bg-[#061838]/95 px-2.5 py-1 text-xs font-semibold text-white shadow-lg">
            {labeledIndustry.name}
          </span>
        </Html>
      )}
    </>
  );
}

function GlobeFallback({ selectedIndustry }: { selectedIndustry: IndustryNode | null }) {
  return (
    <div aria-hidden="true" className="grid h-full place-items-center">
      <div
        className="relative aspect-square h-[74%] max-w-[72%] rounded-full border border-sky-300/50 shadow-[0_0_32px_rgba(56,189,248,0.3)]"
        style={{ backgroundImage: 'radial-gradient(ellipse at 30% 20%, #4dd9df80, transparent 65%), radial-gradient(ellipse at 78% 68%, #936aff90, transparent 65%), repeating-linear-gradient(0deg, transparent 0 13px, #7dd3fc50 14px 15px), repeating-linear-gradient(90deg, #182851 0 13px, #a5b4fc50 14px 15px)' }}
      >
        <div className="absolute -inset-x-7 inset-y-[32%] -rotate-[28deg] rounded-[50%] border border-sky-300/55" />
        <div className="absolute -inset-x-7 inset-y-[28%] rotate-[32deg] rounded-[50%] border border-violet-200/50" />
        {selectedIndustry && (
          <div className="absolute inset-0 grid place-content-center justify-items-center gap-2">
            <span className="rounded-full border border-sky-300/40 bg-[#061838]/95 px-2.5 py-1 text-center text-xs font-semibold text-white">
              {selectedIndustry.name}
            </span>
            <span className="h-2 w-2 rounded-full ring-2 ring-white/70" style={{ backgroundColor: selectedIndustry.color }} />
          </div>
        )}
      </div>
    </div>
  );
}

class GlobeRenderBoundary extends React.Component<{ children: React.ReactNode; onError: () => void }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch() {
    this.props.onError();
  }

  render() {
    return this.state.failed ? null : this.props.children;
  }
}

export const IndustriesGlobe3D: React.FC = () => {
  const container = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [hasWebGL, setHasWebGL] = useState<boolean | null>(null);
  const [canvasReady, setCanvasReady] = useState(false);
  const [selectedIndustry, setSelectedIndustry] = useState<IndustryNode | null>(null);
  const [focused, setFocused] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [rotationPaused, setRotationPaused] = useState(false);
  const [reviewing, setReviewing] = useState(false);
  const reviewTimer = useRef<number | undefined>(undefined);
  const reducedMotion = useReducedMotion();
  const animate = visible && !reducedMotion;
  const autoCycling = animate && !focused && !dragging && !rotationPaused && !reviewing;

  const showCanvasFallback = useCallback(() => {
    setDragging(false);
    setHasWebGL(false);
  }, []);

  useEffect(() => {
    if (!container.current || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(container.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!visible || hasWebGL !== null) return;
    try {
      const context = document.createElement('canvas').getContext('webgl2');
      setHasWebGL(Boolean(context));
      context?.getExtension('WEBGL_lose_context')?.loseContext();
    } catch {
      setHasWebGL(false);
    }
  }, [visible, hasWebGL]);

  const cycleIndustry = useCallback((step: -1 | 1) => {
    setSelectedIndustry((current) => {
      const index = current ? CTA_INDUSTRIES.indexOf(current) : step === 1 ? -1 : 0;
      return CTA_INDUSTRIES[(index + step + CTA_INDUSTRIES.length) % CTA_INDUSTRIES.length];
    });
  }, []);

  useEffect(() => {
    if (!autoCycling) return;
    const interval = window.setInterval(() => cycleIndustry(1), INDUSTRY_ROTATION_INTERVAL_MS);
    return () => window.clearInterval(interval);
  }, [autoCycling, cycleIndustry]);

  useEffect(() => () => window.clearTimeout(reviewTimer.current), []);

  useEffect(() => {
    const releaseDrag = () => setDragging(false);
    window.addEventListener('blur', releaseDrag);
    return () => window.removeEventListener('blur', releaseDrag);
  }, []);

  function holdIndustryForReview() {
    window.clearTimeout(reviewTimer.current);
    setReviewing(true);
    reviewTimer.current = window.setTimeout(() => setReviewing(false), INDUSTRY_REVIEW_PAUSE_MS);
  }

  function browseIndustry(step: -1 | 1) {
    cycleIndustry(step);
    holdIndustryForReview();
  }

  function toggleRotation() {
    if (rotationPaused) {
      window.clearTimeout(reviewTimer.current);
      setReviewing(false);
    }
    setRotationPaused(!rotationPaused);
  }

  const controlClass = 'grid h-9 w-9 shrink-0 place-items-center rounded-full text-sky-100 transition-colors hover:bg-sky-400/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-sky-300';
  const showFallback = !hasWebGL || !canvasReady;

  return (
    <div
      ref={container}
      role="group"
      aria-label="Explore industries"
      className="relative h-full w-full min-h-[260px] select-none"
    >
      <div
        className="absolute inset-x-0 bottom-16 top-0"
        onLostPointerCapture={() => setDragging(false)}
      >
        {showFallback && <div className="pointer-events-none absolute inset-0"><GlobeFallback selectedIndustry={selectedIndustry} /></div>}
        {hasWebGL && (
          <GlobeRenderBoundary onError={showCanvasFallback}>
            <Canvas
              camera={{ position: CAMERA_POSITION, fov: 45 }}
              dpr={[1, 1.5]}
              frameloop={animate ? 'always' : 'demand'}
              gl={{ alpha: true, antialias: true }}
              className="!touch-pan-y cursor-grab active:cursor-grabbing"
              onCreated={() => setCanvasReady(true)}
              onPointerMissed={() => setSelectedIndustry(null)}
            >
              <IndustryScene
                selectedIndustry={selectedIndustry}
                onSelect={(industry) => {
                  setSelectedIndustry(industry);
                  holdIndustryForReview();
                }}
                animate={animate}
                autoRotate={autoCycling && !selectedIndustry}
                onDragChange={setDragging}
                onContextLost={showCanvasFallback}
              />
            </Canvas>
          </GlobeRenderBoundary>
        )}
      </div>

      {!reducedMotion && (
        <button
          type="button"
          aria-label={rotationPaused ? 'Resume industry rotation' : 'Pause industry rotation'}
          className={`${controlClass} absolute right-0 top-0 z-20 border border-indigo-300/35 bg-[#111a37]/95`}
          onClick={toggleRotation}
        >
          {rotationPaused ? <Play aria-hidden="true" className="h-4 w-4" /> : <Pause aria-hidden="true" className="h-4 w-4" />}
        </button>
      )}

      <div
        className="absolute inset-x-0 bottom-0 z-20 mx-auto flex min-h-[56px] w-full max-w-[365px] items-center gap-1 rounded-2xl border border-indigo-300/35 bg-[#111a37]/95 p-1 shadow-xl shadow-[#020617]/50"
        onPointerDown={() => setFocused(false)}
        onFocus={(event) => setFocused(event.target.matches(':focus-visible'))}
        onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false); }}
      >
        <button type="button" aria-label="Previous industry" className={controlClass} onClick={() => browseIndustry(-1)}>
          <ChevronLeft aria-hidden="true" className="h-4 w-4" />
        </button>
        <div className="min-w-0 flex-1" aria-live={autoCycling ? 'off' : 'polite'}>
          {selectedIndustry ? (
            <>
              <p className="flex items-center gap-1.5 text-xs font-bold leading-tight text-white">
                <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rounded-full" style={{ backgroundColor: selectedIndustry.color }} />
                {selectedIndustry.name}
              </p>
              <p className="mt-0.5 text-[11px] leading-tight text-sky-200">{selectedIndustry.tagline}</p>
            </>
          ) : (
            <p className="flex items-center justify-center gap-1.5 text-center text-xs font-semibold text-sky-100">
              {!showFallback && <Move3d aria-hidden="true" className="h-4 w-4 shrink-0 text-sky-300" />}
              {showFallback ? 'Browse industries' : 'Drag to explore industries'}
            </p>
          )}
        </div>
        {selectedIndustry && (
          <>
            <Link
              to={selectedIndustry.link}
              aria-label={`Explore ${selectedIndustry.name}`}
              className="flex h-9 shrink-0 items-center gap-1 rounded-full bg-[#0070C0] px-2.5 text-xs font-semibold text-white hover:bg-[#0065AE] focus-visible:outline focus-visible:outline-2 focus-visible:outline-sky-300"
              onPointerEnter={(event) => { if (event.pointerType === 'mouse') holdIndustryForReview(); }}
            >
              <span className="hidden min-[420px]:inline">Explore</span>
              <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
            </Link>
            <button type="button" aria-label="Close industry details" className={controlClass} onClick={() => {
              setFocused(false);
              setSelectedIndustry(null);
              holdIndustryForReview();
            }}>
              <X aria-hidden="true" className="h-4 w-4" />
            </button>
          </>
        )}
        <button type="button" aria-label="Next industry" className={controlClass} onClick={() => browseIndustry(1)}>
          <ChevronRight aria-hidden="true" className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
};
