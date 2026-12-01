import { FontSize, Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";
import { StyleSheet, Text, View } from "react-native";

type InfoRowProps = {
  label: string;
  value: string;
  valueColor?: string; // e.g. green for a positive result; text colour if not given
};

// One "label ........ value" line, used on the details and stats screens.
export default function InfoRow({ label, value, valueColor }: InfoRowProps) {
  const theme = useTheme();

  return (
    <View style={styles.row}>
      <Text style={[styles.label, { color: theme.muted }]}>{label}</Text>
      <Text style={[styles.value, { color: valueColor ?? theme.text }]}>
        {value}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    justifyContent: "space-between", // label left, value right
    gap: Spacing.md,
  },
  label: { fontSize: FontSize.body },
  // flexShrink lets a long value wrap instead of pushing out of the card
  value: {
    flexShrink: 1,
    textAlign: "right",
    fontSize: FontSize.body,
    fontWeight: "600",
  },
});
