import { useEffect, useRef } from "react";
import * as THREE from "three";

const vertexShader = `
  varying vec2 vUv;
  uniform float time;
  uniform float effectStrength;
  uniform vec2 mousePos;
  void main() {
    vUv = uv;
    vec3 pos = position;
    if (effectStrength > 0.0) {
      float m = 1.0 - distance(uv, mousePos);
      m = smoothstep(0.0, 0.8, m);
      float wave = sin(pos.x * 8.0 + time * 2.0) * 0.02;
      pos.z += wave * effectStrength * m;
    }
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }`;

const fragmentShader = `
  uniform sampler2D tDiffuse;
  uniform float time;
  uniform float effectStrength;
  uniform vec2 mousePos;
  varying vec2 vUv;
  void main() {
    vec2 uv = vUv;
    vec4 base = texture2D(tDiffuse, uv);
    float gray = dot(base.rgb, vec3(0.299, 0.587, 0.114));
    vec3 desat = mix(base.rgb, vec3(gray), 0.3);
    vec3 col = desat;
    if (effectStrength > 0.0) {
      float m = 1.0 - distance(uv, mousePos);
      m = smoothstep(0.0, 0.6, m);
      float shift = sin(time * 3.0 + m * 5.0) * 0.02;
      vec3 shifted = vec3(
        texture2D(tDiffuse, uv + vec2(shift, 0.0)).r,
        base.g,
        texture2D(tDiffuse, uv - vec2(shift, 0.0)).b
      );
      col = mix(desat, shifted, m * effectStrength);
      float hl = smoothstep(0.4, 0.0, distance(uv, mousePos));
      col += vec3(0.1, 0.05, 0.0) * hl * effectStrength * 0.5;
    }
    float v = 1.0 - length(uv - 0.5) * 0.5;
    v = smoothstep(0.5, 1.0, v);
    gl_FragColor = vec4(col * v, 1.0);
  }`;

export default function ImageWave({ className = "", textureImage }) {
  const mount = useRef(null);

  useEffect(() => {
    const el = mount.current;
    const camera = new THREE.PerspectiveCamera(70, el.clientWidth / el.clientHeight, 0.01, 10);
    camera.position.z = 1.2;
    const scene = new THREE.Scene();

    const tex = new THREE.TextureLoader().load(textureImage);
    tex.wrapS = tex.wrapT = THREE.ClampToEdgeWrapping;
    tex.minFilter = tex.magFilter = THREE.LinearFilter;

    const uniforms = {
      tDiffuse: { value: tex },
      time: { value: 0 },
      effectStrength: { value: 0 },
      mousePos: { value: new THREE.Vector2(0.5, 0.5) },
    };
    const mesh = new THREE.Mesh(
      new THREE.PlaneGeometry(2.5, 2.5, 32, 32),
      new THREE.ShaderMaterial({ uniforms, vertexShader, fragmentShader })
    );
    scene.add(mesh);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(el.clientWidth, el.clientHeight);
    el.appendChild(renderer.domElement);

    const onMove = (e) => {
      const r = el.getBoundingClientRect();
      uniforms.mousePos.value.set((e.clientX - r.left) / r.width, 1 - (e.clientY - r.top) / r.height);
    };
    const ramp = (to, step) => {
      const tick = () => {
        const v = uniforms.effectStrength.value;
        if ((to === 1 && v < 1) || (to === 0 && v > 0)) {
          uniforms.effectStrength.value = to === 1 ? Math.min(1, v + step) : Math.max(0, v - step);
          requestAnimationFrame(tick);
        }
      };
      tick();
    };
    const onEnter = () => ramp(1, 0.04);
    const onLeave = () => ramp(0, 0.03);
    el.addEventListener("mousemove", onMove);
    el.addEventListener("mouseenter", onEnter);
    el.addEventListener("mouseleave", onLeave);

    const clock = new THREE.Clock();
    let raf;
    const loop = () => {
      raf = requestAnimationFrame(loop);
      uniforms.time.value = clock.getElapsedTime();
      renderer.render(scene, camera);
    };
    loop();

    const onResize = () => {
      camera.aspect = el.clientWidth / el.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(el.clientWidth, el.clientHeight);
    };
    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      el.removeEventListener("mousemove", onMove);
      el.removeEventListener("mouseenter", onEnter);
      el.removeEventListener("mouseleave", onLeave);
      mesh.geometry.dispose(); mesh.material.dispose(); tex.dispose(); renderer.dispose();
      if (renderer.domElement.parentNode === el) el.removeChild(renderer.domElement);
    };
  }, [textureImage]);

  return (
    <div ref={mount} className={`${className} w-full h-full cursor-pointer transition-all duration-300 ease-out hover:scale-[1.01]`}
         style={{ borderRadius: 2, overflow: "hidden" }} />
  );
}
