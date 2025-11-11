import { EventMapFor } from "./ui-event-bus.types";

/**
 * 🔹 Represents an event emitted by {@link UiEventCore} or {@link UiEventBusService}.
 *
 * This type is strongly typed and combines:
 * - the **source element** (`Window`, `Document`, or `HTMLElement`),
 * - the **event name** (`"click"`, `"input"`, `"resize"`, etc.),
 * - and the **DOM event instance** (e.g., `MouseEvent`, `InputEvent`, `KeyboardEvent`).
 *
 * Automatic mapping between element and event type is done by {@link EventMapFor}.
 *
 * @template T DOM element type (e.g., `Window`, `Document`, `HTMLInputElement`).
 * @template K Valid event name for element `T` (e.g. `"click"`, `"input"`).
 *
 * @example <caption>Generic usage</caption>
 * ```ts
 * const evt: UiEvent<HTMLElement, "click"> = {
 *     kind: "click",
 *     source: "MainButton",
 *     event: new MouseEvent("click")
 * };
 * ```
 *
 * @example <caption>Automatically inferred usage</caption>
 * ```ts
 * function handle(evt: UiEvent<HTMLFormElement, "submit">) {
 *     console.log(evt.event.type); // "submit"
 * }
 * ```
 *
 * @remarks
 * - This type is used throughout the `@ui-event-bus/core` and `@ui-event-bus/angular` pipelines.
 * - Allows TypeScript to correctly deduce the exact native event type.
 * - The `source` field is optionally user-defined for logical tracking.
 */
export interface UiEvent<T extends Window | Document | HTMLElement = HTMLElement, K extends keyof EventMapFor<T> = keyof EventMapFor<T>> {
  kind: K; // Event name (ex: "click", "input")
  source: string; // Logical origin (ex: "SearchInput", "LoginButton")
  event: EventMapFor<T>[K]; // DOM Event instance (MouseEvent, InputEvent, etc.)
}
