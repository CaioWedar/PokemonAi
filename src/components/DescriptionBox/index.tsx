import { Text, View } from "react-native";
import styles from "./styles";

const DescriptionBox = ({ description }: { description: string }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>{description}</Text>
    </View>
  );
};

export default DescriptionBox;
