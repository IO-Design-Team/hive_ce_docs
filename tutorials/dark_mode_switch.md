# Dark Mode Switch

Save the user's theme preference in Hive and restore it on startup.

## Run the sample

Clone the [samples repository](https://github.com/IO-Design-Team/hive_ce_samples) and run these commands from [`dark_mode_switch/`](https://github.com/IO-Design-Team/hive_ce_samples/tree/master/dark_mode_switch).

```shell
flutter pub get
flutter run -d chrome
```

Turn on dark mode and reload the app to confirm the switch and theme persist.

## Generate the adapter

Use [`@GenerateAdapters`](/custom-objects/generate_adapters.md) to generate an adapter for Flutter's `ThemeMode` enum. The generated adapter is checked in. If you change the adapter spec, run `dart run build_runner build` and commit `hive_adapters.g.yaml`.

[hive_adapters.dart](https://raw.githubusercontent.com/IO-Design-Team/hive_ce_samples/master/dark_mode_switch/lib/hive/hive_adapters.dart ':include :type=code')

## Read and watch the setting

After `Hive.initFlutter()`, call `Hive.registerAdapters()` before opening `settings` as a `Box<ThemeMode>`. The app reads the saved theme with `settings.get('themeMode')` and defaults to `ThemeMode.light`.

The switch saves `ThemeMode.dark` or `ThemeMode.light` directly with `settings.put()`. A [`StreamBuilder`](/basics/hive_in_flutter.md) listens to `settings.watch(key: 'themeMode')` so unrelated settings don't trigger a rebuild.

[main.dart](https://raw.githubusercontent.com/IO-Design-Team/hive_ce_samples/master/dark_mode_switch/lib/main.dart ':include :type=code')
