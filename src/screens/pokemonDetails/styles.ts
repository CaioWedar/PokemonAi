import theme from "@Style/theme";
import { StyleSheet } from "react-native";

// Leaves room for the Pokéball transition sprite above the content.
const CONTENT_TOP_OFFSET = 130;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: "column",
    alignItems: "center",
    paddingHorizontal: theme.space[3],
    marginTop: CONTENT_TOP_OFFSET,
  },
  scroll: {
    flex: 1,
    width: "100%",
  },
  scrollContent: {
    width: "100%",
    flexDirection: "column",
    alignItems: "center",
    gap: theme.space[4],
  },
  pokemonSprite: {
    width: 180,
    height: 180,
  },
  typesRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: theme.space[2],
  },
  typeBadge: {
    height: 32,
    width: 100,
  },
  infoPanel: {
    width: "100%",
    backgroundColor: theme.color.surface.base,
    borderWidth: 2,
    borderRadius: theme.radius.xl,
    padding: theme.space[3],
    gap: theme.space[3],
  },
  lockedContent: {
    alignItems: "center",
    gap: theme.space[4],
    paddingHorizontal: theme.space[6],
  },
  lockedTitle: {
    color: theme.color.text.muted,
    ...theme.typography.pixel.display,
  },
  lockedMessage: {
    color: theme.color.text.primary,
    ...theme.typography.system.body,
    textAlign: "center",
  },
  separator: {
    height: 2,
    width: "100%",
    alignSelf: "stretch",
  },
});

export default styles;
