/** Shapes written by `scripts/generate.ts` and read by the pages. */
export interface PropDoc {
  name: string;
  type: string;
  required: boolean;
  defaultValue?: string;
  description: string;
}

export interface PropTable {
  /** The component these props belong to. */
  name: string;
  props: PropDoc[];
  /** The element whose own attributes are accepted as well, such as `button`. */
  element?: string;
}

export interface Control {
  name: string;
  /** Values to choose from. A switch when left out. */
  options?: string[];
  initial?: string | boolean;
}

export interface Example {
  /** The story's export name. */
  id: string;
  title: string;
  description?: string;
  code: string;
  /** Storybook address, for the "Open in Storybook" link. */
  storyId: string;
  layout: 'centered' | 'padded' | 'fullscreen';
  /** Needs a page of its own: it changes the page's theme, covers it, or scrolls it. */
  framed: boolean;
  /** Height the story asks for in a frame. */
  height?: string;
}

export interface Playground {
  controls: Control[];
  /** Source text of each prop the story sets, to rebuild the code as controls change. */
  props: Record<string, string>;
  children?: string;
}

export interface DocEntry {
  name: string;
  examples: Example[];
  playground?: Playground;
  props: PropTable[];
  /** `--nixa-<component>-*` variables this component reads. */
  variables: string[];
  /** Theme colours it uses, for components without variables of their own. */
  tokens: string[];
  customization?: string;
}
