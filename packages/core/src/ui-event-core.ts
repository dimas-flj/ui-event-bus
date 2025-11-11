import { map, merge, Observable, Subject } from "rxjs";
import { UiEvent } from "./ui-event-bus.interfaces";
import { typedFromEvent } from "./ui-event-bus.common";
import { EventMapFor } from "./ui-event-bus.types";

/**
 * 🧠 Independent framework core for reactive and typed UI event management.
 *
 * Provides a simple API to register `Window`, `Document`, or any `HTMLElement`
 * and expose all registered events through the `events$` observable.
 *
 * Event typing is automatically inferred from the element and event name
 * (e.g., `"click"` → `MouseEvent`, `"input"` → `InputEvent`) via {@link EventMapFor}.
 *
 * @remarks
 * - Internally, `UiEventCore` uses `rxjs.fromEvent` and `rxjs.merge` to create typed streams.
 * - The internal subject (`eventSubject`) emits objects of type {@link UiEvent}.
 * - When using in Angular, prefer the `@ui-event-bus/angular` wrapper (DI injection).
 * In ReactJS e VueJS/TS use `new UiEventCore()`.
 *
 * @example
 * <caption>Usage in Angular</caption>
 * ```js
 * import { AfterViewInit, Component, DestroyRef, ElementRef, inject, ViewChild } from '@angular/core';
 * import { UiEventBusService } from '@ui-event-bus/angular';
 * import { UiEvent } from '@ui-event-bus/angular';
 *
 * export class DemoApp implements AfterViewInit {
 *     private destroyRef = inject(DestroyRef);
 *     private uiBus = inject(UiEventBusService);
 *
 *     @ViewChild("input") input!: ElementRef<HTMLInputElement>;
 *
 *     ngAfterViewInit(): void {
 *         this.uiBus.registerElement(this.input.nativeElement, "input", ["input", "change"]);
 *         this.uiBus.events$.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((evt: UiEvent) => {
 *                 // Creates a callback function
 *                 // () => { func() }
 *                 const msg = `[${evt.source}] kind=${evt.kind}`;
 *                 console.log('%c' + msg, 'color: lime;', evt.event);
 *             }
 *         );
 *     }
 * }
 * ```
 *
 * @example
 * <caption>Usage in React JS</caption>
 * ```js
 * import { useRef, useEffect } from "react";
 * import { UiEventCore } from "@ui-event-bus/core";
 *
 * function DemoApp() {
 *     const input = useRef(null);
 *     useEffect(
 *         () => {
 *             const uiBus = new UiEventCore();
 *
 *             uiBus.registerElement(input.current, "input", ["input", "change"]);
 *             const sub = uiBus.events$.subscribe((evt) => {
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
 * export default DemoApp;
 * ```
 *
 * @example
 * <caption>Usage in Vue JS</caption>
 * ```js
 * <script setup>
 * import { onMounted, onUnmounted, ref } from "vue";
 * import { UiEventCore } from "@ui-event-bus/core";
 *
 * const uiBus = new UiEventCore();
 * const input = ref(null);
 *
 * onMounted(
 *     () => {
 *         if (!input || !input.value) { return; }
 *
 *         uiBus.registerElement(input.value, "input", ["input", "change"]);
 *
 *         const sub = uiBus.events$.subscribe((evt) => {
 *                 // Creates a callback function
 *                 // () => { func() }
 *                 const msg = `[${evt.source}] kind=${evt.kind}`;
 *                 console.log("%c" + msg, "color: lime;", evt.event);
 *             }
 *         );
 *
 *         onUnmounted(() => sub.unsubscribe());
 *     }
 * );
 * </script>
 * <template><input id="input" ref="input" type="text" placeholder="Digite algo..." /></template>
 * ```
 *
 * @example
 * <caption>Usage in Vue TS</caption>
 * ```js
 * <script setup lang="ts">
 * import { onMounted, onUnmounted, ref } from "vue";
 * import { UiEventCore, type UiEvent } from "@ui-event-bus/core";
 *
 *
 * const uiBus = new UiEventCore();
 * const input = ref<HTMLInputElement | null>(null);
 *
 * onMounted(
 *     () => {
 *         if (!input || !input.value) { return; }
 *
 *         uiBus.registerElement(input.value, "input", ["input", "change"]);
 *
 *         const sub = uiBus.events$.subscribe((evt: UiEvent) => {
 *                 // Creates a callback function
 *                 // () => { func() }
 *                 const msg = `[${evt.source}] kind=${evt.kind}`;
 *                 console.log("%c" + msg, "color: lime;", evt.event);
 *             }
 *         );
 *
 *         onUnmounted(() => sub.unsubscribe());
 *     }
 * );
 * </script>
 * <template><input id="input" ref="input" type="text" placeholder="Digite algo..." /></template>
 * ```
 *
 * @see {@link UiEvent} - format of the event emitted by `events$`
 * @see {@link typedFromEvent} - auxiliary function used internally
 */
export class UiEventCore {
  /** 🔹 Internal entity responsible for issuing the captured events. */
  private eventSubject = new Subject<UiEvent<any, any>>();

  /** 🔹 A public observable that displays all recorded events. */
  events$ = this.eventSubject.asObservable();

  /**
   * 🔹 Registers an element (Window | Document | HTMLElement) to listen for specified events.
   *
   * Events are converted to typed observables and merged into a single stream that feeds `events$`.
   *
   * @template T DOM element type (Window, Document, or HTMLElement)
   * @param element Target element (e.g., document, window, inputElement).
   * @param source Textual identifier of the source (used for tracking/logging).
   * @param eventNames List of event names to log (e.g., `"click"`, `"input"`).
   * @returns void
   *
   * @remarks
   * - Ignores `null`/`undefined` elements (safety for React and Vue scenarios).
   * - Internally creates streams via {@link typedFromEvent} and performs `merge(...streams)`.
   * - It is recommended to discard the main subscription when destroying the component.
   *
   * @example
   * ```ts
   * uiBus.registerElement(window, "window", ["resize", "scroll"]);
   * uiBus.events$.subscribe(evt => console.log(evt.kind, evt.event.type));
   * ```
   */
  registerElement<T extends Window | Document | HTMLElement>(element: T, source: string, eventNames: (keyof EventMapFor<T>)[]): void {
    const streams: Observable<UiEvent<T>>[] = [];

    for (const eventName of eventNames) {
      const stream = typedFromEvent(element, eventName).pipe(
        map(
          (event) => {
            return { kind: eventName, source, event };
          }
        )
      )

      streams.push(stream as Observable<UiEvent<T>>);
    }

    merge(...streams).subscribe((evt) => this.eventSubject.next(evt));
  }
}
