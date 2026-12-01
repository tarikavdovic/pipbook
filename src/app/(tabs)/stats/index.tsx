import EmptyState from "@/components/EmptyState";
import InfoRow from "@/components/InfoRow";
import SummaryRow from "@/components/SummaryRow";
import { FontSize, Radius, Spacing } from "@/constants/theme";
import { fetchTrades } from "@/data/api";
import { useTheme } from "@/hooks/use-theme";
import type { Trade } from "@/types";
import { formatDate, formatR, outcomeColor } from "@/utils/format";
import { Link } from "expo-router";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

type Status = "loading" | "error" | "ready";

export default function StatsScreen() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const [trades, setTrades] = useState<Trade[]>([]);
  const [status, setStatus] = useState<Status>("loading");

  // Load the trades once, the same way as the list screen.
  useEffect(() => {
    let ignore = false; // ignore the result if the screen closes first

    fetchTrades()
      .then((data) => {
        if (!ignore) {
          setTrades(data);
          setStatus("ready");
        }
      })
      .catch(() => {
        if (!ignore) setStatus("error");
      });

    return () => {
      ignore = true;
    };
  }, []);

  if (status === "loading") {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={theme.primary} />
      </View>
    );
  }

  if (status === "error") {
    return (
      <EmptyState title="Could not load stats" message="Please try again later." />
    );
  }

  if (trades.length === 0) {
    return (
      <EmptyState
        title="No stats yet"
        message="Add some trades to see your statistics."
      />
    );
  }

  // Everything below is calculated during render, so it is never out of date.
  const totalR = trades.reduce((sum, t) => sum + t.resultR, 0);
  // Rounded to 2 decimals, e.g. 0.9 instead of 0.8999999.
  const averageR = Math.round((totalR / trades.length) * 100) / 100;

  // Total R for each pair, e.g. { "EUR/USD": 3.5, "GBP/USD": -1 }
  const rByPair: Record<string, number> = {};
  for (const t of trades) {
    rByPair[t.pair] = (rByPair[t.pair] ?? 0) + t.resultR;
  }
  // The pair with the highest total R.
  const bestPair = Object.keys(rByPair).reduce((best, pair) =>
    rByPair[pair] > rByPair[best] ? pair : best
  );

  // The single trade with the highest result.
  const best = trades.reduce((top, t) => (t.resultR > top.resultR ? t : top));

  const cardColors = { backgroundColor: theme.card, borderColor: theme.border };

  return (
    <ScrollView
      contentContainerStyle={[
        styles.container,
        // space so the content is not hidden behind the bottom bar
        { paddingBottom: Spacing.md + insets.bottom },
      ]}
      contentInsetAdjustmentBehavior="automatic"
    >
      {/* Full width on phones, max 600px and centred on wide screens. */}
      <View style={styles.inner}>
        {/* Number of trades, win rate and total R */}
        <SummaryRow trades={trades} />

        <View style={[styles.card, cardColors]}>
          <InfoRow label="Average R per trade" value={formatR(averageR)} />
          <InfoRow
            label="Best pair"
            value={`${bestPair} (${formatR(rByPair[bestPair])})`}
          />
        </View>

        <View style={[styles.card, cardColors]}>
          <Text style={[styles.heading, { color: theme.muted }]}>Best trade</Text>
          <InfoRow
            label={`${best.pair} · ${best.direction.toUpperCase()}`}
            value={formatR(best.resultR)}
            valueColor={outcomeColor(best.outcome, theme)}
          />
          <InfoRow label="Date" value={formatDate(best.date)} />
          <InfoRow label="Setup" value={best.setup} />

          {/* Opens the details in the Trades tab, with the list underneath. */}
          <Link href={`/trade/${best.id}`} asChild>
            <Pressable
              accessibilityRole="link"
              hitSlop={Spacing.sm}
              style={styles.link}
            >
              <Text style={[styles.linkText, { color: theme.primary }]}>
                Open best trade
              </Text>
            </Pressable>
          </Link>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: Spacing.md },
  inner: { width: "100%", maxWidth: 600, alignSelf: "center", gap: Spacing.md },
  center: { flex: 1, alignItems: "center", justifyContent: "center" },
  card: {
    padding: Spacing.md,
    borderRadius: Radius.md,
    borderWidth: 1,
    gap: Spacing.sm,
  },
  heading: { fontSize: FontSize.body },
  link: { minHeight: 44, justifyContent: "center" }, // big enough to tap
  linkText: { fontSize: FontSize.body, fontWeight: "600" },
});
