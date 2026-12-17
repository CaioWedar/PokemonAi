import EvolutionSprite from "@Screens/pokemonDetails/components/EvolutionSprite";
import EvolutionStep from "@Screens/pokemonDetails/components/EvolutionStep";
import { EvolutionNode } from "@Types/evolution";
import { Fragment } from "react";
import { View } from "react-native";

import styles from "./styles";

type EvolutionNodeViewProps = {
  node: EvolutionNode;
  currentPokemonId?: number;
  onPokemonPress: (pokeApiId: number) => void;
  color: string;
};

function collectLinearChain(node: EvolutionNode): EvolutionNode[] {
  const chain = [node];
  let last = node;
  while (last.evolvesTo.length === 1) {
    last = last.evolvesTo[0];
    chain.push(last);
  }
  return chain;
}

function EvolutionNodeView({
  node,
  currentPokemonId,
  onPokemonPress,
  color,
}: EvolutionNodeViewProps) {
  const renderSprite = (item: EvolutionNode) => (
    <EvolutionSprite
      id={item.id}
      name={item.name}
      isCurrent={currentPokemonId === item.id}
      onPress={onPokemonPress}
      color={color}
    />
  );

  const chain = collectLinearChain(node);

  if (chain.length > 1) {
    return (
      <View style={styles.row}>
        {chain.map((item, index) => (
          <Fragment key={item.id}>
            {index > 0 ? (
              <View style={styles.stepSlot}>
                <EvolutionStep method={item.method} color={color} />
              </View>
            ) : null}
            <View style={styles.spriteInRow}>{renderSprite(item)}</View>
          </Fragment>
        ))}
      </View>
    );
  }

  if (node.evolvesTo.length === 0) {
    return renderSprite(node);
  }

  return (
    <View style={styles.split}>
      {renderSprite(node)}
      <View style={styles.branches}>
        {node.evolvesTo.map((child) => (
          <View key={child.id} style={styles.branch}>
            <EvolutionStep
              method={child.method}
              direction="down"
              color={color}
            />
            <EvolutionNodeView
              node={child}
              currentPokemonId={currentPokemonId}
              onPokemonPress={onPokemonPress}
              color={color}
            />
          </View>
        ))}
      </View>
    </View>
  );
}

export default EvolutionNodeView;
