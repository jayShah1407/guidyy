import { Guidyy } from "./engine";
import type { GuidyyOptions } from "./types";

export { Guidyy };
export { rankFlows, resolve } from "./intent";
export { findNow, waitFor } from "./finder";
export { matchPath } from "./paths";
export { describeField, collectFields } from "./fields";
export { questionFor } from "./prompts";
export { parseAnswer } from "./answers";
export { CURSOR_PRESETS } from "./cursors";
export type {
  Advance,
  AiOptions,
  ExplainRequest,
  FieldOptions,
  Flow,
  LocalizedText,
  GuidyyEvent,
  GuidyyOptions,
  RunMode,
  Step,
  Target,
  TargetSpec,
  VoiceOptions,
  Theme,
  CursorOption,
  CursorPreset,
  CustomCursor,
} from "./types";

/** Create and mount a guide in one call: `const guide = init({ flows })`. */
export function init(options: GuidyyOptions): Guidyy {
  return new Guidyy(options).mount();
}
