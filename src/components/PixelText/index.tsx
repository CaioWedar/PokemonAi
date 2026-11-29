import theme from "@Style/theme";
import { StyleProp, Text, TextProps, TextStyle } from "react-native";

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
        { color, textTransform: "uppercase" },
        style,
      ]}
    >
      {children}
    </Text>
  );
}
