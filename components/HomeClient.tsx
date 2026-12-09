"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { SectionThemeId } from "@/lib/constants";
import About from "./About";
import Contact from "./Contact";
import Cursor from "./Cursor";
import Footer from "./Footer";
import Header from "./Header";
import Hero from "./Hero";
import HeroSceneLoader from "./HeroSceneLoader";
import Loader from "./Loader";
import Marquee from "./Marquee";
import OverdriveHud from "./OverdriveHud";
import Process from "./Process";
import ScrollProgress from "./ScrollProgress";
import Services from "./Services";
import Tech from "./Tech";
import Toast from "./Toast";
import Work from "./Work";

export default function HomeClient() {
  const [heroEntered, setHeroEntered] = useState(false);
  const [activeTheme, setActiveTheme] = useState<SectionThemeId>("hero");
  const [overdrive, setOverdrive] = useState(false);
  const [overdriveCombo, setOverdriveCombo] = useState(0);
  const [toastMessage, setToastMessage] = useState("");
  const [toastVisible, setToastVisible] = useState(false);

  const toastTimerRef = useRef<number | null>(null);
  const logoClicksRef = useRef<number>(0);
  const logoTimerRef = useRef<number | null>(null);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    setToastVisible(true);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => {
      setToastVisible(false);
    }, 3200);
  }, []);

  const handleRevealStart = useCallback(() => {
    setHeroEntered(true);
  }, []);

  const handleLogoClick = useCallback(() => {
    logoClicksRef.current += 1;
    if (logoTimerRef.current) window.clearTimeout(logoTimerRef.current);
    logoTimerRef.current = window.setTimeout(() => {
      logoClicksRef.current = 0;
    }, 2400);

    if (logoClicksRef.current >= 5) {
      logoClicksRef.current = 0;
      setOverdrive((prev) => {
        const next = !prev;
        if (next) {
          setOverdriveCombo(0);
          showToast("OVERDRIVE MODE 활성화! 배경을 클릭해 파티클 콤보를 올려보세요.");
        } else {
          showToast("일반 비주얼 모드로 복귀했습니다.");
        }
        return next;
      });
    }
  }, [showToast]);

  const handleExitOverdrive = useCallback(() => {
    setOverdrive(false);
    showToast("일반 비주얼 모드로 복귀했습니다.");
  }, [showToast]);

  const handleSceneBurst = useCallback(() => {
    setOverdriveCombo((prev) => prev + 1);
  }, []);

  // Sync body theme & overdrive classes
  useEffect(() => {
    document.body.dataset.theme = activeTheme;
  }, [activeTheme]);

  useEffect(() => {
    document.body.classList.toggle("is-overdrive", overdrive);
    return () => {
      document.body.classList.remove("is-overdrive");
    };
  }, [overdrive]);

  // Cleanup timers on unmount
  useEffect(() => {
    return () => {
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
      if (logoTimerRef.current) window.clearTimeout(logoTimerRef.current);
    };
  }, []);

  // Observe sections for active theme / nav highlight + reveal animations
  useEffect(() => {
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>("[data-theme-section]")
    );
    const reveals = Array.from(
      document.querySelectorAll<HTMLElement>("[data-reveal], [data-stagger]")
    );

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      reveals.forEach((el) => el.classList.add("is-inview"));
    }

    const themeObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const themeId = (entry.target as HTMLElement).dataset
              .themeSection as SectionThemeId | undefined;
            if (themeId) {
              setActiveTheme(themeId);
            }
          }
        });
      },
      {
        rootMargin: "-38% 0px -45% 0px",
        threshold: 0.01,
      }
    );

    sections.forEach((sec) => themeObserver.observe(sec));

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-inview");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      {
        rootMargin: "0px 0px -10% 0px",
        threshold: 0.12,
      }
    );

    if (!prefersReduced) {
      reveals.forEach((el) => revealObserver.observe(el));
    }

    return () => {
      themeObserver.disconnect();
      revealObserver.disconnect();
    };
  }, []);

  return (
    <>
      <a className="skip-link" href="#main-content">
        본문으로 바로가기
      </a>

      <Loader onRevealStart={handleRevealStart} />
      <HeroSceneLoader
        activeTheme={activeTheme}
        overdrive={overdrive}
        onBurst={overdrive ? handleSceneBurst : undefined}
      />
      <Cursor />
      <ScrollProgress />
      <Header activeSection={activeTheme} onLogoClick={handleLogoClick} />
      <OverdriveHud
        active={overdrive}
        combo={overdriveCombo}
        onExit={handleExitOverdrive}
      />

      <main id="main-content" className="site-main">
        <Hero entered={heroEntered} />
        <Marquee />
        <About />
        <Services />
        <Work />
        <Process />
        <Tech />
        <Contact onNotify={showToast} />
      </main>

      <Footer />
      <Toast message={toastMessage} visible={toastVisible} />
    </>
  );
}
