import { useMemo, useRef } from "react";
import { UiEventCore } from "@ui-event-bus/core";

/**
 * 🧩 React Hook wrapper around {@link UiEventCore}.
 *
 * Enables reactive and strongly typed UI event handling inside React components.
 *
 * @example
 * ```tsx
 * import { useCallback, useEffect, useRef } from "react";
 * import { useUiEventBus, type UiEvent } from "@ui-event-bus/react";
 *
 * function DemoApp() {
 *     const uiBus = useUiEventBus();
 *     const input = useRef<HTMLInputElement>(null);
 *
 *     useEffect(
 *         () => {
 *             uiBus.registerElement(input.current, "input", ["input", "change"]);
 *             const sub = uiBus.events$.subscribe((evt: UiEvent) => {
 *                     // Creates a callback function
 *                     // () => { func() }
 *                     const msg = `[${evt.source}] kind=${evt.kind}`;
 *                     console.log("%c" + msg, "color: lime;", evt.event);
 *                 }
 *             );
 *             return () => sub.unsubscribe();
 *         }, []
 *     );
 *     return <input id="input" ref={input} type="text" placeholder="Digite algo..." />
 * }
 * ```
 */
export function useUiEventBus() {
  const busRef = useRef<UiEventCore>();

  if (!busRef.current) {
    busRef.current = new UiEventCore();
  }

  return useMemo(() => busRef.current!, []);
}

export { UiEventCore };
