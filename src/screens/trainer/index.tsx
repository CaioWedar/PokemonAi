import EmptyState from "@Components/EmptyState";
import { TrainerIcon } from "@Components/icons";
import { useTabBarInset } from "@Hooks/useTabBarInset";
import theme from "@Style/theme";
import { View } from "react-native";

import styles from "./styles";

/** Placeholder until the Trainer profile lands (Foundation stage 5). */
export default function Trainer() {
  const tabBarInset = useTabBarInset();

  return (
    <View style={[styles.container, { paddingBottom: tabBarInset }]}>
      <EmptyState
        illustration={<TrainerIcon size={72} color={theme.color.text.muted} />}
        title="Trainer card"
        body="Your profile and recent captures will show up here."
      />
    </View>
  );
}
