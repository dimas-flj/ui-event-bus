import { Injectable } from "@angular/core";
import { UiEventCore } from "@ui-event-bus/core";

@Injectable(
  {
    providedIn: "root"
  }
)

/**
 * 🔹 Angular service from the **@ui-event-bus/angular** module.
 *
 * This class acts as an injectable wrapper for {@link UiEventCore},
 * offering the same reactive and strongly typed API — but with native support for Angular's dependency injection system.
 *
 * ----
 * ### 📘 Overview
 * The `UiEventBusService` provides a centralized bus for UI events,
 * allowing you to observe and react to events from:
 *
 * - 🌐 **Window** (e.g., `"resize"`, `"scroll"`)
 * - 📄 **Document** (e.g., `"visibilitychange"`, `"keydown"`)
 * - 🧩 **HTML Elements** (e.g., `"click"`, `"input"`, `"focusin"`, `"blur"`)
 *
 * Without needing to manually manage `addEventListener` or `removeEventListener`.
 *
 * ---
 * ### 🔧 Features
 * - ✅ Typed observation of DOM events (`UiEvent<T, K>`)
 * - ✅ Compatible with `takeUntilDestroyed` and `AsyncPipe`
 * - ✅ Free from `Renderer2` dependency
 * - ✅ Fully compatible with Angular Standalone Components (v17+)
 * - ✅ Inherited directly from {@link UiEventCore}
 *
 * ---
 * @example
 * <caption>Use in standalone component</caption>
 * ```ts
 * import { AfterViewInit, Component, DestroyRef, ElementRef, inject, ViewChild } from '@angular/core';
 * import { UiEventBusService } from '@ui-event-bus/angular';
 * import { UiEvent } from '@ui-event-bus/angular';
 *
 * export class DemoApp implements AfterViewInit {
 *     private destroyRef = inject(DestroyRef);
 *     private uiBus = inject(UiEventBusService);
 *
 *     @ViewChild("input")
 *     input!: ElementRef<HTMLInputElement>;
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
 * @see UiEventCore
 * @see UiEvent
 * @see EventMapFor
 */
export class UiEventBusService extends UiEventCore { };
