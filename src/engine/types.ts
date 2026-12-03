/** Données brutes relevées dans la page, puis jetons produits par l'analyse. */

export type NodeKind =
  | "h1"
  | "h2"
  | "h3"
  | "h4"
  | "h5"
  | "h6"
  | "body"
  | "small"
  | "link"
  | "button"
  | "input"
  | "card"
  | "badge"
  | "header"
  | "footer";

export type RawStyle = {
  color: string;
  backgroundColor: string;
  fontFamily: string;
  fontSize: string;
  fontWeight: string;
  lineHeight: string;
  letterSpacing: string;
  textTransform: string;
  textDecorationLine: string;
  borderRadius: string;
  borderWidth: string;
  borderColor: string;
  borderStyle: string;
  boxShadow: string;
  padding: string;
  width: number;
  height: number;
};

export type RawNode = {
  kind: NodeKind;
  tag: string;
  text: string;
  /** Fond effectivement visible derrière l'élément (premier ancêtre opaque). */
  backdrop: string;
  s: RawStyle;
};

export type ColorUse = { color: string; weight: number; use: "text" | "bg" | "border"; backdrop: string };

export type ResponsiveSample = {
  width: number;
  headingPx: number | null;
  bodyPx: number | null;
  containerWidth: number | null;
  paddingX: number | null;
  navLinksVisible: number;
  menuToggleVisible: boolean;
};

export type RawCapture = {
  url: string;
  title: string;
  description: string;
  lang: string;
  viewport: { width: number; height: number };
  canvas: string;
  rootVars: Record<string, string>;
  fonts: string[];
  mediaWidths: number[];
  nodes: RawNode[];
  colors: ColorUse[];
  spacing: number[];
  responsive: ResponsiveSample[];
};

export type TypeToken = {
  fontFamily: string;
  fontSize: string;
  fontWeight: number;
  lineHeight: number;
  letterSpacing: string;
  textTransform?: string;
};

export type ContrastCheck = { label: string; fg: string; bg: string; ratio: number; aa: boolean; aaLarge: boolean; aaa: boolean };

export type DesignTokens = {
  name: string;
  description: string;
  source: { url: string; title: string; extractedAt: string; pagesAnalyzed: number; engine: string };
  colors: Record<string, string>;
  colorNotes: Record<string, string>;
  typography: Record<string, TypeToken>;
  fonts: { display: string | null; body: string | null; loaded: string[] };
  rounded: Record<string, string>;
  spacing: Record<string, string>;
  spacingBase: number;
  shadows: Record<string, string>;
  components: Record<string, Record<string, string>>;
  breakpoints: ResponsiveSample[];
  mediaWidths: number[];
  rootVars: Record<string, string>;
  contrast: ContrastCheck[];
  gaps: string[];
};

export type GeneratedFiles = {
  "DESIGN.md": string;
  "tokens.css": string;
  "tailwind.theme.js": string;
  "tokens.json": string;
  "DESIGN-SYSTEM.md": string;
};

export type ExtractResult = { tokens: DesignTokens; files: GeneratedFiles; cached: boolean };
