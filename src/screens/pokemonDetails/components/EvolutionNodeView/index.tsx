import EvolutionSprite from "@Screens/pokemonDetails/components/EvolutionSprite";
import EvolutionStep from "@Screens/pokemonDetails/components/EvolutionStep";
import { EvolutionNode } from "@Types/evolution";
import { View } from "react-native";

import styles from "./styles";

type EvolutionNodeViewProps = {
  node: EvolutionNode;
  currentPokemonId?: number;
  onPokemonPress: (pokeApiId: number) => void;
  inRow?: boolean;
};

function EvolutionNodeView({
  node,
  currentPokemonId,
  onPokemonPress,
  inRow = false,
}: EvolutionNodeViewProps) {
  const isLinear = node.evolvesTo.length === 1;
  const sprite = (
    <View style={inRow || isLinear ? styles.spriteInRow : undefined}>
      <EvolutionSprite
        id={node.id}
        name={node.name}
        isCurrent={currentPokemonId === node.id}
        onPress={onPokemonPress}
      />
    </View>
  );

  if (node.evolvesTo.length === 0) {
    return sprite;
  }

  if (isLinear) {
    const [child] = node.evolvesTo;

    return (
      <View style={styles.row}>
        {sprite}
        <EvolutionStep method={child.method} />
        <EvolutionNodeView
          node={child}
          currentPokemonId={currentPokemonId}
          onPokemonPress={onPokemonPress}
          inRow
        />
      </View>
    );
  }

  return (
    <View style={styles.split}>
      {sprite}
      <View style={styles.branches}>
        {node.evolvesTo.map((child) => (
          <View key={child.id} style={styles.branch}>
            <EvolutionStep method={child.method} direction="down" />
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
