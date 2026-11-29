import { TAB_BAR_HEIGHT } from "@Components/TabBar/styles";
import { useSafeAreaInsets } from "react-native-safe-area-context";

/** Bottom space a tab screen must leave free so the TabBar doesn't cover it. */
export function useTabBarInset() {
  const insets = useSafeAreaInsets();
  return TAB_BAR_HEIGHT + insets.bottom;
}
