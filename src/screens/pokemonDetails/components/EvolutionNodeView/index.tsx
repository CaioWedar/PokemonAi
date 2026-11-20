import { ArrowLeft } from "@Components/icons";
import EvolutionSprite from "@Screens/pokemonDetails/components/EvolutionSprite";
import theme from "@Style/theme";
import { EvolutionNode } from "@Types/evolution";
import { View } from "react-native";

import styles from "./styles";

function EvolutionArrow() {
  return (
    <View style={styles.arrow}>
      <ArrowLeft width={18} height={18} color={theme.colors.background.dark} />
    </View>
  );
}

function EvolutionNodeView({
  node,
  currentPokemonId,
  onPokemonPress,
}: {
  node: EvolutionNode;
  currentPokemonId?: number;
  onPokemonPress: (pokeApiId: number) => void;
}) {
  const sprite = (
    <EvolutionSprite
      id={node.id}
      name={node.name}
      isCurrent={currentPokemonId === node.id}
      onPress={onPokemonPress}
    />
  );

  if (node.evolvesTo.length === 0) {
    return sprite;
  }

  if (node.evolvesTo.length === 1) {
    return (
      <View style={styles.row}>
        {sprite}
        <EvolutionArrow />
        <EvolutionNodeView
          node={node.evolvesTo[0]}
          currentPokemonId={currentPokemonId}
          onPokemonPress={onPokemonPress}
        />
      </View>
    );
  }

  return (
    <View style={styles.row}>
      {sprite}
      <View style={styles.branchColumn}>
        {node.evolvesTo.map((child) => (
          <View key={child.id} style={styles.branchRow}>
            <EvolutionNodeView
              node={child}
              currentPokemonId={currentPokemonId}
              onPokemonPress={onPokemonPress}
            />
          </View>
        ))}
      </View>
    </View>
  );
}

export default EvolutionNodeView;
