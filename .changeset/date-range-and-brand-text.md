---
'nixa-ui': minor
---

New `DateRangePicker`, for a first and last day in one field. It previews the range as you move, works with the keyboard and keeps ranges clear of unavailable days. Set `allowDisabledInRange` to let time off run over a weekend.

Any brand colour is now readable. Links, soft buttons and the focus ring use a darker shade of a pale brand, and a lighter one of a deep brand in dark mode. The new `--nixa-color-primary-strong` holds that shade.

Text on the primary colour now turns black or white, whichever is easier to read, so a light brand colour no longer needs `--nixa-color-primary-fg`. A text colour you set yourself still wins. Two things can look different: mid-tone colours such as `#f97316` that had white text now get black, and under dark text the hover shade gets lighter, not darker.
