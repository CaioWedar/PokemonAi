import { Text, TouchableOpacity } from "react-native";
import styles from "./styles";

interface ButtonProps {
  onPress?: () => void;
  title?: string;
  customStyles?: object;
}

const Button = ({ onPress, title, customStyles }: ButtonProps) => {
  return (
    <TouchableOpacity
      style={customStyles || styles.buttonContainer}
      onPress={onPress}
    >
      <Text style={styles.text}>{title}</Text>
    </TouchableOpacity>
  );
};

export default Button;
