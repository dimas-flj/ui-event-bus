/**
 * 🔹 Maps DOM elements to their respective event maps.
 *
 * This conditional type is used to automatically infer the event type
 * that corresponds to the provided element.
 *
 * @template → DOM element type (Window, Document, or HTMLElement)
 *
 * @example
 *
 * ```ts
 * EventMapFor<HTMLInputElement> // → HTMLElementEventMap
 * EventMapFor<Window> // → WindowEventMap
 * ```
 */
export type EventMapFor<E> =
  E extends Window
  ? WindowEventMap
  : E extends Document
  ? DocumentEventMap
  : E extends HTMLElement
  ? HTMLElementEventMap
  : Record<string, Event>;

/**
 * 🔹 Maps an Element + Event Name pair to its native event type.
 *
 * @template E DOM element type
 * @template K Event name to be mapped
 *
 * @example
 * ```ts
 * EventType<HTMLButtonElement, "click"> // → MouseEvent
 * EventType<HTMLInputElement, "input"> // → InputEvent
 * ```
 */
export type EventType<E, K extends keyof EventMapFor<E>> = EventMapFor<E>[K];
