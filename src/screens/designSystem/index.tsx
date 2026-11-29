import Button from "@Components/Button";
import Chip from "@Components/Chip";
import EmptyState from "@Components/EmptyState";
import IconButton from "@Components/IconButton";
import { BackArrow, PokedexLogo } from "@Components/icons";
import MetricTile from "@Components/MetricTile";
import Panel from "@Components/Panel";
import PixelText from "@Components/PixelText";
import ProgressBar from "@Components/ProgressBar";
import SearchInput from "@Components/SearchInput";
import Skeleton from "@Components/Skeleton";
import TypeBadge from "@Components/TypeBadge";
import theme, { PokemonTypeName } from "@Style/theme";
import { ReactNode, useState } from "react";
import { ScrollView, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import styles from "./styles";

type Swatch = { name: string; value: string };

const BRAND_SWATCHES: Swatch[] = [
  { name: "brand/red", value: theme.color.brand.red },
  { name: "brand/red-dark", value: theme.color.brand.redDark },
  { name: "brand/yellow", value: theme.color.brand.yellow },
  { name: "brand/blue", value: theme.color.brand.blue },
  { name: "ink", value: theme.color.ink },
];

const NEUTRAL_SWATCHES: Swatch[] = [
  { name: "surface/base", value: theme.color.surface.base },
  { name: "surface/muted", value: theme.color.surface.muted },
  { name: "surface/selected", value: theme.color.surface.selected },
  { name: "border/subtle", value: theme.color.border.subtle },
  { name: "text/secondary", value: theme.color.text.secondary },
  { name: "text/muted", value: theme.color.text.muted },
];

const STAT_SWATCHES: Swatch[] = Object.entries(theme.color.stat).map(
  ([name, value]) => ({ name: `stat/${name}`, value }),
);

const TYPE_NAMES = Object.keys(theme.color.type) as PokemonTypeName[];
const SPACE_STEPS = Object.entries(theme.space);
const RADIUS_STEPS = Object.entries(theme.radius);
const FILTERS = ["All", "Discovered", "Unknown"] as const;

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <View style={styles.section}>
      <PixelText variant="title" style={styles.sectionTitle}>
        {title}
      </PixelText>
      {children}
    </View>
  );
}

function SwatchRow({ swatches }: { swatches: Swatch[] }) {
  return (
    <View style={styles.row}>
      {swatches.map((swatch) => (
        <View key={swatch.name} style={styles.swatch}>
          <View
            style={[styles.swatchColor, { backgroundColor: swatch.value }]}
          />
          <Text style={[styles.caption, styles.swatchName]}>{swatch.name}</Text>
        </View>
      ))}
    </View>
  );
}

/**
 * Dev-only catalogue of every design-system component, to compare side by
 * side with the Figma file (pages "1 · Foundations" and "2 · Components").
 */
export default function DesignSystem() {
  const insets = useSafeAreaInsets();
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={[
        styles.content,
        {
          paddingTop: insets.top + theme.space[4],
          paddingBottom: insets.bottom + theme.space[8],
        },
      ]}
    >
      <PokedexLogo height={48} />

      <Section title="Color">
        <SwatchRow swatches={BRAND_SWATCHES} />
        <SwatchRow swatches={NEUTRAL_SWATCHES} />
        <SwatchRow swatches={STAT_SWATCHES} />
      </Section>

      <Section title="Typography">
        <PixelText variant="display">Gengar</PixelText>
        <PixelText variant="title">Trainer card</PixelText>
        <PixelText variant="number" color={theme.color.text.muted}>
          #094 · 2/5
        </PixelText>
        <Text style={styles.heading}>System heading 20</Text>
        <Text style={styles.body}>
          System body 16 — descriptions and names.
        </Text>
        <Text style={styles.label}>System label 14</Text>
        <Text style={styles.caption}>System caption 12 — metadata</Text>
      </Section>

      <Section title="Space">
        {SPACE_STEPS.map(([name, value]) => (
          <View key={name} style={styles.spaceRow}>
            <Text style={[styles.caption, styles.spaceLabel]}>
              space/{name} · {value}
            </Text>
            <View style={[styles.spaceBar, { width: value * 4 }]} />
          </View>
        ))}
      </Section>

      <Section title="Radius">
        <View style={styles.row}>
          {RADIUS_STEPS.map(([name, value]) => (
            <View key={name} style={styles.swatch}>
              <View
                style={[
                  styles.radiusBox,
                  { borderRadius: Math.min(value, 22) },
                ]}
              />
              <Text style={[styles.caption, styles.swatchName]}>{name}</Text>
            </View>
          ))}
        </View>
      </Section>

      <Section title="Button">
        <Button title="View details" />
        <Button title="Secondary" variant="secondary" />
        <Button title="Ghost" variant="ghost" />
        <Button title="Large" size="lg" />
        <Button title="Disabled" disabled />
      </Section>

      <Section title="Icon button">
        <View style={styles.row}>
          <IconButton accessibilityLabel="Back">
            <BackArrow width={24} height={24} />
          </IconButton>
          <View style={styles.iconOnDark}>
            <IconButton accessibilityLabel="Close" variant="filled">
              <BackArrow
                width={24}
                height={24}
                color={theme.color.text.inverse}
              />
            </IconButton>
          </View>
        </View>
      </Section>

      <Section title="Chip">
        <View style={styles.row}>
          {FILTERS.map((item) => (
            <Chip
              key={item}
              label={item}
              selected={filter === item}
              onPress={() => setFilter(item)}
            />
          ))}
        </View>
      </Section>

      <Section title="Search input">
        <SearchInput value={search} onChangeText={setSearch} />
      </Section>

      <Section title="Type badge">
        <View style={styles.row}>
          {TYPE_NAMES.map((type) => (
            <TypeBadge key={type} type={type} />
          ))}
        </View>
        <View style={styles.row}>
          <TypeBadge type="ghost" size="sm" />
          <TypeBadge type="poison" size="sm" />
        </View>
      </Section>

      <Section title="Progress bar">
        <ProgressBar progress={0.4} />
        <ProgressBar progress={0.75} size="sm" color={theme.color.stat.good} />
      </Section>

      <Section title="Panel">
        <Panel>
          <PixelText variant="title">Discovered 2/5</PixelText>
          <ProgressBar progress={2 / 5} />
        </Panel>
        <Panel outlineColor={theme.color.type.ghost} dashed>
          <Text style={styles.body}>Your capture · dashed type outline</Text>
        </Panel>
      </Section>

      <Section title="Metric tile">
        <View style={styles.tileRow}>
          <MetricTile label="Height" value="1.5 m" />
          <MetricTile label="Weight" value="40.5 kg" />
          <MetricTile label="Discovered" value="2/5" />
        </View>
      </Section>

      <Section title="Skeleton">
        <View style={styles.skeletonRow}>
          <Skeleton shape="circle" width={56} />
          <View style={styles.skeletonLines}>
            <Skeleton shape="line" width="70%" />
            <Skeleton shape="line" width="40%" />
          </View>
        </View>
        <Skeleton shape="block" height={80} />
      </Section>

      <Section title="Empty state">
        <Panel>
          <EmptyState
            title="Couldn't load"
            body="Couldn't load this Pokémon. Try again."
            actionTitle="Try again"
            onAction={() => {}}
          />
        </Panel>
      </Section>
    </ScrollView>
  );
}
