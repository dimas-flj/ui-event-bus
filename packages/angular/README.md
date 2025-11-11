# 🧩 UI Event Bus - Angular

Cross-platform library for unified UI event management across frameworks like **Angular**, **React**, and **Vue**, built on **RxJS**.

---

## 💡 About the Project

**UI Event Bus** provides an abstraction layer for DOM event handling, enabling unified event listening and dispatching native browser, across multiple frameworks.

This library was designed to:

-   **Unify event logic** across Angular, React, and Vue;
-   **Simplify debugging and testing** of DOM interactions;
-   **Leverage RxJS power** for event stream observation and transformation;
-   **Allow easy extension and integration** with UI component libraries.

---

## ⚙️ Compatibility and build

| Framework  | Minimum Version | Tested On          |
| ---------- | --------------- | ------------------ |
| Angular    | 16+             | Angular CLI 20.3.6 |
| React      | 18+             | React 19.1.1       |
| Vue        | 3.4+            | Vue 3.5.24         |
| TypeScript | 5.0+            | 5.9.3              |
| Node.js    | 18+             | 22.14.0            |
| NPM        | 9+              | 11.6.2             |
| RxJS       | 7.0+            | 7.8.1              |

---

## 📦 Modules and Versions Used

Each package was developed and tested with the following versions:

| Package                 | Framework/Base           | Versions Used                                      |
| ----------------------- | ------------------------ | -------------------------------------------------- |
| `@ui-event-bus/core`    | Node / TypeScript / RxJS | Node 22.14.0 • TypeScript 5.9.3 • RxJS 7.8.1       |
| `@ui-event-bus/angular` | Angular + RxJS           | Angular CLI 20.3.6 • TypeScript 5.9.3 • RxJS 7.8.1 |

---

## 🚀 Installation and Usage

The examples below demonstrate how to install and use the library in Angular, React, and Vue environments.

### Angular Application

#### Resources:

-   Angular CLI: 20.3.6
-   Node: 22.14.0
-   Package Manager: npm 11.6.2
-   OS: win32 x64

#### Installation:

```bash
npm install @ui-event-bus/angular
# or
yarn add @ui-event-bus/angular
```

#### Example usage:

```ts
import { AfterViewInit, Component, DestroyRef, ElementRef, inject, ViewChild } from "@angular/core";
import { UiEventBusService, UiEvent } from "@ui-event-bus/angular";

export class DemoApp implements AfterViewInit {
	private destroyRef = inject(DestroyRef);
	private uiBus = inject(UiEventBusService);

	@ViewChild("input")
	input!: ElementRef<HTMLInputElement>;

	ngAfterViewInit(): void {
		this.uiBus.registerElement(this.input.nativeElement, "input", ["input", "change"]);
		this.uiBus.events$.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((evt: UiEvent) => {
			// Creates a callback function
			// () => { func() }
			const msg = `[${evt.source}] kind=${evt.kind}`;
			console.log("%c" + msg, "color: lime;", evt.event);
		});
	}
}
```

---

## 🧩 Build Configuration Files

| File                                             | Location                          | Description                                                              |
| ------------------------------------------------ | --------------------------------- | ------------------------------------------------------------------------ |
| **`tsconfig.json`**                              | root & packages                   | Configures the TypeScript compiler (input, output, and type generation). |
| **`tsconfig.base.json` / `tsconfig.build.json`** | root                              | Centralized configuration to ensure consistent builds.                   |
| **`package.json`**                               | each package                      | Defines entry points, dependencies, and build scripts.                   |
| **`ng-package.json`**                            | `packages/angular`                | Angular-specific build configuration for `ng-packagr`.                   |
| **Scripts de build**                             | `"build": "tsc -p tsconfig.json"` | Compiles each package into its own `dist/` directory.                    |

These files ensure consistent builds and .d.ts type generation for NPM publishing.

---

---

## 📄 License

This project is distributed under the **MIT License**.
See the `LICENSE` file for more details.

---

> Developed for universal UI event integration across modern frameworks.
