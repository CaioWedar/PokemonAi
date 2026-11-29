import { BackArrow, PokedexLogo } from "@Components/icons";
import { usePokeballTransition } from "@Providers/pokeballTransition";
import theme from "@Style/theme";
import { usePathname, useRouter } from "expo-router";
import { useCallback } from "react";
import { Pressable, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import styles from "./styles";

const HEADER_ROUTES = new Set(["/", "/details", "/trainer"]);

function Header() {
  const pathname = usePathname();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { isTransitioning, startHomeTransition } = usePokeballTransition();
  const showBackButton = pathname === "/details";
  const sideButtonTop = insets.top + theme.space[1];

  const handleBack = useCallback(() => {
    if (isTransitioning) {
      return;
    }

    startHomeTransition(() => {
      if (router.canGoBack()) {
        router.back();
        return;
      }

      router.replace("./");
    });
  }, [isTransitioning, router, startHomeTransition]);

  if (!HEADER_ROUTES.has(pathname)) {
    return null;
  }

  return (
    <View
      pointerEvents="box-none"
      style={[styles.container, { paddingTop: insets.top }]}
    >
      {showBackButton ? (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Go back"
          hitSlop={8}
          onPress={handleBack}
          style={[styles.backButton, { top: sideButtonTop }]}
        >
          <BackArrow color={theme.color.brand.red} />
        </Pressable>
      ) : null}
      <PokedexLogo />
    </View>
  );
}

export default Header;
