"use client";

import { useRef, type AnchorHTMLAttributes, type ButtonHTMLAttributes, type ReactNode } from "react";

interface BaseProps {
  children: ReactNode;
  className?: string;
  strength?: number;
  cursorLabel?: string;
}

type MagneticLinkProps = BaseProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  };

type MagneticBtnProps = BaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

export type MagneticButtonProps = MagneticLinkProps | MagneticBtnProps;

export default function MagneticButton(props: MagneticButtonProps) {
  const { children, className = "", strength = 0.28, cursorLabel, ...rest } = props;
  const elRef = useRef<HTMLElement | null>(null);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const node = elRef.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * strength;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * strength;
    node.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
  };

  const handlePointerLeave = () => {
    const node = elRef.current;
    if (!node) return;
    node.style.transform = "translate3d(0px, 0px, 0)";
  };

  if ("href" in props && props.href !== undefined) {
    const { href, onPointerMove, onPointerLeave, ...anchorRest } = rest as AnchorHTMLAttributes<HTMLAnchorElement>;
    return (
      <a
        ref={(node) => {
          elRef.current = node;
        }}
        href={href}
        className={`btn ${className}`}
        data-cursor={cursorLabel}
        onPointerMove={(e) => {
          handlePointerMove(e);
          onPointerMove?.(e);
        }}
        onPointerLeave={(e) => {
          handlePointerLeave();
          onPointerLeave?.(e);
        }}
        {...anchorRest}
      >
        <span className="btn-content">{children}</span>
      </a>
    );
  }

  const { onPointerMove, onPointerLeave, type = "button", ...buttonRest } =
    rest as ButtonHTMLAttributes<HTMLButtonElement>;

  return (
    <button
      ref={(node) => {
        elRef.current = node;
      }}
      type={type}
      className={`btn ${className}`}
      data-cursor={cursorLabel}
      onPointerMove={(e) => {
        handlePointerMove(e);
        onPointerMove?.(e);
      }}
      onPointerLeave={(e) => {
        handlePointerLeave();
        onPointerLeave?.(e);
      }}
      {...buttonRest}
    >
      <span className="btn-content">{children}</span>
    </button>
  );
}
