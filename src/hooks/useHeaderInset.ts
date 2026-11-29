import { HEADER_CONTENT_HEIGHT } from "@Components/Header/styles";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export function useHeaderInset() {
  const insets = useSafeAreaInsets();
  return insets.top + HEADER_CONTENT_HEIGHT;
}
