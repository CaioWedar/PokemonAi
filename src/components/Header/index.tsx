import { BackArrow } from "@Assets/images/icons";
import { usePokeballTransition } from "@Providers/pokeballTransition";
import theme from "@Style/theme";
import { Image } from "expo-image";
import { usePathname, useRouter } from "expo-router";
import { useCallback } from "react";
import { Pressable, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import styles from "./styles";

const HEADER_ROUTES = new Set(["/", "/details"]);
const POKEDEX_HEADER_LOGO = require("@Assets/images/pokedexHeader.png");
const CAMERA_BUTTON_ICON = require("@Assets/images/camera.png");

const Header = () => {
  const pathname = usePathname();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { isTransitioning, startHomeTransition } = usePokeballTransition();
  const showBackButton = pathname === "/details";
  const showCameraButton = pathname === "/";
  const sideButtonTop = insets.top + theme.spacing.sm;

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

  const handleOpenRecognition = useCallback(() => {
    if (isTransitioning) {
      return;
    }

    router.push("/recognition");
  }, [isTransitioning, router]);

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
          accessibilityLabel="Voltar"
          hitSlop={8}
          onPress={handleBack}
          style={[styles.backButton, { top: sideButtonTop }]}
        >
          <BackArrow color={theme.colors.brand.pokedexRed} />
        </Pressable>
      ) : null}
      <Image
        source={POKEDEX_HEADER_LOGO}
        style={styles.logo}
        contentFit="contain"
      />
      {showCameraButton ? (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Abrir reconhecimento"
          hitSlop={8}
          onPress={handleOpenRecognition}
          style={[styles.cameraButton, { top: sideButtonTop }]}
        >
          <Image
            source={CAMERA_BUTTON_ICON}
            style={styles.cameraIcon}
            contentFit="contain"
          />
        </Pressable>
      ) : null}
    </View>
  );
};

export default Header;
