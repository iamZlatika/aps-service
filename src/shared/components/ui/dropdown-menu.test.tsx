import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeAll, describe, expect, it } from "vitest";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "./dropdown-menu.tsx";

// jsdom has no PointerEvent, so pointerType would be dropped.
class TestPointerEvent extends MouseEvent {
  readonly pointerType: string;

  constructor(type: string, init: PointerEventInit = {}) {
    super(type, init);
    this.pointerType = init.pointerType ?? "";
  }
}

const renderMenu = () => {
  render(
    <DropdownMenu>
      <DropdownMenuTrigger>open</DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuItem>item</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>,
  );
  return screen.getByText("open");
};

describe("DropdownMenuTrigger", () => {
  beforeAll(() => {
    Object.defineProperty(window, "PointerEvent", { value: TestPointerEvent });
  });

  afterEach(cleanup);

  it("does not open on touch down, so a swipe leaves it closed", () => {
    const trigger = renderMenu();

    fireEvent.pointerDown(trigger, { button: 0, pointerType: "touch" });
    fireEvent.pointerCancel(trigger, { pointerType: "touch" });

    expect(screen.queryByText("item")).toBeNull();
  });

  it("opens on tap", () => {
    const trigger = renderMenu();

    fireEvent.pointerDown(trigger, { button: 0, pointerType: "touch" });
    fireEvent.click(trigger);

    expect(screen.queryByText("item")).not.toBeNull();
  });

  it("opens on mouse down and stays open after the click", () => {
    const trigger = renderMenu();

    fireEvent.pointerDown(trigger, { button: 0, pointerType: "mouse" });
    fireEvent.click(trigger);

    expect(screen.queryByText("item")).not.toBeNull();
  });
});
