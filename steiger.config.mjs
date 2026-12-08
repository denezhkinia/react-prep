import fsd from "@feature-sliced/steiger-plugin";
import { defineConfig } from "steiger";

// Линтер архитектуры FSD: направление импортов, public API слайсов, именование.
export default defineConfig([...fsd.configs.recommended]);
