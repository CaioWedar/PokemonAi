import theme from "@Style/theme";
import { StyleSheet } from "react-native";

export const HERO_SPRITE_SIZE = 160;

const styles = StyleSheet.create({
  container: {
    width: "100%",
    alignItems: "center",
    paddingHorizontal: theme.space[2],
    paddingBottom: theme.space[5],
    borderBottomLeftRadius: theme.radius.xl * 2,
    borderBottomRightRadius: theme.radius.xl * 2,
    gap: theme.space[1],
  },
  toolbar: {
    width: "100%",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  toolbarSpacer: {
    width: 44,
  },
  sprite: {
    width: HERO_SPRITE_SIZE,
    height: HERO_SPRITE_SIZE,
    marginTop: -theme.space[4],
  },
  number: {
    opacity: 0.85,
  },
  name: {
    textAlign: "center",
    paddingHorizontal: theme.space[4],
  },
  genus: {
    ...theme.typography.system.caption,
    opacity: 0.9,
  },
});

export default styles;
