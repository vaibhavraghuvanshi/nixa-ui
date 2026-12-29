export interface LanguageOption {
  /** BCP 47 tag, such as `en` or `pt-BR`. */
  code: string;
  /** The language's own name for itself: "Deutsch", not "German". */
  label: string;
}

export type LanguageSwitcherVariant = 'dropdown' | 'buttons';

export interface LanguageSwitcherProps {
  /** Languages to choose from. */
  languages: LanguageOption[];
  /** Controlled language code. */
  value?: string;
  /** Language code chosen at first when uncontrolled. */
  defaultValue?: string;
  /** Called with the chosen language code. */
  onChange?: (code: string) => void;
  /** `buttons` suits two or three languages. */
  variant?: LanguageSwitcherVariant;
  /** Size of the dropdown. */
  size?: 'sm' | 'md' | 'lg';
  /** Extra classes for the outermost element. */
  className?: string;
  /** Accessible name. */
  'aria-label'?: string;
}
