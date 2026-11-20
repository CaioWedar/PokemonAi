import { Text, View } from "react-native";
import styles from "./styles";

type DescriptionBoxProps = {
  description: string;
};

function DescriptionBox({ description }: DescriptionBoxProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>{description}</Text>
    </View>
  );
}

export default DescriptionBox;
