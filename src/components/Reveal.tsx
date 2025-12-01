import { ElementType, ReactNode, useEffect, useMemo, useRef, useState } from "react";
import { cn } from "@/lib/utils";

type Variant = "fade" | "up" | "down" | "left" | "right" | "scale";

interface RevealProps extends React.HTMLAttributes<HTMLElement> {
  as?: ElementType;
  children: ReactNode;
  variant?: Variant;
  delay?: number;
  duration?: number;
  threshold?: number;
  once?: boolean;
  rootMargin?: string;
}

const transforms: Record<Variant, string> = {
  fade: "none",
  up: "translateY(32px)",
  down: "translateY(-32px)",
  left: "translateX(32px)",
  right: "translateX(-32px)",
  scale: "scale(0.94)",
};

const Reveal = ({
  as: Component = "div",
  children,
  className,
  variant = "up",
  delay = 0,
  duration = 0.7,
  threshold = 0.3,
  once = true,
  rootMargin = "0px",
  style,
  ...props
}: RevealProps) => {
  const [isVisible, setIsVisible] = useState(false);
  const nodeRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const node = nodeRef.current;
    if (!node) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            if (once) {
              observer.unobserve(entry.target);
            }
          } else if (!once) {
            setIsVisible(false);
          }
        });
      },
      { threshold, rootMargin },
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
    };
  }, [threshold, rootMargin, once]);

  const transition = useMemo(
    () =>
      `opacity ${duration}s cubic-bezier(0.22, 1, 0.36, 1) ${delay}s, transform ${duration}s cubic-bezier(0.22, 1, 0.36, 1) ${delay}s`,
    [delay, duration],
  );

  const computedStyle: React.CSSProperties = {
    opacity: isVisible ? 1 : 0,
    transform: isVisible ? "none" : transforms[variant],
    transition,
    willChange: "opacity, transform",
    ...style,
  };

  return (
    <Component
      ref={(node: HTMLElement | null) => {
        nodeRef.current = node;
      }}
      className={cn(className)}
      style={computedStyle}
      {...props}
    >
      {children}
    </Component>
  );
};

export default Reveal;

