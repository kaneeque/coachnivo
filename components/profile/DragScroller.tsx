"use client";

import { useRef, type ReactNode } from "react";

/**
 * Horizontal scroller that follows touch swipes and trackpads natively and adds
 * click-and-drag for mouse users, like the Figma "Not quite the right fit?" row.
 */
export default function DragScroller({
  children,
  className,
  label,
}: {
  children: ReactNode;
  className?: string;
  label: string;
}) {
  const ref = useRef<HTMLUListElement>(null);
  const drag = useRef({ active: false, moved: false, startX: 0, startScroll: 0 });

  function onPointerDown(event: React.PointerEvent<HTMLUListElement>) {
    // Touch and pen scroll natively; only the mouse needs manual dragging.
    if (event.pointerType !== "mouse" || event.button !== 0) return;

    const element = ref.current;
    if (!element) return;

    drag.current = {
      active: true,
      moved: false,
      startX: event.clientX,
      startScroll: element.scrollLeft,
    };
  }

  function onPointerMove(event: React.PointerEvent<HTMLUListElement>) {
    const state = drag.current;
    const element = ref.current;
    if (!state.active || !element) return;

    const delta = event.clientX - state.startX;

    if (!state.moved && Math.abs(delta) > 4) {
      state.moved = true;
      element.setPointerCapture(event.pointerId);
      element.dataset.dragging = "true";
    }

    if (state.moved) element.scrollLeft = state.startScroll - delta;
  }

  function endDrag(event: React.PointerEvent<HTMLUListElement>) {
    const element = ref.current;
    if (!element) return;

    if (drag.current.moved && element.hasPointerCapture(event.pointerId)) {
      element.releasePointerCapture(event.pointerId);
    }

    drag.current.active = false;
    delete element.dataset.dragging;
  }

  // A drag must not count as a click on the card underneath.
  function onClickCapture(event: React.MouseEvent<HTMLUListElement>) {
    if (drag.current.moved) {
      event.preventDefault();
      event.stopPropagation();
      drag.current.moved = false;
    }
  }

  function onKeyDown(event: React.KeyboardEvent<HTMLUListElement>) {
    const element = ref.current;
    if (!element) return;

    const step = element.clientWidth * 0.5;

    if (event.key === "ArrowRight") element.scrollBy({ left: step, behavior: "smooth" });
    else if (event.key === "ArrowLeft") element.scrollBy({ left: -step, behavior: "smooth" });
  }

  return (
    <ul
      ref={ref}
      className={className}
      aria-label={label}
      tabIndex={0}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      onClickCapture={onClickCapture}
      onKeyDown={onKeyDown}
    >
      {children}
    </ul>
  );
}
