import { useHeaderOptions } from "@/hooks/use-header-options";
import { Stack } from "expo-router";

// The Stack inside the Stats tab.
export default function StatsLayout() {
  const headerOptions = useHeaderOptions();

  return (
    <Stack screenOptions={headerOptions}>
      <Stack.Screen name="index" options={{ title: "Stats" }} />
    </Stack>
  );
}
