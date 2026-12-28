export interface LanguageOption {
  /** BCP 47 tag, such as `en` or `pt-BR`. */
  code: string;
  /** The language's own name for itself: "Deutsch", not "German". */
  label: string;
}

export type LanguageSwitcherVariant = 'dropdown' | 'buttons';

export interface LanguageSwitcherProps {
  languages: LanguageOption[];
  value?: string;
  defaultValue?: string;
  onChange?: (code: string) => void;
  /** `buttons` suits two or three languages. */
  variant?: LanguageSwitcherVariant;
  /** Size of the dropdown. */
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  'aria-label'?: string;
}
