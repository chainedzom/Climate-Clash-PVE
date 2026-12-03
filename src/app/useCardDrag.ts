import { useEffect, useRef, useState } from "react";
import type { PointerEvent as ReactPointerEvent } from "react";
import type { CardInstance } from "../game/types";

// Provisional interaction parameters, in milliseconds and CSS pixels.
export const cardDragSettings = { hold: 50, distance: 100, tolerance: 10, returnDuration: 180 };
type Preview = { instance: CardInstance; left: number; top: number; x: number; y: number; returning: boolean };
type Gesture = {
  pointerId: number; startX: number; startY: number; lastX: number; lastY: number;
  phase: "pending" | "dragging" | "scrolling" | "done";
  element: HTMLButtonElement; rail: HTMLElement; preview: Preview;
};

export function useCardDrag(onPlay: (id: string) => boolean, onSelect: (id: string | null) => void) {
  const [preview, setPreview] = useState<Preview | null>(null);
  const gesture = useRef<Gesture | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const returnTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const suppressClick = useRef(false);
  const callbacks = useRef({ onPlay, onSelect });
  useEffect(() => { callbacks.current = { onPlay, onSelect }; }, [onPlay, onSelect]);

  useEffect(() => {
    const reset = () => {
      clearTimeout(timer.current);
      const current = gesture.current;
      gesture.current = null;
      if (current?.element.hasPointerCapture?.(current.pointerId)) current.element.releasePointerCapture(current.pointerId);
    };
    const returnCard = (current: Gesture) => {
      current.phase = "done";
      setPreview({ ...current.preview, returning: true });
      clearTimeout(returnTimer.current);
      returnTimer.current = setTimeout(() => setPreview(null), cardDragSettings.returnDuration);
    };
    const move = (event: PointerEvent) => {
      const current = gesture.current;
      if (!current || event.pointerId !== current.pointerId || current.phase === "done") return;
      const x = event.clientX - current.startX, y = event.clientY - current.startY;
      if (current.phase === "pending" && Math.abs(x) > cardDragSettings.tolerance && Math.abs(x) > Math.abs(y)) {
        clearTimeout(timer.current);
        current.phase = "scrolling";
        suppressClick.current = true;
      }
      if (current.phase === "scrolling") {
        if (event.pointerType === "touch") {
          current.rail.scrollLeft -= event.clientX - current.lastX;
        }
      } else if (current.phase === "dragging") {
        event.preventDefault();
        current.preview = { ...current.preview, x, y };
        setPreview(current.preview);
      }
      current.lastX = event.clientX;
      current.lastY = event.clientY;
    };
    const finish = (event: PointerEvent) => {
      const current = gesture.current;
      if (!current || event.pointerId !== current.pointerId) return;
      if (current.phase === "dragging") {
        // Only an actual release can play; cancellation and capture loss always return.
        if (event.type === "pointerup") {
          current.preview = { ...current.preview,
            x: event.clientX - current.startX, y: event.clientY - current.startY };
        }
        current.phase = "done";
        if (event.type === "pointerup" && -current.preview.y >= cardDragSettings.distance &&
          callbacks.current.onPlay(current.preview.instance.instanceId)) {
          callbacks.current.onSelect(null);
          setPreview(null);
        } else returnCard(current);
      }
      reset();
    };
    const cancel = () => {
      const current = gesture.current;
      if (current?.phase === "dragging") returnCard(current);
      reset();
    };
    const keydown = (event: KeyboardEvent) => { if (event.key === "Escape") cancel(); };
    window.addEventListener("pointermove", move, { passive: false });
    window.addEventListener("pointerup", finish);
    window.addEventListener("pointercancel", finish);
    window.addEventListener("lostpointercapture", finish);
    window.addEventListener("blur", cancel);
    window.addEventListener("keydown", keydown);
    window.addEventListener("resize", cancel);
    return () => {
      reset();
      clearTimeout(returnTimer.current);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", finish);
      window.removeEventListener("pointercancel", finish);
      window.removeEventListener("lostpointercapture", finish);
      window.removeEventListener("blur", cancel);
      window.removeEventListener("keydown", keydown);
      window.removeEventListener("resize", cancel);
    };
  }, []);

  const start = (event: ReactPointerEvent<HTMLButtonElement>, instance: CardInstance) => {
    if (event.button !== 0 || event.isPrimary === false || gesture.current || preview) return;
    suppressClick.current = false;
    const element = event.currentTarget;
    const rail = element.closest<HTMLElement>(".hand-rail");
    if (!rail) return;
    const rect = element.getBoundingClientRect();
    const current: Gesture = {
      pointerId: event.pointerId, startX: event.clientX, startY: event.clientY,
      lastX: event.clientX, lastY: event.clientY, phase: "pending", element, rail,
      preview: { instance, left: rect.left, top: rect.top, x: 0, y: 0, returning: false },
    };
    gesture.current = current;
    element.setPointerCapture?.(event.pointerId);
    timer.current = setTimeout(() => {
      if (gesture.current !== current || current.phase !== "pending") return;
      current.phase = "dragging";
      const rect = element.getBoundingClientRect();
      current.preview = { ...current.preview, left: rect.left, top: rect.top,
        x: current.lastX - current.startX, y: current.lastY - current.startY };
      suppressClick.current = true;
      callbacks.current.onSelect(instance.instanceId);
      setPreview(current.preview);
    }, cardDragSettings.hold);
  };
  return { preview, start, suppressClick };
}
