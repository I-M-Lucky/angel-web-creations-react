import { useEffect, useRef } from "react";
import * as THREE from "three";

// Video texture on a plane with a waving "cloth" vertex shader + soft lighting
export default function VideoCloth({ videoSrc }) {
  const mount = useRef(null);

  useEffect(() => {
    const el = mount.current;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, el.clientWidth / el.clientHeight, 0.1, 1000);
    camera.position.z = 4;
    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(el.clientWidth, el.clientHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    el.appendChild(renderer.domElement);

    const video = document.createElement("video");
    Object.assign(video, { src: videoSrc, crossOrigin: "anonymous", loop: true, muted: true, playsInline: true, autoplay: true, preload: "auto" });
    video.play().catch(() => {});
    const tex = new THREE.VideoTexture(video);
    tex.wrapS = tex.wrapT = THREE.ClampToEdgeWrapping;
    tex.minFilter = tex.magFilter = THREE.LinearFilter;
    tex.colorSpace = THREE.SRGBColorSpace;

    const geo = new THREE.PlaneGeometry(4.9, 2.756, 200, 200);
    const mat = new THREE.ShaderMaterial({
      uniforms: { time: { value: 0 }, tex: { value: tex }, lightDirection: { value: new THREE.Vector3(0.5, 1.2, 0.8).normalize() } },
      vertexShader: `
        uniform float time;
        varying vec2 vUv;
        varying vec3 vWorldPos;
        void main() {
          vUv = uv;
          vec3 pos = position;
          pos.z += sin(pos.x * 2.0 + time * 1.5) * 0.08;
          pos.z += cos(pos.y * 3.0 + time * 1.2) * 0.05;
          pos.y += sin(pos.x * 1.2 + time) * 0.03;
          vec4 wp = modelMatrix * vec4(pos, 1.0);
          vWorldPos = wp.xyz;
          gl_Position = projectionMatrix * viewMatrix * wp;
        }`,
      fragmentShader: `
        uniform sampler2D tex;
        uniform vec3 lightDirection;
        varying vec2 vUv;
        varying vec3 vWorldPos;
        void main() {
          vec3 dx = dFdx(vWorldPos);
          vec3 dy = dFdy(vWorldPos);
          vec3 n = normalize(cross(dx, dy));
          vec3 l = normalize(lightDirection);
          vec3 v = normalize(-vWorldPos);
          vec3 base = texture2D(tex, vUv).rgb;
          float diff = max(dot(n, l), 0.0);
          vec3 r = reflect(-l, n);
          float spec = pow(max(dot(v, r), 0.0), 10.0) * 0.08;
          float fres = pow(1.0 - max(dot(v, n), 0.0), 2.0) * 0.05;
          gl_FragColor = vec4(base * (0.6 + diff * 0.4) + vec3(1.0) * spec + base * fres, 1.0);
        }`,
      side: THREE.DoubleSide,
    });
    scene.add(new THREE.Mesh(geo, mat));
    scene.background = new THREE.Color(0x0d0d0d);

    const clock = new THREE.Clock();
    let raf;
    const loop = () => { raf = requestAnimationFrame(loop); mat.uniforms.time.value = clock.getElapsedTime(); renderer.render(scene, camera); };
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
      if (renderer.domElement.parentNode === el) el.removeChild(renderer.domElement);
      renderer.dispose(); geo.dispose(); mat.dispose(); tex.dispose();
      video.pause(); video.src = ""; video.load();
    };
  }, [videoSrc]);

  return <div ref={mount} className="h-full w-full" />;
}
