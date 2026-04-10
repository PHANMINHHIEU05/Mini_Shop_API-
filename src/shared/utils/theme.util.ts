import { Theme } from '../../modules/theme/theme.enum';

export function isThemeValid(theme: string): theme is Theme {
  return theme === Theme.LIGHT || theme === Theme.DARK;
}

export function getThemeFromCookie(theme?: string): Theme {
  return isThemeValid(theme ?? '') ? (theme as Theme) : Theme.LIGHT;
}
