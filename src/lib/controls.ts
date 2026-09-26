export type ControlDef =
  | { key: string; label: string; type: "color"; default: string; description?: string }
  | {
      key: string;
      label: string;
      type: "slider";
      default: number;
      min: number;
      max: number;
      step: number;
      unit?: string;
      description?: string;
    }
  | {
      key: string;
      label: string;
      type: "select";
      default: string;
      options: { label: string; value: string }[];
      description?: string;
    }
  | { key: string; label: string; type: "toggle"; default: boolean; description?: string }
  | {
      key: string;
      label: string;
      type: "text";
      default: string;
      placeholder?: string;
      multiline?: boolean;
      description?: string;
    }
  // A single image slot. The value is any src the browser can load: a bundled
  // path, a remote URL, or a data: URL produced by the panel's file picker.
  | { key: string; label: string; type: "image"; default: string; description?: string }
  // An ordered list of image slots, for components built around a set of images.
  | {
      key: string;
      label: string;
      type: "imageList";
      default: string[];
      max?: number;
      description?: string;
    }
  // An ordered list of short text strings: nav labels, page names, etc.
  | {
      key: string;
      label: string;
      type: "textList";
      default: string[];
      max?: number;
      description?: string;
    }
  // Font family, picked from the site's loaded webfonts.
  | { key: string; label: string; type: "font"; default: string; description?: string }
  // A relative scale (%) applied to every font-size in the component, rather
  // than one absolute px value per text element.
  | {
      key: string;
      label: string;
      type: "fontScale";
      default: number;
      min: number;
      max: number;
      step: number;
      description?: string;
    };
