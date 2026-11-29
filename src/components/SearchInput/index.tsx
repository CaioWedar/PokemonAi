import SearchIcon from "@Components/icons/SearchIcon";
import theme from "@Style/theme";
import { useState } from "react";
import { StyleProp, TextInput, View, ViewStyle } from "react-native";

import styles from "./styles";

type SearchInputProps = {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  style?: StyleProp<ViewStyle>;
};

export default function SearchInput({
  value,
  onChangeText,
  placeholder = "Search by name or number",
  style,
}: SearchInputProps) {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <View style={[styles.container, isFocused && styles.focused, style]}>
      <SearchIcon
        color={isFocused ? theme.color.ink : theme.color.text.muted}
      />
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={theme.color.text.muted}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        autoCapitalize="none"
        autoCorrect={false}
        returnKeyType="search"
        clearButtonMode="while-editing"
        accessibilityLabel={placeholder}
        style={styles.input}
      />
    </View>
  );
}
