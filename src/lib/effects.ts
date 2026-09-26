export type EffectMode =
  | "orbit"
  | "starfield"
  | "flow"
  | "grid"
  | "tunnel"
  | "liquid"
  | "snow"
  | "carousel"
  | "cursor"
  | "loader"
  | "text"
  | "game";

export type ParamValue = number | string | boolean | string[];
export type Params = Record<string, ParamValue>;
