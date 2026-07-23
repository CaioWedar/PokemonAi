import PokeSplash from "@Assets/images/lottie/poke_splash.json";
import Header from "@Components/Header";
import { PokeballTransitionProvider } from "@Providers/pokeballTransition";
import { RecognizedPokemonProvider } from "@Providers/recognizedPokemon";
import { Slot } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import LottieView from "lottie-react-native";
import { useEffect, useRef, useState } from "react";
import { StyleSheet, View } from "react-native";

SplashScreen.preventAutoHideAsync();

export default function AppLayout() {
  const [apiLoaded, setApiLoaded] = useState(false);
  const [animationFinished, setAnimationFinished] = useState(false);
  const [initialPokemons, setInitialPokemons] = useState<any[]>([]);
  const lottieRef = useRef<LottieView>(null);

  useEffect(() => {
    async function loadPokeData() {
      try {
        lottieRef.current?.play(0, 160);

        // Simula um tempo mínimo de 2 segundos de splash para não piscar muito rápido
        await new Promise((resolve) => setTimeout(resolve, 2000));
      } catch (error) {
        console.error("Erro ao carregar dados:", error);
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

  if (apiLoaded && animationFinished) {
    return (
      <RecognizedPokemonProvider>
        <PokeballTransitionProvider>
          <View style={styles.appShell}>
            <Slot />
            <Header />
          </View>
        </PokeballTransitionProvider>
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
    backgroundColor: "red",
    justifyContent: "center",
    alignItems: "center",
  },
  lottie: {
    width: 100,
    height: 100,
  },
});
