import theme from "@Style/theme";
import { StyleProp, Text, TextProps, TextStyle } from "react-native";

type PixelTextVariant = keyof typeof theme.typography.pixel;

type PixelTextProps = Omit<TextProps, "style"> & {
  /** `display` 16 · `title` 12 · `number` 10 — the Figma `pixel/*` text styles. */
  variant?: PixelTextVariant;
  color?: string;
  style?: StyleProp<TextStyle>;
};

/**
 * Text in the pixel font. Use it only for titles and numbers (`#025`, `2/5`);
 * the content is uppercased because the font has no lowercase accents.
 */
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
