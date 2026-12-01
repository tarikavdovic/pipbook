/*
  Navigator tree (folders in brackets are groups, they are not part of the address):

  Root Stack (src/app/_layout.tsx)
  ├─ (tabs)  [headerShown: false] — NativeTabs (src/app/(tabs)/_layout.tsx)
  │  ├─ (trades)  Stack: index "My trades" (headerRight: About + Add), trade/[id]
  │  └─ stats     Stack: index "Stats"
  ├─ about
  ├─ new-trade  [presentation: 'modal']
  └─ +not-found
*/
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useHeaderOptions } from "@/hooks/use-header-options";

export default function RootLayout() {
  const headerOptions = useHeaderOptions();

  return (
    <>
      {/* "auto" = dark icons in light mode, light icons in dark mode */}
      <StatusBar style="auto" />
      {/* These options apply to every screen in the root stack. */}
      <Stack screenOptions={headerOptions}>
        {/* The tabs have their own Stacks with headers, so hide this one. */}
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="about" options={{ title: "About" }} />
        {/* A modal slides up over everything, including the tab bar. */}
        <Stack.Screen
          name="new-trade"
          options={{ presentation: "modal", title: "New trade" }}
        />
        <Stack.Screen name="+not-found" />
      </Stack>
    </>
  );
}
