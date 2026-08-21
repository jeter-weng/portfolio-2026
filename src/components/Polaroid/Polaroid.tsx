import type { CSSProperties } from "react";
import Image from "next/image";
import styles from "./Polaroid.module.css";

export default function Polaroid({
  src,
  alt,
  caption,
  size = "md",
  rotate = 0,
  className,
  style,
}: {
  src: string;
  alt: string;
  caption: string;
  size?: "lg" | "md";
  rotate?: number;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <div
      className={[styles.frame, styles[size], className].filter(Boolean).join(" ")}
      style={{ ...style, "--rotate": `${rotate}deg` } as CSSProperties}
    >
      <div className={styles.photo}>
        <Image src={src} alt={alt} fill sizes={size === "lg" ? "282px" : "211px"} className={styles.image} />
      </div>
      <p className={styles.caption}>{caption}</p>
    </div>
  );
}
