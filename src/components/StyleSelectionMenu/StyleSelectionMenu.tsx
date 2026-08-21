"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import styles from "./StyleSelectionMenu.module.css";

export type StyleOption = {
  id: string;
  label: string;
  image: string;
};

const DEFAULT_OPTIONS: StyleOption[] = [
  { id: "doodle", label: "Doodle", image: "/style-menu/doodle.png" },
  { id: "bold-outline", label: "Bold Outline", image: "/style-menu/bold-outline.png" },
  { id: "sketch", label: "Sketch", image: "/style-menu/sketch.png" },
  { id: "pattern-red", label: "Pattern", image: "/style-menu/pattern-red.png" },
  { id: "pattern-purple", label: "Pattern Purple", image: "/style-menu/pattern-purple.png" },
  { id: "photo-real-1", label: "Photorealistic", image: "/style-menu/photo-real-1.png" },
  { id: "photo-real-2", label: "Photorealistic 2", image: "/style-menu/photo-real-2.png" },
];

const SCROLL_THRESHOLD = 8;

export default function StyleSelectionMenu({
  options = DEFAULT_OPTIONS,
  defaultSelectedId = options[0]?.id,
  onSelect,
}: {
  options?: StyleOption[];
  defaultSelectedId?: string;
  onSelect?: (option: StyleOption) => void;
}) {
  const rowRef = useRef<HTMLDivElement>(null);
  const [selectedId, setSelectedId] = useState(defaultSelectedId);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const updateScrollState = () => {
    const el = rowRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > SCROLL_THRESHOLD);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - SCROLL_THRESHOLD);
  };

  useEffect(() => {
    updateScrollState();
    const el = rowRef.current;
    if (!el) return;

    const resizeObserver = new ResizeObserver(updateScrollState);
    resizeObserver.observe(el);
    return () => resizeObserver.disconnect();
  }, []);

  const handleSelect = (option: StyleOption) => {
    setSelectedId(option.id);
    onSelect?.(option);
  };

  const scrollBack = () => {
    rowRef.current?.scrollBy({ left: -184, behavior: "smooth" });
  };

  return (
    <div className={styles.menu}>
      <div className={styles.popoverBody}>
        <div className={styles.scrollWrap}>
          <div className={styles.row} ref={rowRef} onScroll={updateScrollState}>
            {options.map((option) => {
              const isSelected = option.id === selectedId;
              return (
                <button
                  key={option.id}
                  type="button"
                  className={`${styles.thumbnail} ${isSelected ? styles.thumbnailSelected : ""}`}
                  aria-pressed={isSelected}
                  onClick={() => handleSelect(option)}
                >
                  <span className={styles.imageBox}>
                    <Image src={option.image} alt={option.label} fill sizes="60px" className={styles.thumbnailImage} />
                  </span>
                </button>
              );
            })}
          </div>

          <div className={`${styles.edgeFade} ${styles.edgeFadeLeft} ${canScrollLeft ? styles.edgeFadeVisible : ""}`}>
            <button
              type="button"
              className={styles.chevronButton}
              aria-label="Scroll back"
              tabIndex={canScrollLeft ? 0 : -1}
              onClick={scrollBack}
            >
              <svg width="6" height="10" viewBox="0 0 5.5 9.5" fill="none" xmlns="http://www.w3.org/2000/svg" className={styles.chevronIconLeft}>
                <path d="M0.75 8.75L4.75 4.75L0.75 0.75" stroke="#3B3D40" strokeOpacity="0.6" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>

          <div className={`${styles.edgeFade} ${styles.edgeFadeRight} ${canScrollRight ? styles.edgeFadeVisible : ""}`} />
        </div>
      </div>
      <div className={styles.tailWrap}>
        <svg width="47" height="13" viewBox="0 0 47 12.9987" fill="none" xmlns="http://www.w3.org/2000/svg" className={styles.tail}>
          <path fillRule="evenodd" clipRule="evenodd" d="M47 0.00194926C45.2875 0.00194926 43.5755 -0.00655092 41.863 0.0119495C40.224 0.0299499 38.3896 0.0554504 36.7945 0.656963C35.0716 1.30698 33.9309 2.4435 32.7832 3.78103C31.957 4.74305 30.334 6.79559 29.5437 7.78661C28.8969 8.59913 27.6308 10.2052 26.9395 10.9822C26.0692 11.9597 24.9936 12.9987 23.4995 12.9987C22.0054 12.9987 20.9303 11.9597 20.0605 10.9832C19.3692 10.2067 18.1031 8.59963 17.4558 7.78761C16.6665 6.79659 15.0435 4.74405 14.2168 3.78203C13.0671 2.4445 11.9284 1.30798 10.206 0.657963C8.61043 0.0579504 6.77548 0.0309499 5.13747 0.0129495C3.42448 -0.0055509 1.71249 0.00294928 0 0.00294928" fill="#F5F5F5" />
        </svg>
      </div>
    </div>
  );
}
