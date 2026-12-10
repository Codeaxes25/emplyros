"use client";

import { useEffect, useRef } from "react";
import { systems } from "@/lib/site";

export function HeroScene({ ambient = false }: { ambient?: boolean }) {
  const sceneRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = sceneRef.current;
    if (!host) return;

    let disposed = false;
    let frame = 0;
    let renderer: import("three").WebGLRenderer | undefined;
    let scene: import("three").Scene | undefined;
    let resizeObserver: ResizeObserver | undefined;
    let visibilityObserver: IntersectionObserver | undefined;
    let cleanupScene: (() => void) | undefined;
    let pointerX = 0;
    let pointerY = 0;

    void import("three").then((THREE) => {
      if (disposed) return;

      scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 100);
      camera.position.set(0, 0, 6.8);

      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
      renderer.setClearColor(0x000000, 0);
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      host.appendChild(renderer.domElement);

      const stage = new THREE.Group();
      scene.add(stage);
      scene.add(new THREE.AmbientLight(0xb7b2ff, 2.1));

      const keyLight = new THREE.PointLight(0x887aff, 34, 12);
      keyLight.position.set(-3, 3, 4);
      scene.add(keyLight);

      const rimLight = new THREE.PointLight(0x59d9d1, 16, 10);
      rimLight.position.set(3, -2, -2);
      scene.add(rimLight);

      const core = new THREE.Mesh(
        new THREE.IcosahedronGeometry(1.12, 4),
        new THREE.MeshPhysicalMaterial({
          color: 0x6656e8,
          emissive: 0x241858,
          emissiveIntensity: 0.72,
          metalness: 0.16,
          roughness: 0.19,
          clearcoat: 0.9,
          clearcoatRoughness: 0.18,
        }),
      );
      stage.add(core);

      const aura = new THREE.Mesh(
        new THREE.SphereGeometry(1.34, 40, 40),
        new THREE.MeshBasicMaterial({
          color: 0x7565ff,
          side: THREE.BackSide,
          transparent: true,
          opacity: 0.12,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        }),
      );
      stage.add(aura);

      const wireframe = new THREE.Mesh(
        new THREE.IcosahedronGeometry(1.19, 2),
        new THREE.MeshBasicMaterial({
          color: 0xb9b2ff,
          wireframe: true,
          transparent: true,
          opacity: 0.2,
        }),
      );
      stage.add(wireframe);

      const orbitGroup = new THREE.Group();
      stage.add(orbitGroup);
      const ringMaterial = new THREE.MeshBasicMaterial({
        color: 0xaaa2ff,
        transparent: true,
        opacity: 0.34,
      });

      [
        [1.73, 0.15, 0.25],
        [1.95, 1.08, -0.5],
        [2.12, -0.85, 0.8],
      ].forEach(([radius, rotateX, rotateY]) => {
        const ring = new THREE.Mesh(
          new THREE.TorusGeometry(radius, 0.007, 8, 180),
          ringMaterial,
        );
        ring.rotation.set(rotateX, rotateY, 0);
        orbitGroup.add(ring);
      });

      const satelliteColors = [0x68dcd3, 0xb8a7ff, 0xf3b978, 0x8db5ff, 0xf18fac, 0xa2e1ac];
      satelliteColors.forEach((color, index) => {
        const angle = (index / satelliteColors.length) * Math.PI * 2;
        const satellite = new THREE.Mesh(
          new THREE.SphereGeometry(index % 2 === 0 ? 0.085 : 0.065, 20, 20),
          new THREE.MeshStandardMaterial({
            color,
            emissive: color,
            emissiveIntensity: 0.42,
            roughness: 0.26,
            metalness: 0.12,
          }),
        );
        satellite.position.set(Math.cos(angle) * 1.82, Math.sin(angle) * 1.12, 0);
        orbitGroup.add(satellite);
      });

      const particlePositions = new Float32Array(360 * 3);
      for (let index = 0; index < particlePositions.length; index += 3) {
        const radius = 2.15 + Math.random() * 1.5;
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(2 * Math.random() - 1);
        particlePositions[index] = radius * Math.sin(phi) * Math.cos(theta);
        particlePositions[index + 1] = radius * Math.sin(phi) * Math.sin(theta);
        particlePositions[index + 2] = radius * Math.cos(phi);
      }

      const particlesGeometry = new THREE.BufferGeometry();
      particlesGeometry.setAttribute(
        "position",
        new THREE.BufferAttribute(particlePositions, 3),
      );
      const particles = new THREE.Points(
        particlesGeometry,
        new THREE.PointsMaterial({
          color: 0xc3bfff,
          size: 0.018,
          transparent: true,
          opacity: 0.72,
        }),
      );
      scene.add(particles);

      const resize = () => {
        const { width, height } = host.getBoundingClientRect();
        if (!width || !height || !renderer) return;
        renderer.setSize(width, height, false);
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
      };

      const onPointerMove = (event: PointerEvent) => {
        const bounds = host.getBoundingClientRect();
        pointerX = ((event.clientX - bounds.left) / bounds.width - 0.5) * 2;
        pointerY = ((event.clientY - bounds.top) / bounds.height - 0.5) * 2;
      };
      const onPointerLeave = () => {
        pointerX = 0;
        pointerY = 0;
      };

      resizeObserver = new ResizeObserver(resize);
      resizeObserver.observe(host);
      resize();
      host.addEventListener("pointermove", onPointerMove, { passive: true });
      host.addEventListener("pointerleave", onPointerLeave, { passive: true });

      const render = () => {
        if (!renderer || !scene) return;
        stage.rotation.y += 0.0015 + pointerX * 0.0007;
        stage.rotation.x += (pointerY * 0.07 - stage.rotation.x) * 0.008;
        orbitGroup.rotation.y -= 0.0032;
        orbitGroup.rotation.z += 0.001;
        particles.rotation.y += 0.00025;
        renderer.render(scene, camera);
        frame = window.requestAnimationFrame(render);
      };

      const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      visibilityObserver = new IntersectionObserver(([entry]) => {
        if (disposed || !renderer || !scene) return;
        if (!entry.isIntersecting) {
          window.cancelAnimationFrame(frame);
          frame = 0;
          return;
        }

        if (reducedMotion) {
          renderer.render(scene, camera);
        } else if (!frame) {
          render();
        }
      });
      visibilityObserver.observe(host);

      cleanupScene = () => {
        resizeObserver?.disconnect();
        visibilityObserver?.disconnect();
        host.removeEventListener("pointermove", onPointerMove);
        host.removeEventListener("pointerleave", onPointerLeave);
        scene?.traverse((object) => {
          if (object instanceof THREE.Mesh || object instanceof THREE.Points) {
            object.geometry.dispose();
            const materials = Array.isArray(object.material)
              ? object.material
              : [object.material];
            materials.forEach((material) => material.dispose());
          }
        });
        renderer?.dispose();
      };
      host.dataset.sceneReady = "true";
    });

    return () => {
      disposed = true;
      window.cancelAnimationFrame(frame);
      host.removeAttribute("data-scene-ready");
      cleanupScene?.();
      renderer?.domElement.remove();
    };
  }, []);

  return (
    <div className={`hero-scene${ambient ? " hero-scene-ambient" : ""}`} aria-hidden="true">
      <div className="hero-scene-glow" />
      <div ref={sceneRef} className="hero-scene-canvas" />
      {!ambient && (
        <>
          <div className="scene-orbit-label scene-label-top">PEOPLE INTELLIGENCE</div>
          <div className="scene-orbit-label scene-label-bottom">ONE CONNECTED BRAIN</div>
        </>
      )}
    </div>
  );
}

export function HeroSystemLabels() {
  return (
    <div className="hero-system-labels">
      {systems.map((system, index) => (
        <span className={`hero-system-label hero-system-label-${index + 1}`} key={system.slug}>
          <span className="hero-system-dot" />
          {system.name}
        </span>
      ))}
    </div>
  );
}
