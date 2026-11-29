import { TAB_BAR_HEIGHT } from "@Components/TabBar/styles";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export function useTabBarInset() {
  const insets = useSafeAreaInsets();
  return TAB_BAR_HEIGHT + insets.bottom;
}
