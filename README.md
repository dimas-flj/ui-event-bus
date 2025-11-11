# 🧩 UI Event Bus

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

## 🧱 Architecture

The project follows a modular monorepo structure, with independent packages for each supported environment:

```
ui-event-bus/
  packages/
    angular/
    core/
    react/
    vue/
```

The `@ui-event-bus/core` package contains the reactive logic and event management core.
Framework-specific packages (`angular`, `react`, `vue`) provide idiomatic interfaces - such as services, hooks, and composables - for seamless integration.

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
| `@ui-event-bus/react`   | React + Vite             | React 19.1.1 • Vite 6.0.1 • TypeScript 5.9.3       |
| `@ui-event-bus/vue`     | Vue 3 + Vite             | Vue 3.5.24 • Vite 6.0.1 • TypeScript 5.9.3         |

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

### React JS Application

#### Resources:

-   Angular CLI: 20.3.6
-   Node: 22.14.0
-   Package Manager: npm 11.6.2
-   OS: win32 x64
-   React v19.1.1
-   Vite v7.1.7

#### Installation:

```bash
npm install @ui-event-bus/core
# or
yarn add @ui-event-bus/core
```

#### Example usage:

```js
import { useRef, useEffect } from "react";
import { UiEventCore } from "@ui-event-bus/core";

function DemoApp() {
	const input = useRef(null);
	useEffect(() => {
		const uiBus = new UiEventCore();

		uiBus.registerElement(input.current, "input", ["input", "change"]);
		const sub = uiBus.events$.subscribe((evt) => {
			// Creates a callback function
			// () => { func() }
			const msg = `[${evt.source}] kind=${evt.kind}`;
			console.log("%c" + msg, "color: lime;", evt.event);
		});
		return () => sub.unsubscribe();
	}, []);
	return <input id="input" ref={input} type="text" placeholder="Digite algo..." />;
}
```

---

### React TS Application

#### Resources:

-   Node: 22.14.0
-   Package Manager: npm 11.6.2
-   OS: win32 x64
-   React v19.1.1
-   Typescript v5.9.3
-   Vite v7.1.7

#### Installation:

```bash
npm install @ui-event-bus/react
# or
yarn add @ui-event-bus/react
```

#### Example usage:

```ts
import { useCallback, useEffect, useRef } from "react";
import { useUiEventBus, type UiEvent } from "@ui-event-bus/react";

function DemoApp() {
	const uiBus = useUiEventBus();
	const input = useRef<HTMLInputElement>(null);

	useEffect(() => {
		uiBus.registerElement(input.current, "input", ["input", "change"]);
		const sub = uiBus.events$.subscribe((evt: UiEvent) => {
			// Creates a callback function
			// () => { func() }
			const msg = `[${evt.source}] kind=${evt.kind}`;
			console.log("%c" + msg, "color: lime;", evt.event);
		});
		return () => sub.unsubscribe();
	}, []);
	return <input id="input" ref={input} type="text" placeholder="Digite algo..." />;
}
export default DemoApp;
```

---

### Vue JS Application

#### Resources:

-   Node: 22.14.0
-   Package Manager: npm 11.6.2
-   OS: win32 x64
-   Vue v3.5.24
-   Vite v7.1.7

#### Installation:

```bash
npm install @ui-event-bus/core
# or
yarn add @ui-event-bus/core
```

#### Example usage:

```js
<script setup>
import { onMounted, onUnmounted, ref } from "vue";
import { UiEventCore } from "@ui-event-bus/core";

const uiBus = new UiEventCore();
const input = ref(null);

onMounted(
    () => {
        if (!input || !input.value) { return; }

        uiBus.registerElement(input.value, "input", ["input", "change"]);

        const sub = uiBus.events$.subscribe((evt) => {
                // Creates a callback function
                // () => { func() }
                const msg = `[${evt.source}] kind=${evt.kind}`;
                console.log("%c" + msg, "color: lime;", evt.event);
            }
        );

        onUnmounted(() => sub.unsubscribe());
    }
);
</script>
<template><input id="input" ref="input" type="text" placeholder="Digite algo..." /></template>
```

---

### Vue TS Application

#### Resources:

-   Node: 22.14.0
-   Package Manager: npm 11.6.2
-   OS: win32 x64
-   Vue v3.5.24
-   Typescript v5.9.3
-   Vite v7.1.7

#### Installation:

```bash
npm install @ui-event-bus/core
# or
yarn add @ui-event-bus/core
```

#### Example usage:

```ts
<script setup lang="ts">
import { onMounted, onUnmounted, ref } from "vue";
import { UiEventCore, type UiEvent } from "@ui-event-bus/core";

const uiBus = new UiEventCore();
const input = ref<HTMLInputElement | null>(null);

onMounted(
    () => {
        if (!input || !input.value) { return; }

        uiBus.registerElement(input.value, "input", ["input", "change"]);

        const sub = uiBus.events$.subscribe((evt: UiEvent) => {
                // Creates a callback function
                // () => { func() }
                const msg = `[${evt.source}] kind=${evt.kind}`;
                console.log("%c" + msg, "color: lime;", evt.event);
            }
        );

        onUnmounted(() => sub.unsubscribe());
    }
);
</script>
<template><input id="input" ref="input" type="text" placeholder="Digite algo..." /></template>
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

## 🗂️ Repository Structure

```
ui-event-bus/
  packages/
    angular/
    core/
    react/
    vue/
  package.json
  tsconfig.base.json
  tsconfig.build.json
  tsconfig.json
```

---

## 📄 License

This project is distributed under the **MIT License**.
See the `LICENSE` file for more details.

---

> Developed for universal UI event integration across modern frameworks.
