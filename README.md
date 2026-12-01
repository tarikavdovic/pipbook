# Pipbook

Pipbook is a personal trading journal for forex traders who want to learn from their own decisions. Traders log every trade with its setup, entry, stop loss, take profit, result and a chart screenshot, and review their statistics to see which setups work and which do not.

## Run the project

```
npm install
npx expo start
```

Scan the QR code with Expo Go (SDK 58).

## Features

- [x] List of trades with FlatList, filters, sorting, pull-to-refresh and loading/empty/error states
- [x] Delete a trade with long press
- [x] Trade details component
- [x] Consistent styling with light and dark mode
- [x] Trade details screen
- [x] About screen and not-found screen
- [ ] Add and edit trades with validation
- [ ] Tabs for Trades, Stats and Profile; adding a trade opens as a modal (partly done: Trades and Stats tabs, New trade modal)
- [ ] Chart screenshot from the camera or gallery
- [ ] Settings saved on the device
- [ ] Login and trades stored in Supabase
- [x] Stats: win rate, total R, best pair
- [ ] Android build (APK)

## Screenshots

| Light mode | Dark mode |
| --- | --- |
| ![Home screen in light mode](docs/home-light.png) | ![Home screen in dark mode](docs/home-dark.png) |

### Tabs

| Trades tab | Stats tab |
| --- | --- |
| ![Trades tab](docs/tab-trades.png) | ![Stats tab](docs/tab-stats.png) |
