import PokeSplash from "@Assets/images/lottie/poke_splash.json";
import {
  PressStart2P_400Regular,
  useFonts,
} from "@expo-google-fonts/press-start-2p";
import Header from "@Components/Header";
import TabBar from "@Components/TabBar";
import { PokeballTransitionProvider } from "@Providers/pokeballTransition";
import { RecognizedPokemonProvider } from "@Providers/recognizedPokemon";
import { TrainerProvider } from "@Providers/trainer";
import theme from "@Style/theme";
import { Slot } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import LottieView from "lottie-react-native";
import { useEffect, useRef, useState } from "react";
import { StyleSheet, View } from "react-native";

SplashScreen.preventAutoHideAsync();

export default function AppLayout() {
  const [apiLoaded, setApiLoaded] = useState(false);
  const [animationFinished, setAnimationFinished] = useState(false);
  const lottieRef = useRef<LottieView>(null);
  // The pixel font is part of the design system (titles, numbers, logo).
  // If it fails to load we still open the app with the system font.
  const [fontsLoaded, fontError] = useFonts({ PressStart2P_400Regular });
  const fontsReady = fontsLoaded || fontError != null;

  useEffect(() => {
    async function loadPokeData() {
      try {
        lottieRef.current?.play(0, 160);

        // Enforce a 2s minimum splash so it doesn't flash too quickly
        await new Promise((resolve) => setTimeout(resolve, 2000));
      } catch (error) {
        console.error("Failed to load data:", error);
      } finally {
        setApiLoaded(true);
      }
    }

    SplashScreen.hideAsync();
    loadPokeData();
  }, []);

  useEffect(() => {
    if (apiLoaded && lottieRef.current) {
      lottieRef.current.play(420, 495);
    }
  }, [apiLoaded]);

  if (apiLoaded && animationFinished && fontsReady) {
    return (
      <RecognizedPokemonProvider>
        <TrainerProvider>
          <PokeballTransitionProvider>
            <View style={styles.appShell}>
              <Slot />
              <Header />
              <TabBar />
            </View>
          </PokeballTransitionProvider>
        </TrainerProvider>
      </RecognizedPokemonProvider>
    );
  }

  return (
    <View style={styles.container}>
      <LottieView
        ref={lottieRef}
        source={PokeSplash}
        style={styles.lottie}
        loop={!apiLoaded}
        onAnimationFinish={() => {
          if (apiLoaded) {
            setAnimationFinished(true);
          }
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  appShell: {
    flex: 1,
  },
  container: {
    flex: 1,
    backgroundColor: theme.color.brand.red,
    justifyContent: "center",
    alignItems: "center",
  },
  lottie: {
    width: 100,
    height: 100,
  },
});
