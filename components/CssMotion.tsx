"use client";

import React from "react";

type MotionTransition = {
  duration?: number;
  delay?: number;
};

type MotionValues = Record<string, number | string | undefined>;
type MotionVariants = Record<string, MotionValues>;

type MotionProps = {
  initial?: MotionValues | string;
  animate?: MotionValues | string;
  exit?: MotionValues;
  transition?: MotionTransition;
  whileHover?: MotionValues;
  whileTap?: MotionValues;
  whileInView?: MotionValues;
  variants?: MotionVariants;
  viewport?: unknown;
  layoutId?: string;
  layout?: boolean | string;
};

const resolveVariant = (
  value: MotionValues | string | undefined,
  variants?: MotionVariants
): MotionValues | undefined => {
  if (!value) return undefined;
  if (typeof value === "string") {
    return variants?.[value];
  }
  return value;
};

const getAnimationClass = (
  initial?: MotionValues | string,
  animate?: MotionValues | string,
  inView?: MotionValues,
  variants?: MotionVariants
) => {
  const start =
    resolveVariant(initial, variants) ??
    variants?.closed ??
    variants?.hidden ??
    {};
  const end =
    resolveVariant(animate, variants) ??
    variants?.open ??
    variants?.visible ??
    inView ??
    {};
  const startOpacity = typeof start.opacity === "number" ? start.opacity : undefined;
  const endOpacity = typeof end.opacity === "number" ? end.opacity : undefined;
  const startScale = typeof start.scale === "number" ? start.scale : undefined;
  const endScale = typeof end.scale === "number" ? end.scale : undefined;
  const startY = typeof start.y === "number" ? start.y : undefined;
  const endY = typeof end.y === "number" ? end.y : undefined;
  const startX = typeof start.x === "number" ? start.x : undefined;
  const endX = typeof end.x === "number" ? end.x : undefined;

  const hasOpacity = startOpacity !== undefined && endOpacity !== undefined && startOpacity !== endOpacity;
  const hasScale = startScale !== undefined && endScale !== undefined && startScale !== endScale;
  const hasY = startY !== undefined && endY !== undefined && startY !== endY;
  const hasX = startX !== undefined && endX !== undefined && startX !== endX;

  if (hasScale && hasOpacity) return "animate-pop-in";
  if (hasScale) return "animate-scale-in";
  if (hasY) return startY && startY > 0 ? "animate-fade-up" : "animate-fade-down";
  if (hasX) return startX && startX > 0 ? "animate-slide-left" : "animate-slide-right";
  if (hasOpacity) return "animate-fade-in";
  return "";
};

const getHoverClass = (hover?: MotionValues, tap?: MotionValues) => {
  const hoverScale = typeof hover?.scale === "number";
  const tapScale = typeof tap?.scale === "number";

  if (!hoverScale && !tapScale) return "";
  return "css-scale-hover";
};

const motionCache = new Map<string, React.ElementType>();

const createMotionComponent = (tag: keyof React.JSX.IntrinsicElements) => {
  const Component = React.forwardRef<any, MotionProps & React.ComponentPropsWithoutRef<any>>(
    (props, ref) => {
      const {
        initial,
        animate,
        exit,
        transition,
        whileHover,
        whileTap,
        whileInView,
        viewport,
        variants,
        layoutId,
        layout,
        className,
        style,
        ...rest
      } = props;

      const animationClass = getAnimationClass(initial, animate, whileInView, variants);
      const hoverClass = getHoverClass(whileHover, whileTap);
      const mergedClassName = [className, animationClass, hoverClass].filter(Boolean).join(" ");

      const mergedStyle: React.CSSProperties = { ...style };
      if (transition?.delay !== undefined && mergedStyle.animationDelay === undefined) {
        mergedStyle.animationDelay = `${transition.delay}s`;
      }
      if (transition?.duration !== undefined && mergedStyle.animationDuration === undefined) {
        mergedStyle.animationDuration = `${transition.duration}s`;
      }

      return React.createElement(tag, { ...rest, ref, className: mergedClassName, style: mergedStyle });
    }
  );

  Component.displayName = `CssMotion(${tag})`;
  return Component;
};

export const motion = new Proxy(
  {},
  {
    get: (_, tag: string) => {
      if (!motionCache.has(tag)) {
        motionCache.set(tag, createMotionComponent(tag as keyof React.JSX.IntrinsicElements));
      }
      return motionCache.get(tag);
    },
  }
) as Record<string, React.ElementType>;

export const AnimatePresence = ({ children }: { children: React.ReactNode }) => <>{children}</>;
