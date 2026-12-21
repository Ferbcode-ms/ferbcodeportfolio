"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MASCOT_VERTEX_SHADER, MASCOT_FRAGMENT_SHADER } from "./mascotShader";
import { createSebMascotRig } from "./sebMascotRig";

gsap.registerPlugin(ScrollTrigger);

interface MascotPlace {
  x: number;
  y: number;
  radius: number;
  turn: number;
  clip: number;
  badge: number;
  beside: number;
  bubble: number;
  ceiling: number;
}

interface SectionInfo {
  el: HTMLElement;
  type: string;
  start: number;
  end: number;
  place: MascotPlace;
  ring?: string;
  outfit?: string;
}

export default function MascotEngine() {
  const layerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const handleRef = useRef<HTMLDivElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);
  const bubbleRef = useRef<HTMLDivElement>(null);

  const [activeQuip, setActiveQuip] = useState<string | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [bubbleLine, setBubbleLine] = useState<
    "intro" | "hint" | "return" | "outro" | "copied"
  >("intro");
  const [bubbleVisible, setBubbleVisible] = useState(true);

  const mascotInstanceRef = useRef<any>(null);
  const quipTimerRef = useRef<NodeJS.Timeout | null>(null);
  const idleHintTimerRef = useRef<NodeJS.Timeout | null>(null);
  const hasScrolledDownRef = useRef(false);
  const activeQuipRef = useRef<string | null>(null);
  const menuOpenRef = useRef(false);

  useEffect(() => {
    activeQuipRef.current = activeQuip;
  }, [activeQuip]);

  useEffect(() => {
    menuOpenRef.current = menuOpen;
  }, [menuOpen]);

  useEffect(() => {
    if (!canvasRef.current || !handleRef.current || !badgeRef.current || !bubbleRef.current) return;

    const canvas = canvasRef.current;
    const handle = handleRef.current;
    const badge = badgeRef.current;
    const badgeInner = badge.firstElementChild as HTMLElement | null;
    const bubble = bubbleRef.current;

    // Authentic Sikh mascot look
    const look = {
      turban: true,
      beard: false,
      colors: {
        skin: "#fbf3ec",
        hair: "#1c1c1c",
        beard: "#0b0b0c",
        sweater: "#262c3a",
        turban: "#5b6d88",
        ink: "#0b0b0c",
        paper: "#fbfbf8",
      },
    };

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: false });
    } catch (e) {
      console.warn("WebGL not supported, falling back", e);
      return;
    }

    const renderTarget = new THREE.WebGLRenderTarget(1, 1, {
      type: THREE.HalfFloatType,
      minFilter: THREE.NearestFilter,
      magFilter: THREE.NearestFilter,
    });

    const orthCamera = new THREE.OrthographicCamera(0, 1, 0, -1, 0, 4000);
    orthCamera.position.z = 2000;

    const mainScene = new THREE.Scene();
    const dirLight1 = new THREE.DirectionalLight("#ffffff", 2.4);
    dirLight1.position.set(-3, 4, 5);
    const dirLight2 = new THREE.DirectionalLight("#ffffff", 2.2);
    dirLight2.position.set(5, 1.5, -4);
    const hemiLight = new THREE.HemisphereLight("#ffffff", "#5a5a5a", 1.1);
    mainScene.add(hemiLight, dirLight1, dirLight2);

    // Bayer 4x4 Dither Shader Quad Scene
    const quadScene = new THREE.Scene();
    const shaderMat = new THREE.ShaderMaterial({
      uniforms: {
        uScene: { value: renderTarget.texture },
        uClip: { value: new THREE.Vector3(0, 0, 10000) },
        uTug: { value: new THREE.Vector2(0, 0) },
        uInk: { value: new THREE.Color(look.colors.ink) },
        uPaper: { value: new THREE.Color(look.colors.paper) },
        uPrint: { value: new THREE.Vector4(1, 1, 0, 1) },
      },
      vertexShader: MASCOT_VERTEX_SHADER,
      fragmentShader: MASCOT_FRAGMENT_SHADER,
    });
    const quadMesh = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), shaderMat);
    quadScene.add(quadMesh);

    // Build Rig
    const mascot = createSebMascotRig(look);
    mascotInstanceRef.current = mascot;
    mainScene.add(mascot.root);

    mascot.blink();
    mascot.glance();

    // Mathematical grid placement formulas matching sebg.ch
    const Xg: Record<
      string,
      (p: {
        width: number;
        height: number;
        span: (a: number, b: number) => number;
        columns: (a: number) => number;
        ring: { left: number; top: number; width: number; height: number };
        textBottom?: () => number;
      }) => MascotPlace
    > = {
      hero: ({ width: i, height: e, span: t, columns: n, textBottom: r }) =>
        i < 768
          ? {
              x: t(1, 4),
              y: e * 0.74,
              radius: Math.min(e * 0.13, i * 0.3),
              turn: -0.15,
              clip: 1e4,
              badge: 0,
              beside: 0,
              bubble: n(4),
              ceiling: r ? r() : 0,
            }
          : {
              x: t(9, 12),
              y: e * 0.6,
              radius: e * 0.17,
              turn: -0.15,
              clip: 1e4,
              badge: 0,
              beside: 0,
              bubble: n(4),
              ceiling: 0,
            },
      left: ({ width: i, height: e, span: t, columns: n }) =>
        i < 768 || e >= i
          ? {
              x: i < 768 ? t(1, 1) : t(1, 3),
              y: e * 0.92 - 64,
              radius: e * 0.075,
              turn: 0.2,
              clip: 1e4,
              badge: 0,
              beside: 1,
              bubble: n(4),
              ceiling: 0,
            }
          : {
              x: t(1, 3),
              y: e - Math.min(e * 0.36, i * 0.216),
              radius: Math.min(e * 0.15, i * 0.09),
              turn: 0.2,
              clip: 1e4,
              badge: 0,
              beside: 0,
              bubble: n(3),
              ceiling: 0,
            },
      right: ({ width: i, height: e, span: t, columns: n }) =>
        i < 768 || e >= i
          ? {
              x: i < 768 ? t(4, 4) : t(10, 12),
              y: e * 0.92 - 64,
              radius: e * 0.075,
              turn: -0.2,
              clip: 1e4,
              badge: 0,
              beside: 1,
              bubble: n(4),
              ceiling: 0,
            }
          : {
              x: t(10, 12),
              y: e - Math.min(e * 0.36, i * 0.216),
              radius: Math.min(e * 0.15, i * 0.09),
              turn: -0.2,
              clip: 1e4,
              badge: 0,
              beside: 0,
              bubble: n(3),
              ceiling: 0,
            },
      badge: ({ ring: i, columns: e }) => ({
        x: i.left + i.width / 2,
        y: i.top + i.height * 0.46,
        radius: i.width * 0.28,
        turn: 0,
        clip: i.width / 2,
        badge: 1,
        beside: 0,
        bubble: e(4),
        ceiling: 0,
      }),
      outro: ({ width: i, height: e, span: t, columns: n, textBottom: r }) => {
        if (i >= 768) {
          return {
            x: t(9, 12),
            y: e * 0.62,
            radius: e * 0.17,
            turn: -0.15,
            clip: 1e4,
            badge: 0,
            beside: 0,
            bubble: n(4),
            ceiling: 0,
          };
        }
        const s = (r ? r() : 0) + 20;
        const a = Math.min(e * 0.12, i * 0.28, (e - s) / 3.75);
        return {
          x: t(1, 3),
          y: Math.max(e * 0.76, s + a * 1.75),
          radius: a,
          turn: -0.15,
          clip: 1e4,
          badge: 0,
          beside: 0,
          bubble: n(4),
          ceiling: 0,
        };
      },
      project: ({ width: i, height: e, span: t, columns: n }) =>
        i < 768
          ? {
              x: t(3, 4),
              y: e * 0.9,
              radius: e * 0.06,
              turn: -0.2,
              clip: 1e4,
              badge: 0,
              beside: 0,
              bubble: n(4),
              ceiling: 0,
            }
          : {
              x: t(10, 12),
              y: e * 0.62,
              radius: e * 0.14,
              turn: -0.2,
              clip: 1e4,
              badge: 0,
              beside: 0,
              bubble: n(4),
              ceiling: 0,
            },
    };

    // Calculate section placements based on page grid tokens
    let sectionData: SectionInfo[] = [];

    const computeSections = () => {
      const isMobile = window.innerWidth < 768;
      const rootStyle = getComputedStyle(document.documentElement);
      const margin = parseFloat(rootStyle.getPropertyValue("--margin")) || (isMobile ? 20 : 44);
      const gutter = parseFloat(rootStyle.getPropertyValue("--gutter")) || (isMobile ? 12 : 22);
      const cols = isMobile ? 4 : 12;
      const clientW = document.documentElement.clientWidth;
      const colWidth = (clientW - 2 * margin - (cols - 1) * gutter) / cols;

      const span = (fromCol: number, toCol: number) =>
        margin +
        (fromCol - 1) * (colWidth + gutter) +
        ((toCol - fromCol + 1) * colWidth + (toCol - fromCol) * gutter) / 2;

      const columns = (count: number) => count * colWidth + (count - 1) * gutter;

      const ringRect = badge.getBoundingClientRect();
      const ring = {
        left: ringRect.left,
        top: ringRect.top,
        width: ringRect.width || (isMobile ? 112 : 160),
        height: ringRect.height || (isMobile ? 112 : 160),
      };

      const H = window.innerHeight;
      const params = {
        width: window.innerWidth,
        height: H,
        ring,
        span,
        columns,
      };

      const sections = Array.from(document.querySelectorAll("[data-mascot]")) as HTMLElement[];
      sectionData = sections.map((sec) => {
        const top = sec.getBoundingClientRect().top + window.scrollY;
        const type = sec.dataset.mascot || "hero";
        const placeFn = Xg[type] || Xg.hero;
        return {
          el: sec,
          type,
          start: top - H,
          end: top,
          place: placeFn({
            ...params,
            textBottom: () => {
              const last = sec.lastElementChild as HTMLElement;
              return last ? H - sec.offsetHeight + last.offsetTop + last.offsetHeight : 0;
            },
          }),
          ring: sec.dataset.mascotRing,
          outfit: sec.dataset.mascotOutfit,
        };
      });
    };

    // Continuous scroll interpolation helpers
    const easeInOut = gsap.parseEase("power2.inOut");
    const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
    const geomLerp = (a: number, b: number, t: number) =>
      Math.exp(lerp(Math.log(Math.max(1, a)), Math.log(Math.max(1, b)), t));

    const interpolatePlace = (
      from: MascotPlace,
      to: MascotPlace,
      t: number,
      scrollDir: number
    ): MascotPlace => {
      const r = easeInOut(t);
      const dx = to.x - from.x;
      return {
        x: lerp(from.x, to.x, r),
        y: lerp(from.y, to.y, r),
        radius: geomLerp(from.radius, to.radius, r),
        turn:
          lerp(from.turn, to.turn, r) +
          scrollDir *
            Math.sign(dx) *
            (Math.PI / 4) *
            Math.min(1, Math.abs(dx) / (window.innerWidth * 0.25)) *
            Math.min(1, 1.6 * Math.sin(Math.PI * t)),
        clip: geomLerp(from.clip, to.clip, r),
        badge: lerp(from.badge, to.badge, r),
        beside: lerp(from.beside, to.beside, r),
        bubble: lerp(from.bubble, to.bubble, r),
        ceiling: lerp(from.ceiling, to.ceiling, r),
      };
    };

    const getPlacementAtScroll = (
      scrollY: number,
      scrollDir: number
    ): {
      place: MascotPlace;
      ring?: string;
      outfit?: string;
      activeType: string;
    } => {
      if (!sectionData.length) {
        const H = window.innerHeight;
        const W = window.innerWidth;
        return {
          place: {
            x: W * 0.78,
            y: H * 0.62,
            radius: H * 0.17,
            turn: -0.15,
            clip: 1e4,
            badge: 0,
            beside: 0,
            bubble: 320,
            ceiling: 0,
          },
          ring: undefined,
          outfit: undefined,
          activeType: "hero",
        };
      }

      let curPlace = sectionData[0].place;
      let curRing = sectionData[0].ring;
      let curOutfit = sectionData[0].outfit;
      let activeType = sectionData[0].type;

      for (let idx = 1; idx < sectionData.length; idx++) {
        const sec = sectionData[idx];
        if (scrollY <= sec.start) break;
        const progress = Math.min((scrollY - sec.start) / Math.max(1, sec.end - sec.start), 1);
        curPlace = interpolatePlace(curPlace, sec.place, progress, scrollDir);
        if (progress > 0.5) {
          if (sec.ring) curRing = sec.ring;
          if (sec.outfit) curOutfit = sec.outfit;
          activeType = sec.type;
        }
      }

      return { place: curPlace, ring: curRing, outfit: curOutfit, activeType };
    };

    // Resize Handler
    let wasMobile = window.innerWidth < 768;
    const handleResize = () => {
      const isMobile = window.innerWidth < 768;
      if (wasMobile !== isMobile) {
        wasMobile = isMobile;
        triggerQuip(isMobile ? "Ooh, mobile mode." : "Back to the big screen.");
      }

      const an = isMobile
        ? Math.round((window.devicePixelRatio * 4) / 3) / window.devicePixelRatio
        : 2;
      const w = Math.ceil(window.innerWidth / an);
      const h = Math.ceil(window.innerHeight / an);

      canvas.style.width = `${w * an}px`;
      canvas.style.height = `${h * an}px`;
      renderer?.setSize(w, h, false);
      renderTarget.setSize(w, h);

      orthCamera.right = w * an;
      orthCamera.top = 0;
      orthCamera.bottom = -h * an;
      orthCamera.updateProjectionMatrix();

      computeSections();
    };

    handleResize();
    window.addEventListener("resize", handleResize);

    // Recompute section coordinates if sections stream in or change height
    const resizeObserver = new ResizeObserver(() => computeSections());
    resizeObserver.observe(document.body);
    const mutationObserver = new MutationObserver(() => computeSections());
    mutationObserver.observe(document.body, { childList: true, subtree: true });

    // Inertia & Dragging
    const dragOffset = { x: 0, y: 0 };
    let isDragging = false;
    let dragStart = { x: 0, y: 0 };

    const onPointerDown = (e: PointerEvent) => {
      if (e.button !== 0) return;
      isDragging = true;
      dragStart = { x: e.clientX, y: e.clientY };
      handle.setPointerCapture(e.pointerId);
      handle.style.cursor = "grabbing";
      mascot.grab();
      mascot.talk();
      setBubbleVisible(false);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!isDragging) return;
      dragOffset.x = e.clientX - dragStart.x;
      dragOffset.y = e.clientY - dragStart.y;
    };

    const onPointerUp = (e: PointerEvent) => {
      if (!isDragging) return;
      isDragging = false;
      try {
        handle.releasePointerCapture(e.pointerId);
      } catch {}
      handle.style.cursor = "grab";
      mascot.drop(false);
      setBubbleVisible(true);

      gsap.to(dragOffset, {
        x: 0,
        y: 0,
        duration: 0.9,
        ease: "elastic.out(1, 0.4)",
      });
    };

    handle.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);
    window.addEventListener("pointercancel", onPointerUp);

    // Head tracking follow pointer
    const onWindowPointerMove = (e: PointerEvent) => {
      mascot.follow({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("pointermove", onWindowPointerMove);

    // Scroll smoothing state
    let lastScrollY = window.scrollY;
    let smoothedScrollY = window.scrollY;
    let scrollDir = 1;
    let lastActiveType = "hero";

    // Idle timer for Hero grab hint
    const resetIdleHintTimer = () => {
      if (idleHintTimerRef.current) clearTimeout(idleHintTimerRef.current);
      idleHintTimerRef.current = setTimeout(() => {
        if (window.scrollY < 120 && !hasScrolledDownRef.current) {
          setBubbleLine("hint");
          mascot.talk();
        }
      }, 4500);
    };
    resetIdleHintTimer();

    const onScroll = () => {
      resetIdleHintTimer();
      if (window.scrollY > 250) {
        hasScrolledDownRef.current = true;
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    // Main Animation Ticker
    const tickerCallback = (_time: number, deltaTime: number) => {
      const dt = Math.min(deltaTime, 64);
      const H = window.innerHeight;
      const W = window.innerWidth;

      // Track scroll delta and smooth scroll
      const currentScrollY = window.scrollY;
      const scrollDelta = currentScrollY - lastScrollY;
      if (Math.abs(scrollDelta) > 0.5) {
        scrollDir = Math.sign(scrollDelta) || 1;
      }
      lastScrollY = currentScrollY;
      smoothedScrollY += (currentScrollY - smoothedScrollY) * (1 - Math.exp(-dt / 50));

      // Calculate smooth continuous placement
      const { place, ring, activeType } = getPlacementAtScroll(smoothedScrollY, scrollDir);

      const posX = place.x + dragOffset.x;
      const posY = place.y + dragOffset.y;

      // Animate breathing, inertia, and place
      mascot.idle(gsap.ticker.time);
      mascot.place(posX, posY, place.radius, place.turn);

      // Update Drag Handle geometry
      handle.style.transform = `translate(${Math.round(posX - place.radius * 1.3)}px, ${Math.round(
        posY - place.radius * 1.2
      )}px)`;
      handle.style.width = `${Math.round(place.radius * 2.6)}px`;
      handle.style.height = `${Math.round(place.radius * 3.5)}px`;

      // Update Badge Medallion (Only visible in All Work)
      if (badgeInner) {
        const badgeOpacity = gsap.utils.clamp(0, 1, (place.badge - 0.6) / 0.4);
        badgeInner.style.opacity = badgeOpacity.toString();
        badgeInner.style.transform = `scale(${0.7 + badgeOpacity * 0.3})`;
        badge.style.opacity = badgeOpacity.toString();
        badge.style.pointerEvents = badgeOpacity > 0.5 ? "auto" : "none";
        if (ring) badge.style.setProperty("--ring", ring);
      }

      // Update Speech Bubble Visibility & Placement
      if (bubble) {
        // Bubble should be visible in hero and outro, or when menu/quip is active
        const shouldShow =
          !isDragging &&
          (activeType === "hero" ||
            activeType === "outro" ||
            !!activeQuipRef.current ||
            menuOpenRef.current);
        bubble.style.opacity = shouldShow ? "1" : "0";
        bubble.style.pointerEvents = shouldShow ? "auto" : "none";

        // Tail and position clamping
        const margin = 20;
        const bubbleW = bubble.offsetWidth || 280;
        const bubbleH = bubble.offsetHeight || 80;
        const minX = margin;
        const maxX = W - margin - bubbleW;
        const bubbleX = Math.round(gsap.utils.clamp(minX, Math.max(minX, maxX), posX - bubbleW / 2));
        const bubbleY = Math.round(posY - place.radius * 1.75 - bubbleH - 16);

        bubble.style.transform = `translate(${bubbleX}px, ${bubbleY}px)`;
        const tailX = Math.round(gsap.utils.clamp(32, bubbleW - 32, posX - bubbleX));
        bubble.style.setProperty("--tail", `${tailX}px`);
      }

      // Update dialogue lines when entering sections
      if (activeType !== lastActiveType) {
        lastActiveType = activeType;
        if (activeType === "hero") {
          if (hasScrolledDownRef.current) {
            setBubbleLine("return");
          } else {
            setBubbleLine("intro");
          }
        } else if (activeType === "outro") {
          setBubbleLine("outro");
        }
      }

      // Update Shader Uniforms
      const an =
        window.innerWidth < 768
          ? Math.round((window.devicePixelRatio * 4) / 3) / window.devicePixelRatio
          : 2;
      shaderMat.uniforms.uClip.value.set(posX / an, (H - posY) / an, place.clip / an);
      shaderMat.uniforms.uTug.value.set(dragOffset.x / an, -dragOffset.y / an);

      // Two-pass render: 3D Scene -> Offscreen Target -> Dither Quad
      renderer?.setRenderTarget(renderTarget);
      renderer?.render(mainScene, orthCamera);
      renderer?.setRenderTarget(null);
      renderer?.render(quadScene, orthCamera);
    };

    gsap.ticker.add(tickerCallback);

    // Initial greeting wave
    const waveTimer = setTimeout(() => {
      mascot.play("wave", 1);
    }, 900);

    // Event Listeners for mascot reactions and gestures
    const onMascotGesture = (e: CustomEvent) => {
      const gesture = e.detail || "wave";
      mascot.play(gesture, 1);
    };

    const onMascotReact = (e: CustomEvent) => {
      const detail = e.detail;
      if (detail === "copied") {
        setBubbleLine("copied");
        triggerQuip("Copied! Talk soon.");
        mascot.play("thumbs", 1);
      } else if (detail) {
        triggerQuip(detail);
      }
    };

    const onMascotTrick = () => {
      const trickKeys = [
        "dance",
        "dizzy",
        "panic",
        "sneeze",
        "selfie",
        "peekaboo",
        "hiccup",
        "fly",
      ];
      const randomTrick = trickKeys[Math.floor(Math.random() * trickKeys.length)];
      triggerTrick(randomTrick);
    };

    window.addEventListener("mascot:gesture" as any, onMascotGesture as any);
    window.addEventListener("mascot:react" as any, onMascotReact as any);
    window.addEventListener("mascot:trick" as any, onMascotTrick as any);

    // Expose developer helpers
    const triggerVanish = () => {
      mascot.talk();
      triggerQuip("Now you see me…");
      gsap
        .timeline()
        .to(shaderMat.uniforms.uPrint.value, { y: 0, duration: 0.4, ease: "power1.in" })
        .to(shaderMat.uniforms.uPrint.value, { x: 0, duration: 0.6, ease: "power1.in" })
        .to(shaderMat.uniforms.uPrint.value, { x: 1, duration: 0.6, ease: "power1.in" }, "+=1")
        .to(shaderMat.uniforms.uPrint.value, { y: 1, duration: 0.7, ease: "power1.out" }, "-=0.25");
    };

    const publicApi = {
      wave: () => mascot.play("wave", 1),
      cheer: () => mascot.play("cheer", 1),
      think: () => mascot.play("think", 1),
      thumbs: () => mascot.play("thumbs", 1),
      dance: mascot.dance,
      sleep: mascot.sleep,
      wake: mascot.wake,
      dizzy: mascot.dizzy,
      panic: mascot.panic,
      sneeze: mascot.sneeze,
      fly: mascot.fly,
      hiccup: mascot.hiccup,
      peekaboo: mascot.peekaboo,
      selfie: mascot.selfie,
      talk: mascot.talk,
      vanish: triggerVanish,
      sulk: mascot.sulk,
      punch: () => mascot.punch(window.innerWidth / 2, window.innerHeight / 2),
    };

    (window as any).seb = publicApi;
    (window as any).mascot = publicApi;

    return () => {
      clearTimeout(waveTimer);
      if (quipTimerRef.current) clearTimeout(quipTimerRef.current);
      if (idleHintTimerRef.current) clearTimeout(idleHintTimerRef.current);
      resizeObserver.disconnect();
      mutationObserver.disconnect();
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("scroll", onScroll);
      handle.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("pointercancel", onPointerUp);
      window.removeEventListener("pointermove", onWindowPointerMove);
      window.removeEventListener("mascot:gesture" as any, onMascotGesture as any);
      window.removeEventListener("mascot:react" as any, onMascotReact as any);
      window.removeEventListener("mascot:trick" as any, onMascotTrick as any);
      gsap.ticker.remove(tickerCallback);

      renderTarget.dispose();
      shaderMat.dispose();
      quadMesh.geometry.dispose();

      mainScene.traverse((obj) => {
        if (obj instanceof THREE.Mesh) {
          if (obj.geometry) obj.geometry.dispose();
          if (obj.material) {
            if (Array.isArray(obj.material)) {
              obj.material.forEach((m) => m.dispose());
            } else {
              obj.material.dispose();
            }
          }
        }
      });

      renderer?.dispose();

      delete (window as any).seb;
      delete (window as any).mascot;
    };
  }, []);

  const triggerQuip = (quip: string) => {
    if (quipTimerRef.current) clearTimeout(quipTimerRef.current);
    setActiveQuip(quip);
    mascotInstanceRef.current?.talk();
    quipTimerRef.current = setTimeout(() => {
      setActiveQuip(null);
    }, 2800);
  };

  const triggerTrick = (trickKey: string) => {
    setMenuOpen(false);
    const mascot = mascotInstanceRef.current;
    if (!mascot) return;

    switch (trickKey) {
      case "dance":
        mascot.dance?.();
        triggerQuip("Nobody's watching, right?");
        break;
      case "punch":
        mascot.punch?.(window.innerWidth / 2, window.innerHeight / 2);
        triggerQuip("Ding! Bring it on.");
        break;
      case "panic":
        mascot.panic?.();
        triggerQuip("Aaah! Who broke prod?");
        break;
      case "fly":
        mascot.fly?.();
        triggerQuip("To infinity…");
        break;
      case "vanish":
        if ((window as any).seb?.vanish) {
          (window as any).seb.vanish();
        } else {
          triggerQuip("Now you see me…");
        }
        break;
      case "hiccup":
        mascot.hiccup?.();
        triggerQuip("Hic! Excuse me.");
        break;
      case "peekaboo":
        mascot.peekaboo?.();
        triggerQuip("Boo!");
        break;
      case "selfie":
        mascot.selfie?.();
        triggerQuip("Say cheese!");
        break;
      case "dizzy":
        mascot.dizzy?.();
        triggerQuip("Whoa, feeling dizzy!");
        break;
      case "sneeze":
        mascot.sneeze?.();
        triggerQuip("Achoo! Sorry.");
        break;
      case "sulk":
        mascot.sulk?.();
        triggerQuip("Hmph. Not talking to you.");
        break;
      default:
        mascot.play?.("wave", 1);
        triggerQuip("Hey there!");
        break;
    }
  };

  return (
    <div
      ref={layerRef}
      className="mascot-layer pointer-events-none fixed inset-x-0 bottom-0 z-40 h-svh w-full overflow-hidden"
    >
      {/* Resting Badge Medallion Anchor (Only visible in All Work) */}
      <div
        ref={badgeRef}
        className="mascot-badge pointer-events-none fixed bottom-4 left-4 z-20 size-28 md:bottom-6 md:left-6 md:size-40 opacity-0"
        style={{ "--paper": "#fbfbf8" } as React.CSSProperties}
        aria-hidden="true"
      >
        <div className="size-full rounded-full opacity-0" />
      </div>

      {/* Main Pixel-Art Dither Canvas */}
      <canvas
        ref={canvasRef}
        className="mascot pointer-events-none absolute bottom-0 left-0 z-30 h-lvh w-full [image-rendering:pixelated]"
      />

      {/* Draggable Handle */}
      <div
        ref={handleRef}
        tabIndex={0}
        role="button"
        aria-label="Interactive Mascot Drag Handle"
        title="Click to see tricks, drag to play!"
        className="mascot-handle pointer-events-auto absolute top-0 left-0 z-30 cursor-grab touch-pan-y rounded-t-full select-none"
        onClick={() => {
          setMenuOpen((prev) => !prev);
        }}
        onContextMenu={(e) => {
          e.preventDefault();
          setMenuOpen(true);
        }}
      />

      {/* Speech Bubble */}
      <div
        ref={bubbleRef}
        className={`mascot-bubble pointer-events-auto absolute top-0 left-0 z-40 select-none cursor-default transition-opacity duration-300 ${
          bubbleVisible ? "opacity-100" : "opacity-0"
        }`}
      >
        <div className="mascot-bubble__body">
          <span className="mascot-bubble__tail mascot-bubble__tail--shadow" />
          <span className="mascot-bubble__tail" />

          {activeQuip ? (
            <p className="font-['Funnel_Display',sans-serif] text-[clamp(1.125rem,1.7vw,1.875rem)] font-semibold leading-[1.12] tracking-[-0.02em] text-[#0b0b0c] animate-fade-in">
              <span className="text-[#2261e9]">{activeQuip}</span>
            </p>
          ) : menuOpen ? (
            <div className="mascot-menu w-[290px]" aria-label="Mascot Tricks Menu">
              <div className="flex items-center justify-between pb-1 border-b border-black/10 mb-2">
                <p className="font-['Funnel_Display',sans-serif] text-[clamp(1.05rem,1.4vw,1.25rem)] font-semibold leading-[1.12] tracking-[-0.02em] text-[#0b0b0c]">
                  What should I <span className="text-[#2261e9]">do</span>?
                </p>
                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  className="text-xs text-gray-500 hover:text-black cursor-pointer px-1.5 py-0.5 rounded-full hover:bg-black/5"
                >
                  ✕
                </button>
              </div>
              <div className="grid grid-cols-2 gap-x-2 gap-y-1 md:grid-cols-3">
                {[
                  { key: "dance", label: "Dance" },
                  { key: "punch", label: "Punching bag" },
                  { key: "panic", label: "Panic" },
                  { key: "fly", label: "Fly" },
                  { key: "vanish", label: "Vanish" },
                  { key: "hiccup", label: "Hiccup" },
                  { key: "peekaboo", label: "Peekaboo" },
                  { key: "selfie", label: "Selfie" },
                  { key: "dizzy", label: "Dizzy" },
                  { key: "sneeze", label: "Sneeze" },
                  { key: "sulk", label: "Sulk" },
                ].map(({ key, label }) => (
                  <button
                    key={key}
                    type="button"
                    className="hover:bg-[#0b0b0c] hover:text-[#fbfbf8] focus-visible:bg-[#0b0b0c] focus-visible:text-[#fbfbf8] -ml-1 cursor-pointer rounded-full px-2 py-0.5 text-left text-[0.875rem] font-medium transition-colors"
                    onClick={() => triggerTrick(key)}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
          ) : bubbleLine === "intro" ? (
            <p className="font-['Funnel_Display',sans-serif] text-[clamp(1.125rem,1.7vw,1.875rem)] font-semibold leading-[1.12] tracking-[-0.02em] text-[#0b0b0c]">
              Hi, I&apos;m <span className="text-[#2261e9]">Ferb</span>. Scroll down and I&apos;ll
              show you around.
            </p>
          ) : bubbleLine === "hint" ? (
            <p className="font-['Funnel_Display',sans-serif] text-[clamp(1.125rem,1.7vw,1.875rem)] font-semibold leading-[1.12] tracking-[-0.02em] text-[#0b0b0c]">
              Psst. You can <span className="text-[#2261e9]">grab</span> me.
            </p>
          ) : bubbleLine === "return" ? (
            <p className="font-['Funnel_Display',sans-serif] text-[clamp(1.125rem,1.7vw,1.875rem)] font-semibold leading-[1.12] tracking-[-0.02em] text-[#0b0b0c]">
              Oh hi, <span className="text-[#2261e9]">you&apos;re back</span>. Want the tour again?
            </p>
          ) : bubbleLine === "copied" ? (
            <p className="font-['Funnel_Display',sans-serif] text-[clamp(1.125rem,1.7vw,1.875rem)] font-semibold leading-[1.12] tracking-[-0.02em] text-[#0b0b0c]">
              <span className="text-[#2261e9]">Copied!</span> Talk soon.
            </p>
          ) : (
            <p className="font-['Funnel_Display',sans-serif] text-[clamp(1.125rem,1.7vw,1.875rem)] font-semibold leading-[1.12] tracking-[-0.02em] text-[#0b0b0c]">
              Write me anytime. <span className="text-[#2261e9]">Click</span> and it&apos;s
              copied.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
