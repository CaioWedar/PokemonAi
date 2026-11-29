import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  // Centered when it fits, scrolls sideways when it does not.
  content: {
    flexGrow: 1,
    justifyContent: "center",
  },
});

export default styles;
