import React, { useEffect, useRef, useCallback, useMemo } from "react";
import { config } from "../constants/config";
import { useIntersectionObserver } from "../hooks/useIntersectionObserver";
import { usePageVisibility } from "../hooks/usePageVisibility";
import "./ProfileCard.css";

interface UserProfileCardProps {
  avatarUrl?: string;
  iconUrl?: string;
  grainUrl?: string;
  behindGradient?: string;
  innerGradient?: string;
  showBehindGradient?: boolean;
  className?: string;
  enableTilt?: boolean;
  miniAvatarUrl?: string;
  name?: string;
  title?: string;
  handle?: string;
  status?: string;
  contactText?: string;
  showUserInfo?: boolean;
}

interface CustomCSSProperties extends React.CSSProperties {
  "--pointer-x"?: string;
  "--pointer-y"?: string;
  "--background-x"?: string;
  "--background-y"?: string;
  "--pointer-from-center"?: string;
  "--pointer-from-top"?: string;
  "--pointer-from-left"?: string;
  "--rotate-x"?: string;
  "--rotate-y"?: string;
  "--icon"?: string;
  "--grain"?: string;
  "--behind-gradient"?: string;
  "--inner-gradient"?: string;
}

const DEFAULT_BEHIND_GRADIENT =
  "radial-gradient(farthest-side circle at var(--pointer-x) var(--pointer-y),hsla(266,100%,90%,var(--card-opacity)) 4%,hsla(266,50%,80%,calc(var(--card-opacity)*0.75)) 10%,hsla(266,25%,70%,calc(var(--card-opacity)*0.5)) 50%,hsla(266,0%,60%,0) 100%),radial-gradient(35% 52% at 55% 20%,#00ffaac4 0%,#073aff00 100%),radial-gradient(100% 100% at 50% 50%,#00c1ffff 1%,#073aff00 76%),conic-gradient(from 124deg at 50% 50%,#c137ffff 0%,#07c6ffff 40%,#07c6ffff 60%,#c137ffff 100%)";

const DEFAULT_INNER_GRADIENT = "linear-gradient(145deg,#60496e8c 0%,#71C4FF44 100%)";

const ANIMATION_CONFIG = {
  SMOOTH_DURATION: 600,
  INITIAL_DURATION: 1500,
  INITIAL_X_OFFSET: 70,
  INITIAL_Y_OFFSET: 60,
};

const clamp = (value: number, min = 0, max = 100): number =>
  Math.min(Math.max(value, min), max);

const round = (value: number, precision = 3): number => parseFloat(value.toFixed(precision));

const adjust = (
  value: number,
  fromMin: number,
  fromMax: number,
  toMin: number,
  toMax: number
): number => round(toMin + ((toMax - toMin) * (value - fromMin)) / (fromMax - fromMin));

const easeInOutCubic = (x: number): number =>
  x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;

const UserProfileCardComponent: React.FC<UserProfileCardProps> = ({
  avatarUrl,
  iconUrl,
  grainUrl,
  behindGradient,
  innerGradient,
  showBehindGradient = true,
  className = "",
  enableTilt = true,
  miniAvatarUrl,
  name,
  title,
  handle,
  status = "Online",
  contactText,
  showUserInfo = true,
}) => {
  const wrapRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLElement>(null);
  const metricsRef = useRef({ width: 1, height: 1 });
  const hasPlayedIntroRef = useRef(false);
  const pointerRafRef = useRef<number | null>(null);
  const pendingPointerRef = useRef<{ x: number; y: number } | null>(null);
  const isInView = useIntersectionObserver(wrapRef, false);
  const isVisible = usePageVisibility();
  const isActiveInView = isInView && isVisible;

  const cancelPointerUpdate = useCallback(() => {
    if (pointerRafRef.current !== null) {
      cancelAnimationFrame(pointerRafRef.current);
    }
    pointerRafRef.current = null;
    pendingPointerRef.current = null;
  }, []);

  const handleContactClick = useCallback(() => {
    window.open(config.html.instagram, "_blank", "noopener,noreferrer");
  }, []);

  const animationHandlers = useMemo(() => {
    if (!enableTilt) return null;

    let rafId: number | null = null;

    const measureCard = (card: HTMLElement) => {
      metricsRef.current = {
        width: card.clientWidth || 1,
        height: card.clientHeight || 1,
      };
    };

    const updateCardTransform = (
      offsetX: number,
      offsetY: number,
      _card: HTMLElement,
      wrap: HTMLElement
    ) => {
      const { width, height } = metricsRef.current;

      const percentX = clamp((100 / width) * offsetX);
      const percentY = clamp((100 / height) * offsetY);

      const centerX = percentX - 50;
      const centerY = percentY - 50;

      wrap.style.setProperty("--pointer-x", `${percentX}%`);
      wrap.style.setProperty("--pointer-y", `${percentY}%`);
      wrap.style.setProperty("--background-x", `${adjust(percentX, 0, 100, 35, 65)}%`);
      wrap.style.setProperty("--background-y", `${adjust(percentY, 0, 100, 35, 65)}%`);
      wrap.style.setProperty(
        "--pointer-from-center",
        `${clamp(Math.hypot(percentY - 50, percentX - 50) / 50, 0, 1)}`
      );
      wrap.style.setProperty("--pointer-from-top", `${percentY / 100}`);
      wrap.style.setProperty("--pointer-from-left", `${percentX / 100}`);
      wrap.style.setProperty("--rotate-x", `${round(-(centerX / 5))}deg`);
      wrap.style.setProperty("--rotate-y", `${round(centerY / 4)}deg`);
    };

    const createSmoothAnimation = (
      duration: number,
      startX: number,
      startY: number,
      card: HTMLElement,
      wrap: HTMLElement
    ) => {
      const startTime = performance.now();
      const targetX = wrap.clientWidth / 2;
      const targetY = wrap.clientHeight / 2;

      const animationLoop = (currentTime: number) => {
        const elapsed = currentTime - startTime;
        const progress = clamp(elapsed / duration);
        const easedProgress = easeInOutCubic(progress);

        const currentX = adjust(easedProgress, 0, 1, startX, targetX);
        const currentY = adjust(easedProgress, 0, 1, startY, targetY);

        updateCardTransform(currentX, currentY, card, wrap);

        if (progress < 1) {
          rafId = requestAnimationFrame(animationLoop);
        }
      };

      rafId = requestAnimationFrame(animationLoop);
    };

    return {
      measureCard,
      updateCardTransform,
      createSmoothAnimation,
      cancelAnimation: () => {
        if (rafId) {
          cancelAnimationFrame(rafId);
          rafId = null;
        }
      },
    };
  }, [enableTilt]);

  const handlePointerMove = useCallback(
    (event: PointerEvent) => {
      const card = cardRef.current;
      const wrap = wrapRef.current;

      if (!card || !wrap || !animationHandlers) return;

      const target = event.target as HTMLElement | null;
      if (target && target.closest(".pc-user-info")) {
        return;
      }

      pendingPointerRef.current = { x: event.offsetX, y: event.offsetY };
      if (pointerRafRef.current !== null) return;

      pointerRafRef.current = requestAnimationFrame(() => {
        pointerRafRef.current = null;
        const currentCard = cardRef.current;
        const currentWrap = wrapRef.current;
        const point = pendingPointerRef.current;
        pendingPointerRef.current = null;

        if (!currentCard || !currentWrap || !point || !animationHandlers) return;
        animationHandlers.updateCardTransform(point.x, point.y, currentCard, currentWrap);
      });
    },
    [animationHandlers]
  );

  const handlePointerEnter = useCallback(() => {
    const card = cardRef.current;
    const wrap = wrapRef.current;

    if (!card || !wrap || !animationHandlers) return;

    cancelPointerUpdate();
    animationHandlers.cancelAnimation();
    animationHandlers.measureCard(card);
    wrap.classList.add("active");
    card.classList.add("active");
  }, [animationHandlers, cancelPointerUpdate]);

  const handlePointerLeave = useCallback(
    (event: PointerEvent) => {
      const card = cardRef.current;
      const wrap = wrapRef.current;

      if (!card || !wrap || !animationHandlers) return;

      cancelPointerUpdate();
      animationHandlers.measureCard(card);
      animationHandlers.createSmoothAnimation(
        ANIMATION_CONFIG.SMOOTH_DURATION,
        event.offsetX,
        event.offsetY,
        card,
        wrap
      );
      wrap.classList.remove("active");
      card.classList.remove("active");
    },
    [animationHandlers, cancelPointerUpdate]
  );

  useEffect(() => {
    if (!enableTilt || !animationHandlers) return;

    const card = cardRef.current;
    const wrap = wrapRef.current;

    if (!card || !wrap || !isActiveInView) return;

    animationHandlers.measureCard(card);
    card.addEventListener("pointerenter", handlePointerEnter);
    card.addEventListener("pointermove", handlePointerMove);
    card.addEventListener("pointerleave", handlePointerLeave);

    const resizeObserver =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(() => animationHandlers.measureCard(card))
        : null;
    resizeObserver?.observe(card);

    if (!hasPlayedIntroRef.current) {
      hasPlayedIntroRef.current = true;
      const initialX = wrap.clientWidth - ANIMATION_CONFIG.INITIAL_X_OFFSET;
      const initialY = ANIMATION_CONFIG.INITIAL_Y_OFFSET;

      animationHandlers.updateCardTransform(initialX, initialY, card, wrap);
      animationHandlers.createSmoothAnimation(
        ANIMATION_CONFIG.INITIAL_DURATION,
        initialX,
        initialY,
        card,
        wrap
      );
    }

    return () => {
      card.removeEventListener("pointerenter", handlePointerEnter);
      card.removeEventListener("pointermove", handlePointerMove);
      card.removeEventListener("pointerleave", handlePointerLeave);
      resizeObserver?.disconnect();
      animationHandlers.cancelAnimation();
      cancelPointerUpdate();
      wrap.classList.remove("active");
      card.classList.remove("active");
    };
  }, [
    enableTilt,
    animationHandlers,
    isActiveInView,
    handlePointerMove,
    handlePointerEnter,
    handlePointerLeave,
    cancelPointerUpdate,
  ]);

  const cardStyle: CustomCSSProperties = useMemo(
    () => ({
      "--icon": iconUrl ? `url(${iconUrl})` : "none",
      "--grain": grainUrl ? `url(${grainUrl})` : "none",
      "--behind-gradient": showBehindGradient
        ? (behindGradient ?? DEFAULT_BEHIND_GRADIENT)
        : "none",
      "--inner-gradient": innerGradient ?? DEFAULT_INNER_GRADIENT,
    }),
    [iconUrl, grainUrl, showBehindGradient, behindGradient, innerGradient]
  );

  return (
    <div
      ref={wrapRef}
      className={`pc-card-wrapper ${isActiveInView ? "" : "pc-paused"} ${className}`.trim()}
      style={cardStyle}
    >
      <section ref={cardRef} className="pc-card">
        <div className="pc-inside">
          <div className="pc-shine" />
          <div className="pc-glare" />
          <div className="pc-content pc-avatar-content">
            <img
              className="avatar"
              src={avatarUrl || ""}
              alt={`${name || "User"} avatar`}
              loading="lazy"
              decoding="async"
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                target.style.display = "none";
              }}
            />
            {showUserInfo && (
              <div className="pc-user-info">
                <div className="pc-user-details">
                  <div className="pc-mini-avatar">
                    <img
                      src={miniAvatarUrl || avatarUrl || ""}
                      alt={`${name || "User"} mini avatar`}
                      loading="lazy"
                      decoding="async"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.style.opacity = "0.5";
                        target.src = avatarUrl || "";
                      }}
                    />
                  </div>
                  <div className="pc-user-text">
                    <div className="pc-handle">@{handle}</div>
                    <div className="pc-status">{status}</div>
                  </div>
                </div>
                <button
                  className="pc-contact-btn"
                  onClick={handleContactClick}
                  style={{ pointerEvents: "auto" }}
                  type="button"
                  aria-label={`Contact ${name || "user"}`}
                >
                  {contactText}
                </button>
              </div>
            )}
          </div>
          <div className="pc-content">
            <div className="pc-details">
              <h3 className="font-pirata">{name}</h3>
              <p>{title}</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

const UserProfileCard = React.memo(UserProfileCardComponent);

export default UserProfileCard;
