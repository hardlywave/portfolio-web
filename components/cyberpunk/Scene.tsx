"use client";
import { useEffect, useRef } from "react";
import * as THREE from "three";
import { SCENE_CONFIG, SCENE_CONFIG_MOBILE } from "@/constants/sceneConfig";

type Props = { moduleKey: string };

export default function Scene({ moduleKey }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const moduleRef = useRef(moduleKey);

  useEffect(() => {
    moduleRef.current = moduleKey;
  }, [moduleKey]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(canvas.offsetWidth, canvas.offsetHeight);
    renderer.outputColorSpace = THREE.SRGBColorSpace;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x05060a);
    scene.fog = new THREE.FogExp2(0x05060a, 0.042);

    const camera = new THREE.PerspectiveCamera(
      55,
      canvas.offsetWidth / canvas.offsetHeight,
      0.1,
      200,
    );
    camera.position.set(0, 2, 14);

    // Lights
    scene.add(new THREE.AmbientLight(0x1a1a2e, 1.2));
    const cyanLight = new THREE.PointLight(0x00f0ff, 4, 28);
    cyanLight.position.set(-6, 4, 2);
    scene.add(cyanLight);
    const magLight = new THREE.PointLight(0xff2bd6, 3, 22);
    magLight.position.set(7, 3, 1);
    scene.add(magLight);
    const vioLight = new THREE.PointLight(0xb06bff, 2.5, 20);
    vioLight.position.set(0, 6, -8);
    scene.add(vioLight);

    // Grid
    const grid = new THREE.GridHelper(80, 40, 0x00f0ff, 0x001a20);
    (grid.material as THREE.Material).opacity = 0.25;
    (grid.material as THREE.Material).transparent = true;
    grid.position.y = -2.5;
    scene.add(grid);

    // Wire materials
    const mCyan = new THREE.MeshBasicMaterial({
      color: 0x00f0ff,
      wireframe: true,
      transparent: true,
      opacity: 0.7,
    });
    const mMag = new THREE.MeshBasicMaterial({
      color: 0xff2bd6,
      wireframe: true,
      transparent: true,
      opacity: 0.6,
    });
    const mVio = new THREE.MeshBasicMaterial({
      color: 0xb06bff,
      wireframe: true,
      transparent: true,
      opacity: 0.55,
    });

    // Left cluster
    const ico = new THREE.Mesh(new THREE.IcosahedronGeometry(1.8, 1), mCyan);
    ico.position.set(-5.5, 0.5, -1);
    scene.add(ico);

    const octL = new THREE.Mesh(new THREE.OctahedronGeometry(1.1, 0), mMag);
    octL.position.set(-3.2, 2.8, -3.5);
    scene.add(octL);

    const ringL = new THREE.Mesh(
      new THREE.TorusGeometry(2.4, 0.04, 8, 80),
      mCyan,
    );
    ringL.rotation.x = Math.PI / 2.2;
    ringL.position.set(-5.5, 0.5, -1);
    scene.add(ringL);

    // Right cluster
    const torus = new THREE.Mesh(
      new THREE.TorusKnotGeometry(1.2, 0.35, 100, 16),
      mVio,
    );
    torus.position.set(5.5, 0.5, -1);
    scene.add(torus);

    const octR = new THREE.Mesh(new THREE.OctahedronGeometry(0.9, 0), mMag);
    octR.position.set(3.8, 2.5, -3);
    scene.add(octR);

    const ringR = new THREE.Mesh(
      new THREE.TorusGeometry(2.2, 0.04, 8, 80),
      mMag,
    );
    ringR.rotation.x = Math.PI / 2.5;
    ringR.position.set(5.5, 0.5, -1);
    scene.add(ringR);

    // Particles
    const N = 1200;
    const pos = new Float32Array(N * 3);
    for (let i = 0; i < N; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 80;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 40;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 80;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    const particles = new THREE.Points(
      pGeo,
      new THREE.PointsMaterial({
        color: 0x00f0ff,
        size: 0.09,
        transparent: true,
        opacity: 0.45,
      }),
    );
    scene.add(particles);

    const LEFT_ORIGIN_X = -5.5;
    const LEFT_ORIGIN_Y = 0.5;
    const RIGHT_ORIGIN_X = 5.5;
    const RIGHT_ORIGIN_Y = 0.5;

    let lx = 0,
      ly = 0,
      rx = 0,
      ry = 0;
    let t = 0;
    let raf: number;

    const isMobileRef = { current: window.innerWidth < 768 };
    const resizeForMobile = () => { isMobileRef.current = window.innerWidth < 768; };
    window.addEventListener("resize", resizeForMobile);

    function tick() {
      raf = requestAnimationFrame(tick);
      t += 0.008;

      // Camera lerp — debug override takes priority, then mobile/desktop config
      const mk = moduleRef.current;
      const configs = isMobileRef.current ? SCENE_CONFIG_MOBILE : SCENE_CONFIG;
      const baseCfg = configs[mk] ?? configs.hero;
      const cfg = window.__sceneOverride ?? baseCfg;
      const [tx, ty, tz] = cfg.camera;
      camera.position.x += (tx - camera.position.x) * 0.035;
      camera.position.y += (ty - camera.position.y) * 0.035;
      camera.position.z += (tz - camera.position.z) * 0.035;
      camera.lookAt(0, 0, 0);

      // Per-module cluster offsets - smooth lerp
      const [tlx, tly] = cfg.left;
      const [trx, try_] = cfg.right;
      const s = 0.04;
      lx += (tlx - lx) * s;
      ly += (tly - ly) * s;
      rx += (trx - rx) * s;
      ry += (try_ - ry) * s;

      ico.position.x = LEFT_ORIGIN_X + lx;
      ico.position.y = LEFT_ORIGIN_Y + ly;
      ringL.position.x = LEFT_ORIGIN_X + lx;
      ringL.position.y = LEFT_ORIGIN_Y + ly;
      octL.position.x = -3.2 + lx * 0.7;
      octL.position.y = 2.8 + ly * 0.7;

      torus.position.x = RIGHT_ORIGIN_X + rx;
      torus.position.y = RIGHT_ORIGIN_Y + ry;
      ringR.position.x = RIGHT_ORIGIN_X + rx;
      ringR.position.y = RIGHT_ORIGIN_Y + ry;
      octR.position.x = 3.8 + rx * 0.7;
      octR.position.y = 2.5 + ry * 0.7;

      // Rotations
      ico.rotation.x = t * 0.3;
      ico.rotation.y = t * 0.5;
      octL.rotation.x = t * 0.4;
      octL.rotation.y = t * 0.3;
      ringL.rotation.z = t * 0.2;
      torus.rotation.x = t * 0.25;
      torus.rotation.y = t * 0.4;
      octR.rotation.x = t * 0.35;
      octR.rotation.z = t * 0.25;
      ringR.rotation.z = -t * 0.15;
      particles.rotation.y = t * 0.02;

      renderer.render(scene, camera);
    }
    tick();

    function onResize() {
      const w = canvas!.offsetWidth,
        h = canvas!.offsetHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    }
    const ro = new ResizeObserver(onResize);
    ro.observe(canvas);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      renderer.dispose();
      window.removeEventListener("resize", resizeForMobile);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        zIndex: 1,
        display: "block",
      }}
    />
  );
}
