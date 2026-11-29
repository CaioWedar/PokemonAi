import { PokedexLogo } from "@Components/icons";
import { usePathname } from "expo-router";
import { View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import styles, { HEADER_LOGO_HEIGHT } from "./styles";

// Details draws its own colored top bar (with back), so it has no Header.
const HEADER_ROUTES = new Set(["/", "/trainer"]);

function Header() {
  const pathname = usePathname();
  const insets = useSafeAreaInsets();

  if (!HEADER_ROUTES.has(pathname)) {
    return null;
  }

  return (
    <View
      pointerEvents="box-none"
      style={[styles.container, { paddingTop: insets.top }]}
    >
      <PokedexLogo height={HEADER_LOGO_HEIGHT} />
    </View>
  );
}

export default Header;
