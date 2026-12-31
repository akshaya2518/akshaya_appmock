import { useWindowDimensions } from 'react-native';

export const BREAKPOINTS = {
  compact: 360,
  medium: 600,
  expanded: 840,
} as const;

export function useResponsive() {
  const { width, height } = useWindowDimensions();

  const isCompact = width < BREAKPOINTS.compact;
  const isTablet = width >= BREAKPOINTS.medium;
  const isLandscape = width > height;

  const horizontalPadding = isTablet ? 28 : isCompact ? 12 : 16;
  const contentMaxWidth = isTablet ? 760 : undefined;
  const columns = width >= BREAKPOINTS.expanded ? 3 : isTablet ? 2 : 1;

  return {
    width,
    height,
    isCompact,
    isTablet,
    isLandscape,
    horizontalPadding,
    contentMaxWidth,
    columns,
  };
}
