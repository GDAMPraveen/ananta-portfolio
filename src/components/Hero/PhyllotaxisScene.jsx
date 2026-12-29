import { Component, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

const NODE_COUNT = 380;
const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5));

const FALLBACK_DOTS = Array.from({ length: 160 }, (_, idx) => {
  const t = (idx + 0.5) / 160;
  const r = 148 * Math.sqrt(t);
  const theta = idx * GOLDEN_ANGLE;
  return {
    x: 200 + r * Math.cos(theta),
    y: 200 + r * Math.sin(theta),
    size: 1.8 + 2.4 * (1 - 0.5 * t),
    color:
      idx % 4 === 0
        ? "var(--peach)"
        : idx % 3 === 0
          ? "var(--sky)"
          : "var(--accent)",
    opacity: 0.45 + 0.5 * (1 - 0.45 * t),
  };
});

function getCurrentTheme() {
  if (typeof document === "undefined") return "light";
  return document.documentElement.getAttribute("data-theme") === "dark"
    ? "dark"
    : "light";
}

function useDocumentTheme() {
  const [theme, setTheme] = useState(getCurrentTheme);

  useEffect(() => {
    const root = document.documentElement;
    const observer = new MutationObserver(() => setTheme(getCurrentTheme()));
    observer.observe(root, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });
    return () => observer.disconnect();
  }, []);

  return theme;
}

function detectWebGL() {
  if (typeof document === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      canvas.getContext("webgl2") ||
        canvas.getContext("webgl") ||
        canvas.getContext("experimental-webgl")
    );
  } catch {
    return false;
  }
}

function PhyllotaxisFallback() {
  return (
    <div className="w-full h-full flex items-center justify-center p-4">
      <svg
        viewBox="0 0 400 400"
        className="w-full max-w-[380px] h-auto"
        role="img"
        aria-label="Golden-angle Fibonacci phyllotaxis lattice"
      >
        <circle
          cx="200"
          cy="200"
          r="174"
          fill="none"
          stroke="var(--border)"
          strokeDasharray="3 6"
        />
        <ellipse
          cx="200"
          cy="200"
          rx="162"
          ry="72"
          fill="none"
          stroke="var(--accent)"
          strokeOpacity="0.3"
          transform="rotate(-24 200 200)"
        />
        <ellipse
          cx="200"
          cy="200"
          rx="162"
          ry="72"
          fill="none"
          stroke="var(--sky)"
          strokeOpacity="0.3"
          transform="rotate(36 200 200)"
        />
        {FALLBACK_DOTS.map((d, i) => (
          <circle
            key={i}
            cx={d.x}
            cy={d.y}
            r={d.size}
            fill={d.color}
            opacity={d.opacity}
          />
        ))}
      </svg>
    </div>
  );
}

class SceneErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) return <PhyllotaxisFallback />;
    return this.props.children;
  }
}

function FibonacciSculpture({ theme, reducedMotion }) {
  const groupRef = useRef();
  const instRef = useRef();
  const ringARef = useRef();
  const ringBRef = useRef();
  const invalidate = useThree((state) => state.invalidate);

  const nodes = useMemo(() => {
    const arr = [];
    for (let i = 0; i < NODE_COUNT; i++) {
      const y = 1 - (i / (NODE_COUNT - 1)) * 2;
      const radiusAtY = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = GOLDEN_ANGLE * i;
      const shell = 1.88 + 0.14 * Math.sin(i * 0.27);
      arr.push({
        x: Math.cos(theta) * radiusAtY * shell,
        y: y * shell,
        z: Math.sin(theta) * radiusAtY * shell,
        scale: 0.036 + 0.026 * (1 - Math.abs(y) * 0.45),
        band: i % 4,
      });
    }
    return arr;
  }, []);

  const palette = useMemo(() => {
    if (theme === "dark") {
      return [
        new THREE.Color("#34d399"),
        new THREE.Color("#7faec9"),
        new THREE.Color("#e2b394"),
        new THREE.Color("#6ee7b7"),
      ];
    }
    return [
      new THREE.Color("#1e6b52"),
      new THREE.Color("#6e96b0"),
      new THREE.Color("#d9a484"),
      new THREE.Color("#4b8b74"),
    ];
  }, [theme]);

  useEffect(() => {
    const mesh = instRef.current;
    if (!mesh) return;
    const dummy = new THREE.Object3D();
    for (let i = 0; i < NODE_COUNT; i++) {
      const n = nodes[i];
      dummy.position.set(n.x, n.y, n.z);
      dummy.scale.setScalar(n.scale);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
      mesh.setColorAt(i, palette[n.band]);
    }
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    invalidate();
  }, [nodes, palette, invalidate]);

  useFrame((state, delta) => {
    if (!groupRef.current || reducedMotion) return;
    const dt = Math.min(delta, 0.05);
    groupRef.current.rotation.y += dt * 0.14;
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      state.pointer.y * 0.26,
      0.045
    );
    groupRef.current.rotation.z = THREE.MathUtils.lerp(
      groupRef.current.rotation.z,
      -state.pointer.x * 0.16,
      0.045
    );
    if (ringARef.current) ringARef.current.rotation.z += dt * 0.08;
    if (ringBRef.current) ringBRef.current.rotation.x -= dt * 0.06;
  });

  const accent = theme === "dark" ? "#34d399" : "#1e6b52";
  const sky = theme === "dark" ? "#7faec9" : "#6e96b0";
  const peach = theme === "dark" ? "#e2b394" : "#d9a484";

  return (
    <group ref={groupRef}>
      <instancedMesh ref={instRef} args={[undefined, undefined, NODE_COUNT]}>
        <sphereGeometry args={[1, 12, 12]} />
        <meshStandardMaterial roughness={0.42} metalness={0.05} />
      </instancedMesh>

      <mesh>
        <torusKnotGeometry args={[0.92, 0.022, 160, 12, 2, 3]} />
        <meshStandardMaterial
          color={accent}
          roughness={0.3}
          metalness={0.32}
          transparent
          opacity={theme === "dark" ? 0.65 : 0.45}
        />
      </mesh>

      <mesh ref={ringARef} rotation={[Math.PI / 2.6, 0.3, 0]}>
        <torusGeometry args={[2.32, 0.009, 8, 120]} />
        <meshBasicMaterial
          color={sky}
          transparent
          opacity={theme === "dark" ? 0.42 : 0.38}
        />
      </mesh>

      <mesh ref={ringBRef} rotation={[0.45, Math.PI / 3.2, 0.2]}>
        <torusGeometry args={[2.56, 0.008, 8, 120]} />
        <meshBasicMaterial
          color={peach}
          transparent
          opacity={theme === "dark" ? 0.38 : 0.42}
        />
      </mesh>
    </group>
  );
}

export default function PhyllotaxisScene({
  inView = true,
  reducedMotion = false,
}) {
  const theme = useDocumentTheme();
  const [hasWebGL] = useState(detectWebGL);

  if (!hasWebGL) return <PhyllotaxisFallback />;

  return (
    <SceneErrorBoundary>
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [0, 0, 6.6], fov: 44 }}
        frameloop={inView && !reducedMotion ? "always" : "demand"}
        gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
        style={{ background: "transparent" }}
        aria-label="Interactive 3D mathematical phyllotaxis sculpture"
      >
        <ambientLight intensity={theme === "dark" ? 0.85 : 1.15} />
        <hemisphereLight
        args={[
            theme === "dark" ? "#b8f2dc" : "#ffffff",
            theme === "dark" ? "#0a241a" : "#d8e4dc",
            theme === "dark" ? 0.55 : 0.75,
        ]}
        />
        <directionalLight
        position={[5, 6, 6]}
        intensity={theme === "dark" ? 0.95 : 0.85}
        color="#ffffff"
        />
        <directionalLight
        position={[-5, -4, -3]}
        intensity={theme === "dark" ? 0.5 : 0.6}
        color={theme === "dark" ? "#34d399" : "#e8f0ec"}
        />
        <FibonacciSculpture theme={theme} reducedMotion={reducedMotion} />
      </Canvas>
    </SceneErrorBoundary>
  );
}
