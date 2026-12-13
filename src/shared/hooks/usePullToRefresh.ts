import { useQueryClient } from "@tanstack/react-query";
import { type RefObject, useEffect, useRef, useState } from "react";

import { useIsMobile } from "@/shared/hooks/useMobile";
import {
  calculatePullDistance,
  isHorizontalMove,
  isPullThresholdMet,
  PULL_AXIS_SLOP_PX,
  PULL_MAX_DISTANCE_PX,
  PULL_THRESHOLD_PX,
  PULL_TO_REFRESH_STATUS,
  type PullToRefreshStatus,
} from "@/shared/lib/pullToRefresh";

type UsePullToRefreshResult = {
  progress: number;
  status: PullToRefreshStatus;
};

function isScrollableAncestorBlocking(
  target: EventTarget | null,
  container: HTMLElement,
): boolean {
  let node = target instanceof Element ? target : null;
  while (node && node !== container) {
    const isScrollable =
      node.scrollHeight > node.clientHeight &&
      getComputedStyle(node).overflowY !== "visible";
    if (isScrollable && node.scrollTop > 0) return true;
    node = node.parentElement;
  }
  return false;
}

export const usePullToRefresh = (
  containerRef: RefObject<HTMLElement | null>,
): UsePullToRefreshResult => {
  const isMobile = useIsMobile();
  const queryClient = useQueryClient();
  const [pullDistance, setPullDistance] = useState(0);
  const [status, setStatus] = useState<PullToRefreshStatus>(
    PULL_TO_REFRESH_STATUS.IDLE,
  );
  const startRef = useRef<{ x: number; y: number } | null>(null);
  const isPullingRef = useRef(false);
  const eligibleRef = useRef(false);
  const pullDistanceRef = useRef(0);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || !isMobile) return;

    const onTouchStart = (e: TouchEvent) => {
      const isAtTop = container.scrollTop === 0;
      const isLocked = getComputedStyle(container).overflowY === "hidden";
      const isBlocked = isScrollableAncestorBlocking(e.target, container);
      eligibleRef.current = isAtTop && !isLocked && !isBlocked;
      isPullingRef.current = false;
      const { clientX, clientY } = e.touches[0];
      startRef.current = eligibleRef.current
        ? { x: clientX, y: clientY }
        : null;
    };

    const onTouchMove = (e: TouchEvent) => {
      if (!eligibleRef.current || startRef.current === null) return;
      const deltaX = e.touches[0].clientX - startRef.current.x;
      const deltaY = e.touches[0].clientY - startRef.current.y;

      // preventDefault would also cancel native horizontal scrolling (tables,
      // filter bars), so a sideways swipe must never be treated as a pull.
      if (!isPullingRef.current && isHorizontalMove(deltaX, deltaY)) {
        if (Math.abs(deltaX) >= PULL_AXIS_SLOP_PX) {
          eligibleRef.current = false;
          startRef.current = null;
        }
        return;
      }

      const distance = calculatePullDistance(deltaY, PULL_MAX_DISTANCE_PX);
      pullDistanceRef.current = distance;

      if (distance <= 0) {
        setPullDistance(0);
        setStatus(PULL_TO_REFRESH_STATUS.IDLE);
        return;
      }

      isPullingRef.current = true;
      e.preventDefault();
      setPullDistance(distance);
      setStatus(
        isPullThresholdMet(distance, PULL_THRESHOLD_PX)
          ? PULL_TO_REFRESH_STATUS.READY
          : PULL_TO_REFRESH_STATUS.PULLING,
      );
    };

    const resetPull = () => {
      pullDistanceRef.current = 0;
      setStatus(PULL_TO_REFRESH_STATUS.IDLE);
      setPullDistance(0);
    };

    const onTouchEnd = () => {
      if (!eligibleRef.current) return;
      eligibleRef.current = false;
      startRef.current = null;

      if (isPullThresholdMet(pullDistanceRef.current, PULL_THRESHOLD_PX)) {
        setStatus(PULL_TO_REFRESH_STATUS.REFRESHING);
        void queryClient.invalidateQueries().finally(resetPull);
      } else {
        resetPull();
      }
    };

    container.addEventListener("touchstart", onTouchStart, { passive: true });
    container.addEventListener("touchmove", onTouchMove, { passive: false });
    container.addEventListener("touchend", onTouchEnd);

    return () => {
      container.removeEventListener("touchstart", onTouchStart);
      container.removeEventListener("touchmove", onTouchMove);
      container.removeEventListener("touchend", onTouchEnd);
    };
  }, [containerRef, isMobile, queryClient]);

  useEffect(() => {
    containerRef.current?.style.setProperty(
      "--pull-distance",
      `${pullDistance}px`,
    );
  }, [containerRef, pullDistance]);

  return { progress: pullDistance / PULL_THRESHOLD_PX, status };
};
