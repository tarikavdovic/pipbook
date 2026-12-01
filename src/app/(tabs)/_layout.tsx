import { useTheme } from "@/hooks/use-theme";
import { NativeTabs } from "expo-router/native-tabs";

// The tab bar at the bottom. NativeTabs uses the real iOS and Android tab bar.
export default function TabsLayout() {
  const theme = useTheme();

  return (
    <NativeTabs
      backgroundColor={theme.card}
      // grey when not selected, blue when selected
      iconColor={{ default: theme.muted, selected: theme.primary }}
      labelStyle={{
        default: { color: theme.muted },
        selected: { color: theme.primary },
      }}
    >
      {/* name = the folder inside (tabs) */}
      <NativeTabs.Trigger name="(trades)">
        <NativeTabs.Trigger.Label>Trades</NativeTabs.Trigger.Label>
        {/* sf = iOS SF Symbol, md = Android Material icon */}
        <NativeTabs.Trigger.Icon sf="list.bullet.rectangle" md="receipt_long" />
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="stats">
        <NativeTabs.Trigger.Label>Stats</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf="chart.bar" md="bar_chart" />
      </NativeTabs.Trigger>
    </NativeTabs>
  );
}
