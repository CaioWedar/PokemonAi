import theme from "@Style/theme";
import {
  StyleProp,
  StyleSheet,
  Text,
  TextProps,
  TextStyle,
} from "react-native";

type PixelTextVariant = keyof typeof theme.typography.pixel;

type PixelTextProps = Omit<TextProps, "style"> & {
  variant?: PixelTextVariant;
  color?: string;
  style?: StyleProp<TextStyle>;
};

export default function PixelText({
  variant = "title",
  color = theme.color.text.primary,
  style,
  children,
  ...rest
}: PixelTextProps) {
  return (
    <Text
      {...rest}
      style={[
        theme.typography.pixel[variant],
        styles.uppercase,
        { color },
        style,
      ]}
    >
      {children}
    </Text>
  );
}

const styles = StyleSheet.create({
  uppercase: { textTransform: "uppercase" },
});
