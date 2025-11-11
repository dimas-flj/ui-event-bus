import { EventMapFor, EventType } from "./ui-event-bus.types";
import { fromEvent, Observable } from "rxjs";

/**
 * 🔹 Creates a strongly typed Observable from a DOM event.
 *
 * This function is a typed layer on top of `rxjs.fromEvent()`, ensuring that the type
 * of the returned event is automatically inferred based on the element and event name provided.
 *
 * @template T DOM element type (Window | Document | HTMLElement)
 * @template K Event name (key of EventMapFor<T>)
 *
 * @param target Target element (Window, Document, or HTMLElement)
 * @param eventName Name of the event to be listened to
 *
 * @returns Typed Observable according to the native event type
 *
 * @example
 * ```ts
 * const clicks$ = typedFromEvent(window, "click"); // Observable<MouseEvent>
 * clicks$.subscribe(e => console.log(e.clientX));
 * ```
 *
 * @remarks
 * - Avoids the use of explicit generics of `fromEvent` (deprecated in RxJS 8).
 * - Returns a safe and automatically inferred Observable.
 */
export function typedFromEvent<T extends Window | Document | HTMLElement, K extends keyof EventMapFor<T>>(target: T, eventName: K): Observable<EventType<T, K>> {
  return fromEvent(target, eventName as string) as Observable<EventType<T, K>>;
}
