import DesignSystem from "@Screens/designSystem";
import { Redirect } from "expo-router";

// Dev-only component catalogue: open pokedexai://design-system on the device.
export default function DesignSystemRoute() {
  if (!__DEV__) {
    return <Redirect href="/" />;
  }

  return <DesignSystem />;
}
