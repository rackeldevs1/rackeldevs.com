import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import {
  CRUCIBLEXD_SKIN_DATA_URI,
  applyMinecraftBoxUVs,
} from '../utils/minecraftTextures';

interface MinecraftViewer3DProps {
  scrollYRef?: React.MutableRefObject<number>;
  scrollY?: number;
}

export const MinecraftViewer3D: React.FC<MinecraftViewer3DProps> = React.memo(
  ({ scrollYRef, scrollY = 0 }) => {
    const mountRef = useRef<HTMLDivElement>(null);
    const fallbackScrollRef = useRef(scrollY);
    fallbackScrollRef.current = scrollY;
    const activeScrollRef = scrollYRef ?? fallbackScrollRef;

    const isDraggingRef = useRef(false);
    const dragRotationYRef = useRef(0);
    const dragVelocityYRef = useRef(0);
    const dragPitchXRef = useRef(0);
    const targetPitchXRef = useRef(0);
    const lastPointerXRef = useRef(0);
    const lastPointerYRef = useRef(0);

    useEffect(() => {
      const container = mountRef.current;
      if (!container) return;

      const width = container.clientWidth || 320;
      const height = container.clientHeight || 340;

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 100);
      camera.position.set(0, 0.9, 4.3);
      camera.lookAt(0, 0.9, 0);

      const renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
      renderer.setClearColor(0x000000, 0);
      renderer.setSize(width, height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.4;
      // Allow vertical page scrolling on mobile while capturing horizontal spin
      renderer.domElement.style.touchAction = 'pan-y';
      container.appendChild(renderer.domElement);

      const textureLoader = new THREE.TextureLoader();
      const skinTexture = textureLoader.load(CRUCIBLEXD_SKIN_DATA_URI);
      skinTexture.magFilter = THREE.NearestFilter;
      skinTexture.minFilter = THREE.NearestFilter;
      skinTexture.colorSpace = THREE.SRGBColorSpace;
      skinTexture.generateMipmaps = false;

      const innerMaterial = new THREE.MeshStandardMaterial({
        map: skinTexture,
        roughness: 0.45,
        metalness: 0.05,
      });

      const outerMaterial = new THREE.MeshStandardMaterial({
        map: skinTexture,
        transparent: true,
        alphaTest: 0.1,
        side: THREE.DoubleSide,
        roughness: 0.4,
        metalness: 0.08,
      });

      const characterGroup = new THREE.Group();
      scene.add(characterGroup);

      const S = 1 / 16;

      const createSkinPart = (
        w: number,
        h: number,
        d: number,
        innerUV: [number, number],
        outerUV: [number, number],
        pivotOffsetY: number = 0
      ) => {
        const group = new THREE.Group();

        const innerGeo = new THREE.BoxGeometry(w * S, h * S, d * S);
        applyMinecraftBoxUVs(innerGeo, innerUV[0], innerUV[1], w, h, d);
        const innerMesh = new THREE.Mesh(innerGeo, innerMaterial);
        innerMesh.position.y = pivotOffsetY;
        group.add(innerMesh);

        const inflate = 1.055;
        const outerGeo = new THREE.BoxGeometry(
          w * S * inflate,
          h * S * inflate,
          d * S * inflate
        );
        applyMinecraftBoxUVs(outerGeo, outerUV[0], outerUV[1], w, h, d);
        const outerMesh = new THREE.Mesh(outerGeo, outerMaterial);
        outerMesh.position.y = pivotOffsetY;
        group.add(outerMesh);

        return { group };
      };

      const head = createSkinPart(8, 8, 8, [0, 0], [32, 0], 4 * S);
      head.group.position.set(0, 1.25, 0);
      characterGroup.add(head.group);

      const torso = createSkinPart(8, 12, 4, [16, 16], [16, 32], 0);
      torso.group.position.set(0, 0.875, 0);
      characterGroup.add(torso.group);

      const rightArm = createSkinPart(4, 12, 4, [40, 16], [40, 32], -4 * S);
      rightArm.group.position.set(-6 * S, 1.125, 0);
      characterGroup.add(rightArm.group);

      const leftArm = createSkinPart(4, 12, 4, [32, 48], [48, 48], -4 * S);
      leftArm.group.position.set(6 * S, 1.125, 0);
      characterGroup.add(leftArm.group);

      const rightLeg = createSkinPart(4, 12, 4, [0, 16], [0, 32], -6 * S);
      rightLeg.group.position.set(-2 * S, 0.5, 0);
      characterGroup.add(rightLeg.group);

      const leftLeg = createSkinPart(4, 12, 4, [16, 48], [0, 48], -6 * S);
      leftLeg.group.position.set(2 * S, 0.5, 0);
      characterGroup.add(leftLeg.group);

      // Studio lighting
      const ambientLight = new THREE.AmbientLight(0xffffff, 1.9);
      scene.add(ambientLight);

      const keyLight = new THREE.DirectionalLight(0xffffff, 2.3);
      keyLight.position.set(3, 5, 4.5);
      scene.add(keyLight);

      const rimLight = new THREE.PointLight(0x38bdf8, 2.5, 10);
      rimLight.position.set(-2.5, 2.0, -2.2);
      scene.add(rimLight);

      const fillLight = new THREE.PointLight(0xa855f7, 2.0, 10);
      fillLight.position.set(2.5, 1.2, 2.5);
      scene.add(fillLight);

      // Single-finger / pointer spin & tilt without blocking vertical page scroll
      const handlePointerDown = (e: PointerEvent) => {
        isDraggingRef.current = true;
        lastPointerXRef.current = e.clientX;
        lastPointerYRef.current = e.clientY;
      };

      const handlePointerMove = (e: PointerEvent) => {
        if (!isDraggingRef.current) return;
        const deltaX = e.clientX - lastPointerXRef.current;
        const deltaY = e.clientY - lastPointerYRef.current;
        lastPointerXRef.current = e.clientX;
        lastPointerYRef.current = e.clientY;

        // Horizontal spin velocity + subtle vertical pitch tilt
        dragVelocityYRef.current = deltaX * 0.015;
        dragRotationYRef.current += dragVelocityYRef.current;
        targetPitchXRef.current = Math.max(
          -0.28,
          Math.min(0.28, targetPitchXRef.current + deltaY * 0.005)
        );
      };

      const handlePointerUp = () => {
        isDraggingRef.current = false;
        targetPitchXRef.current = 0;
      };

      const domElem = renderer.domElement;
      domElem.addEventListener('pointerdown', handlePointerDown, { passive: true });
      window.addEventListener('pointermove', handlePointerMove, { passive: true });
      window.addEventListener('pointerup', handlePointerUp, { passive: true });
      window.addEventListener('pointercancel', handlePointerUp, { passive: true });

      let animationFrameId: number;
      const startTime = performance.now();

      const animate = () => {
        animationFrameId = requestAnimationFrame(animate);
        const t = (performance.now() - startTime) * 0.001;

        if (!isDraggingRef.current) {
          dragRotationYRef.current += dragVelocityYRef.current;
          dragVelocityYRef.current *= 0.92;
          targetPitchXRef.current *= 0.88;
        }

        dragPitchXRef.current +=
          (targetPitchXRef.current - dragPitchXRef.current) * 0.12;

        const scrollAngle = activeScrollRef.current * 0.0055;
        const targetRotY =
          Math.sin(t * 0.6) * 0.32 + scrollAngle + dragRotationYRef.current;
        characterGroup.rotation.y += (targetRotY - characterGroup.rotation.y) * 0.1;
        characterGroup.rotation.x = dragPitchXRef.current;
        characterGroup.position.y = Math.sin(t * 1.7) * 0.03;

        const swing = Math.sin(t * 1.9) * 0.26;
        rightArm.group.rotation.x = swing;
        rightArm.group.rotation.z = -0.05;

        leftArm.group.rotation.x = -swing;
        leftArm.group.rotation.z = 0.05;

        rightLeg.group.rotation.x = -swing * 0.75;
        leftLeg.group.rotation.x = swing * 0.75;

        head.group.rotation.y = Math.sin(t * 0.8) * 0.14;
        head.group.rotation.x =
          Math.cos(t * 0.6) * 0.05 + dragPitchXRef.current * 0.4;

        renderer.render(scene, camera);
      };

      animate();

      const handleResize = () => {
        if (!container) return;
        const w = container.clientWidth || 320;
        const h = container.clientHeight || 340;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      };

      window.addEventListener('resize', handleResize, { passive: true });

      return () => {
        cancelAnimationFrame(animationFrameId);
        domElem.removeEventListener('pointerdown', handlePointerDown);
        window.removeEventListener('pointermove', handlePointerMove);
        window.removeEventListener('pointerup', handlePointerUp);
        window.removeEventListener('pointercancel', handlePointerUp);
        window.removeEventListener('resize', handleResize);
        if (domElem && container.contains(domElem)) {
          container.removeChild(domElem);
        }
        skinTexture.dispose();
        innerMaterial.dispose();
        outerMaterial.dispose();
        renderer.dispose();
      };
    }, [activeScrollRef]);

    return (
      <div className="relative flex items-center justify-center w-full h-full bg-transparent touch-pan-y">
        <div
          ref={mountRef}
          data-testid="minecraft-3d-canvas"
          className="relative z-10 w-full h-full bg-transparent cursor-grab active:cursor-grabbing select-none touch-pan-y"
        />
      </div>
    );
  }
);
