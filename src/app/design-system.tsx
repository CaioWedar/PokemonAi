import DesignSystem from "@Screens/designSystem";
import { Redirect } from "expo-router";

export default function DesignSystemRoute() {
  if (!__DEV__) {
    return <Redirect href="/" />;
  }

  return <DesignSystem />;
}
