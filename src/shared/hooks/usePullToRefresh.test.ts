import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { act, renderHook } from "@testing-library/react";
import { createElement, type ReactNode } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { usePullToRefresh } from "./usePullToRefresh";

vi.mock("@/shared/hooks/useMobile", () => ({ useIsMobile: () => true }));

const START = { clientX: 200, clientY: 400 };

describe("usePullToRefresh", () => {
  let container: HTMLDivElement;
  let queryClient: QueryClient;

  const touch = (type: string, deltaX = 0, deltaY = 0): Event => {
    const event = new Event(type, { bubbles: true, cancelable: true });
    Object.defineProperty(event, "touches", {
      value: [
        { clientX: START.clientX + deltaX, clientY: START.clientY + deltaY },
      ],
    });
    act(() => {
      container.dispatchEvent(event);
    });
    return event;
  };

  const renderPull = () =>
    renderHook(() => usePullToRefresh({ current: container }), {
      wrapper: ({ children }: { children: ReactNode }) =>
        createElement(QueryClientProvider, { client: queryClient }, children),
    });

  beforeEach(() => {
    container = document.createElement("div");
    document.body.appendChild(container);
    queryClient = new QueryClient();
    vi.spyOn(queryClient, "invalidateQueries").mockResolvedValue();
  });

  afterEach(() => {
    container.remove();
  });

  it("leaves a sideways swipe to the browser, even if it drifts down", () => {
    renderPull();

    touch("touchstart");
    const first = touch("touchmove", -30, 3);
    const later = touch("touchmove", -60, 90);

    expect(first.defaultPrevented).toBe(false);
    expect(later.defaultPrevented).toBe(false);
  });

  it("refreshes after a long enough pull down", () => {
    renderPull();

    touch("touchstart");
    const move = touch("touchmove", 4, 200);
    touch("touchend");

    expect(move.defaultPrevented).toBe(true);
    expect(queryClient.invalidateQueries).toHaveBeenCalledOnce();
  });

  it("keeps pulling when the finger drifts sideways mid-gesture", () => {
    renderPull();

    touch("touchstart");
    touch("touchmove", 0, 40);
    const move = touch("touchmove", 210, 200);
    touch("touchend");

    expect(move.defaultPrevented).toBe(true);
    expect(queryClient.invalidateQueries).toHaveBeenCalledOnce();
  });

  it("still pulls after a tiny sideways jitter at the start", () => {
    renderPull();

    touch("touchstart");
    touch("touchmove", 2, 1);
    const move = touch("touchmove", 3, 60);

    expect(move.defaultPrevented).toBe(true);
  });
});
