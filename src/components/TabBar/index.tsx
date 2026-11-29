import PokedexTabIcon from "@Components/icons/PokedexTabIcon";
import TrainerIcon from "@Components/icons/TrainerIcon";
import ScanButton from "@Components/ScanButton";
import { usePokeballTransition } from "@Providers/pokeballTransition";
import theme from "@Style/theme";
import { type Href, usePathname, useRouter } from "expo-router";
import { type ComponentType, useCallback } from "react";
import { Pressable, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import styles from "./styles";

type Tab = {
  href: Href;
  pathname: string;
  label: string;
  Icon: ComponentType<{ color?: string }>;
};

const TABS: [Tab, Tab] = [
  { href: "/", pathname: "/", label: "Pokédex", Icon: PokedexTabIcon },
  {
    href: "/trainer",
    pathname: "/trainer",
    label: "Trainer",
    Icon: TrainerIcon,
  },
];

export const TAB_BAR_ROUTES = new Set(TABS.map((tab) => tab.pathname));

function TabButton({
  tab,
  isActive,
  onPress,
}: {
  tab: Tab;
  isActive: boolean;
  onPress: (tab: Tab) => void;
}) {
  const color = isActive ? theme.color.brand.red : theme.color.text.muted;

  return (
    <Pressable
      accessibilityRole="tab"
      accessibilityLabel={tab.label}
      accessibilityState={{ selected: isActive }}
      onPress={() => onPress(tab)}
      style={styles.tab}
    >
      <tab.Icon color={color} />
      <Text style={[styles.tabLabel, isActive && styles.tabLabelActive]}>
        {tab.label}
      </Text>
    </Pressable>
  );
}

/**
 * Bottom navigation: Pokédex · Scan · Trainer. Rendered by the app shell on
 * the tab routes only; Scan opens the camera on top instead of being a tab,
 * so the camera never stays mounted in the background.
 */
export default function TabBar() {
  const pathname = usePathname();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { isTransitioning } = usePokeballTransition();

  const handleTabPress = useCallback(
    (tab: Tab) => {
      if (isTransitioning || tab.pathname === pathname) {
        return;
      }

      router.replace(tab.href);
    },
    [isTransitioning, pathname, router],
  );

  const handleScan = useCallback(() => {
    if (isTransitioning) {
      return;
    }

    router.push("/recognition");
  }, [isTransitioning, router]);

  if (!TAB_BAR_ROUTES.has(pathname)) {
    return null;
  }

  const [pokedexTab, trainerTab] = TABS;

  return (
    <View
      accessibilityRole="tablist"
      style={[styles.container, { paddingBottom: insets.bottom }]}
    >
      <TabButton
        tab={pokedexTab}
        isActive={pathname === pokedexTab.pathname}
        onPress={handleTabPress}
      />
      <View style={styles.scanSlot}>
        <ScanButton onPress={handleScan} style={styles.scanButton} />
      </View>
      <TabButton
        tab={trainerTab}
        isActive={pathname === trainerTab.pathname}
        onPress={handleTabPress}
      />
    </View>
  );
}
