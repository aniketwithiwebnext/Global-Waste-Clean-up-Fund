import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { Leaf, Award, Recycle, ShieldCheck } from "lucide-react";

export default function ThreeDSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [activePreset, setActivePreset] = useState<"clean" | "energy" | "sorting">("clean");

  useEffect(() => {
    if (!canvasRef.current || !containerRef.current) return;

    const container = containerRef.current;
    const canvas = canvasRef.current;

    // Dimensions
    let width = container.clientWidth;
    let height = container.clientHeight || 500;

    // Scene, Camera, Renderer
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x0a1f12, 0.015);

    const camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 100);
    camera.position.z = 15;

    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    // Create 3D Objects: An eco-sphere made of particles and connection lines
    const particleCount = 280;
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);

    const radius = 6;
    for (let i = 0; i < particleCount; i++) {
      // Golden spiral distribution on sphere
      const phi = Math.acos(-1 + (2 * i) / particleCount);
      const theta = Math.sqrt(particleCount * Math.PI) * phi;

      const x = radius * Math.cos(theta) * Math.sin(phi);
      const y = radius * Math.sin(theta) * Math.sin(phi);
      const z = radius * Math.cos(phi);

      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;

      // Color nodes in green, blue, and clean white tones
      const rand = Math.random();
      if (rand < 0.4) {
        // Vibrant Eco Green
        colors[i * 3] = 0.15;
        colors[i * 3 + 1] = 0.8;
        colors[i * 3 + 2] = 0.4;
      } else if (rand < 0.8) {
        // Clean Water Blue
        colors[i * 3] = 0.1;
        colors[i * 3 + 1] = 0.5;
        colors[i * 3 + 2] = 0.95;
      } else {
        // Bright Sustainability White/Amber
        colors[i * 3] = 0.9;
        colors[i * 3 + 1] = 0.95;
        colors[i * 3 + 2] = 0.9;
      }
    }

    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    // Particle texture or custom circular point
    const vertexShader = `
      attribute vec3 color;
      varying vec3 vColor;
      void main() {
        vColor = color;
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        gl_PointSize = 120.0 / -mvPosition.z;
        gl_Position = projectionMatrix * mvPosition;
      }
    `;

    const fragmentShader = `
      varying vec3 vColor;
      void main() {
        // Create soft circular particles
        float dist = length(gl_PointCoord - vec2(0.5));
        if (dist > 0.5) discard;
        float alpha = smoothstep(0.5, 0.1, dist);
        gl_FragColor = vec4(vColor, alpha * 0.85);
      }
    `;

    const particleMaterial = new THREE.ShaderMaterial({
      vertexShader,
      fragmentShader,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    const particleSystem = new THREE.Points(geometry, particleMaterial);
    scene.add(particleSystem);

    // Create glowing core lines representing flow connections
    const lineMaterial = new THREE.LineBasicMaterial({
      color: 0x22c55e,
      transparent: true,
      opacity: 0.3,
      blending: THREE.AdditiveBlending,
    });

    const linesGeometry = new THREE.BufferGeometry();
    const lineIndices: number[] = [];

    // Connect close particles with lines
    for (let i = 0; i < particleCount; i++) {
      for (let j = i + 1; j < particleCount; j++) {
        const dx = positions[i * 3] - positions[j * 3];
        const dy = positions[i * 3 + 1] - positions[j * 3 + 1];
        const dz = positions[i * 3 + 2] - positions[j * 3 + 2];
        const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);

        if (dist < 4.0) {
          lineIndices.push(i, j);
        }
      }
    }

    linesGeometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    linesGeometry.setIndex(lineIndices);
    const networkLines = new THREE.LineSegments(linesGeometry, lineMaterial);
    scene.add(networkLines);

    // Add ambient lighting to the scene
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.8);
    scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(0x22c55e, 1.5);
    directionalLight.position.set(5, 10, 7);
    scene.add(directionalLight);

    // Track mouse coordinates for hover attraction
    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;

    const handleMouseMove = (event: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;

      // Map to normalized device coordinates (-1 to 1)
      mouseX = (x / width) * 2 - 1;
      mouseY = -(y / height) * 2 + 1;
    };

    container.addEventListener("mousemove", handleMouseMove);

    // Track scroll events for scroll-triggered changes
    let scrollRotation = 0;
    const handleScroll = () => {
      // Rotate mesh slightly as user scrolls
      const scrollY = window.scrollY;
      scrollRotation = scrollY * 0.0015;
    };
    window.addEventListener("scroll", handleScroll);

    // Resize Observer to handle changes perfectly (Responsive)
    const resizeObserver = new ResizeObserver((entries) => {
      for (let entry of entries) {
        width = entry.contentRect.width;
        height = Math.max(entry.contentRect.height, 400);

        camera.aspect = width / height;
        camera.updateProjectionMatrix();

        renderer.setSize(width, height);
      }
    });
    resizeObserver.observe(container);

    // Animation loop
    let clock = new THREE.Clock();
    let animationFrameId: number;

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      const elapsedTime = clock.getElapsedTime();

      // Slow steady rotation
      particleSystem.rotation.y = elapsedTime * 0.12 + scrollRotation;
      particleSystem.rotation.x = elapsedTime * 0.05;
      networkLines.rotation.y = elapsedTime * 0.12 + scrollRotation;
      networkLines.rotation.x = elapsedTime * 0.05;

      // Mouse easing interpolation
      targetX += (mouseX - targetX) * 0.08;
      targetY += (mouseY - targetY) * 0.08;

      // Rotate camera angle based on mouse
      camera.position.x = targetX * 4;
      camera.position.y = targetY * 4;
      camera.lookAt(0, 0, 0);

      // Pulse connection opacity
      const opacityPulse = 0.15 + Math.sin(elapsedTime * 2.5) * 0.08;
      lineMaterial.opacity = opacityPulse;

      renderer.render(scene, camera);
    };

    animate();

    // Clean up connections and events on unmount
    return () => {
      cancelAnimationFrame(animationFrameId);
      container.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("scroll", handleScroll);
      resizeObserver.disconnect();
      geometry.dispose();
      linesGeometry.dispose();
      particleMaterial.dispose();
      lineMaterial.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <section id="interactive-3d" className="relative bg-slate-50 text-slate-800 py-14 overflow-hidden border-y border-slate-200">
      <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
        
        {/* Left column: Text context */}
        <div className="space-y-6 z-10 text-left">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-50 border border-emerald-250 text-emerald-700 rounded-full text-xs font-semibold uppercase tracking-wider">
            <Recycle className="w-3.5 h-3.5 text-emerald-605 animate-spin-slow" />
            Interactive Eco-Sphere
          </div>
          
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900">
            Visualize Our <span className="text-emerald-600">Waste Circularity</span> Stream
          </h2>
          
          <p className="text-slate-600 leading-relaxed max-w-xl text-xs md:text-sm">
            Click, hover, and interact with our 3D sustainability nodes to visualize how the Global Waste Cleanup Fund coordinates the flow of discarded plastics, steel, organics, and carbon equivalents. Each point represents a localized Kitchener community node sorting waste back into the productive economy.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
            <button
              onClick={() => setActivePreset("clean")}
              className={`p-4 rounded-xl text-left border-2 transition-all cursor-pointer ${
                activePreset === "clean"
                  ? "bg-emerald-50/70 border-emerald-505 text-emerald-900 shadow shadow-emerald-605/5"
                  : "bg-white border-slate-200 text-slate-500 hover:border-slate-300 hover:bg-slate-100"
              }`}
            >
              <div className="flex items-center gap-2 mb-1">
                <Leaf className="w-4 h-4 text-emerald-600" />
                <span className="font-bold text-sm">River Cleans</span>
              </div>
              <p className="text-xs text-slate-500 font-normal">Active filtration points monitoring water and wildlife safety.</p>
            </button>

            <button
              onClick={() => setActivePreset("energy")}
              className={`p-4 rounded-xl text-left border-2 transition-all cursor-pointer ${
                activePreset === "energy"
                  ? "bg-emerald-50/70 border-emerald-505 text-emerald-900 shadow shadow-emerald-605/5"
                  : "bg-white border-slate-200 text-slate-500 hover:border-slate-300 hover:bg-slate-100"
              }`}
            >
              <div className="flex items-center gap-2 mb-1">
                <Award className="w-4 h-4 text-emerald-600" />
                <span className="font-bold text-sm">Carbon Capture</span>
              </div>
              <p className="text-xs text-slate-500 font-normal">Quantifying averted gaseous methane via compost recycling.</p>
            </button>

            <button
              onClick={() => setActivePreset("sorting")}
              className={`p-4 rounded-xl text-left border-2 transition-all cursor-pointer sm:col-span-2 ${
                activePreset === "sorting"
                  ? "bg-emerald-50/70 border-emerald-505 text-emerald-900 shadow shadow-emerald-605/5"
                  : "bg-white border-slate-200 text-slate-500 hover:border-slate-300 hover:bg-slate-100"
              }`}
            >
              <div className="flex items-center gap-2 mb-1">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span className="font-bold text-sm">Industrial/Commercial Hub Grid</span>
              </div>
              <p className="text-xs text-slate-500 font-normal">Continuous coordination of solid metal aggregates, demolition lumber, and corporate ESG reporting nodes across Ontario.</p>
            </button>
          </div>
        </div>

        {/* Right column: The canvas container */}
        <div 
          ref={containerRef} 
          className="relative h-[450px] lg:h-[500px] w-full rounded-2xl bg-[#031109] border border-slate-200 shadow-xl overflow-hidden flex items-center justify-center group"
          id="canvas-container"
        >
          {/* Glassmorphic status board on top of canvas */}
          <div className="absolute top-4 left-4 z-10 bg-slate-950/80 backdrop-blur-md border border-emerald-900/30 px-3.5 py-2.5 rounded-xl">
            <span className="flex h-2 w-2 relative mb-1.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <div className="text-xs font-mono text-slate-300">GRID STATUS: <span className="text-emerald-400 font-bold uppercase">{activePreset}ING</span></div>
            <div className="text-[10px] font-mono text-slate-450">3D Nodes: 280 active links</div>
          </div>

          <div className="absolute bottom-4 right-4 z-10 text-[10px] text-slate-400 font-mono select-none px-2 py-1 bg-slate-950/40 rounded">
            Move mouse to gravity attract | Scroll to rotate
          </div>

          {/* Actual 3D Canvas */}
          <canvas ref={canvasRef} className="absolute inset-0 w-full h-full cursor-grab active:cursor-grabbing" id="threed-nodes-canvas"></canvas>
        </div>

      </div>
    </section>
  );
}
