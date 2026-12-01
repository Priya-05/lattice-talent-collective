import { useEffect, useRef } from "react";
import * as THREE from "three";
export default function LatticeScene() {
  const host = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = host.current;
    if (!el) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mobile = matchMedia("(max-width: 767px)").matches;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    } catch {
      return;
    }
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
    el.appendChild(renderer.domElement);
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
    camera.position.z = 18;
    const group = new THREE.Group();
    scene.add(group);
    const css = getComputedStyle(document.documentElement);
    const lightColor = new THREE.Color(css.getPropertyValue("--lattice-light").trim());
    const darkColor = new THREE.Color(css.getPropertyValue("--lattice-dark").trim());
    const geometry = new THREE.SphereGeometry(0.055, 10, 8);
    const material = new THREE.MeshBasicMaterial({
      color: lightColor,
      transparent: true,
      opacity: 0.8,
    });
    const count = mobile ? 4 : 6;
    const nodes: { mesh: THREE.Mesh; target: THREE.Vector3; loose: THREE.Vector3 }[] = [];
    for (let z = 0; z < 3; z++)
      for (let y = 0; y < count; y++)
        for (let x = 0; x < count; x++) {
          const target = new THREE.Vector3(
            (x - (count - 1) / 2) * 1.3,
            (y - (count - 1) / 2) * 1.3,
            (z - 1) * 1.3,
          );
          const loose = target
            .clone()
            .add(
              new THREE.Vector3(
                Math.sin(x * 7 + y * 4 + z) * 0.65,
                Math.cos(y * 5 + x + z) * 0.65,
                Math.sin(x + y * 3) * 0.7,
              ),
            );
          const mesh = new THREE.Mesh(geometry, material);
          group.add(mesh);
          nodes.push({ mesh, target, loose });
        }
    const pairs: [number, number][] = [];
    nodes.forEach((n, i) =>
      nodes.forEach((m, j) => {
        if (j > i && n.target.distanceTo(m.target) < 1.85) pairs.push([i, j]);
      }),
    );
    const positions = new Float32Array(pairs.length * 6);
    const lineGeometry = new THREE.BufferGeometry();
    lineGeometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const lineMaterial = new THREE.LineBasicMaterial({
      color: lightColor,
      transparent: true,
      opacity: 0.2,
    });
    const colors = new Float32Array(pairs.length * 6);
    lineGeometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    lineMaterial.vertexColors = true;
    const lines = new THREE.LineSegments(lineGeometry, lineMaterial);
    lines.frustumCulled = false;
    group.add(lines);
    let frame = 0;
    let progress = reduced ? 1 : 0;
    let active: "staffing" | "engineering" | null = null;
    let visible = true;
    const hover = (e: Event) => {
      active = (e as CustomEvent<"staffing" | "engineering" | null>).detail;
    };
    window.addEventListener("lattice-highlight", hover);
    const resize = () => {
      renderer.setSize(el.clientWidth, el.clientHeight);
      camera.aspect = el.clientWidth / el.clientHeight;
      camera.updateProjectionMatrix();
      group.position.x = mobile ? 0 : 4;
      group.position.y = mobile ? -2.4 : 0.1;
    };
    resize();
    window.addEventListener("resize", resize);
    const visibility = () => {
      visible = !document.hidden;
    };
    document.addEventListener("visibilitychange", visibility);
    const render = (time: number) => {
      const scroll =
        window.scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight);
      const target = reduced ? 1 : Math.min(1, scroll * 1.35);
      progress += (target - progress) * 0.07;
      const blend = Math.min(1, window.scrollY / 500);
      material.color.copy(lightColor).lerp(darkColor, blend);
      material.opacity = 0.8 - blend * 0.55;
      lineMaterial.color.setRGB(1, 1, 1);
      nodes.forEach((n, i) => {
        n.mesh.position.copy(n.loose).lerp(n.target, progress);
        if (!reduced && !mobile)
          n.mesh.position.y += Math.sin(time * 0.00035 + i) * 0.04 * (1 - progress);
      });
      pairs.forEach(([a, b], i) => {
        const first = nodes[a];
        const second = nodes[b];
        if (first && second) {
          first.mesh.position.toArray(positions, i * 6);
          second.mesh.position.toArray(positions, i * 6 + 3);
          const pathway = first.target.x < 0 ? "staffing" : "engineering";
          const intensity = active && active !== pathway ? 0.22 : 1;
          const color = new THREE.Color().copy(material.color).multiplyScalar(intensity);
          color.toArray(colors, i * 6);
          color.toArray(colors, i * 6 + 3);
        }
      });
      const attr = lineGeometry.getAttribute("position");
      attr.needsUpdate = true;
      lineGeometry.getAttribute("color").needsUpdate = true;
      lineGeometry.setDrawRange(
        0,
        Math.floor(pairs.length * (reduced ? 1 : 0.03 + progress * 0.97)) * 2,
      );
      lineMaterial.opacity = (active ? 0.42 : 0.16) + progress * 0.12;
      group.rotation.set(0.22 + progress * 0.12, -0.36 + progress * 0.2, -0.15);
      if (visible) renderer.render(scene, camera);
      frame = requestAnimationFrame(render);
    };
    frame = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("lattice-highlight", hover);
      document.removeEventListener("visibilitychange", visibility);
      geometry.dispose();
      material.dispose();
      lineGeometry.dispose();
      lineMaterial.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);
  return <div ref={host} aria-hidden="true" className="lattice-scene" />;
}
