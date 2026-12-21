# Dark Mode Switch

Save the user's theme preference in Hive and restore it on startup.

## Run the sample

Clone the [samples repository](https://github.com/IO-Design-Team/hive_ce_samples) and run these commands from [`dark_mode_switch/`](https://github.com/IO-Design-Team/hive_ce_samples/tree/master/dark_mode_switch).

```shell
flutter pub get
flutter run -d chrome
```

Turn on dark mode and reload the app to confirm the switch and theme persist.

## Read and watch the setting

After `Hive.initFlutter()`, open the `settings` box as a `Box<bool>` before calling `runApp()`. The first frame uses the saved `darkMode` value or defaults to light mode.

The switch saves each change with `settings.put()`. A [`StreamBuilder`](/basics/hive_in_flutter.md) listens to `settings.watch(key: 'darkMode')` so unrelated settings don't trigger a rebuild.

[main.dart](https://raw.githubusercontent.com/IO-Design-Team/hive_ce_samples/master/dark_mode_switch/lib/main.dart ':include :type=code')
