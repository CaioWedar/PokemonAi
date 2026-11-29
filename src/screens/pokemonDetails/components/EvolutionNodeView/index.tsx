import EvolutionArrow from "@Components/icons/EvolutionArrow";
import EvolutionSprite from "@Screens/pokemonDetails/components/EvolutionSprite";
import { EvolutionNode } from "@Types/evolution";
import { useState } from "react";
import { type LayoutChangeEvent, View } from "react-native";

import styles from "./styles";

type EvolutionNodeViewProps = {
  node: EvolutionNode;
  currentPokemonId?: number;
  onPokemonPress: (pokeApiId: number) => void;
};

/**
 * Draws one node and everything it evolves into:
 *  - one evolution:  A ➜ B ➜ C
 *  - several (Eevee): A ─┬➜ B
 *                        ├➜ C
 *                        └➜ D
 */
function EvolutionNodeView({
  node,
  currentPokemonId,
  onPokemonPress,
}: EvolutionNodeViewProps) {
  const [lastRowTop, setLastRowTop] = useState<number | null>(null);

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
        <View style={styles.arrowSlot}>
          <EvolutionArrow />
        </View>
        <EvolutionNodeView
          node={node.evolvesTo[0]}
          currentPokemonId={currentPokemonId}
          onPokemonPress={onPokemonPress}
        />
      </View>
    );
  }

  const lastIndex = node.evolvesTo.length - 1;
  const handleLastRowLayout = (event: LayoutChangeEvent) =>
    setLastRowTop(event.nativeEvent.layout.y);

  return (
    <View style={styles.row}>
      {sprite}
      <View style={styles.stub} />
      <View style={styles.branches}>
        {lastRowTop != null ? (
          <View style={[styles.trunk, { height: lastRowTop }]} />
        ) : null}
        {node.evolvesTo.map((child, index) => (
          <View
            key={child.id}
            style={styles.branchRow}
            onLayout={index === lastIndex ? handleLastRowLayout : undefined}
          >
            <View style={styles.branchArrowSlot}>
              <EvolutionArrow />
            </View>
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
