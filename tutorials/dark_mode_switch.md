# Dark Mode Switch

Save a theme preference in Hive so the app opens with the same theme the next time you use it.

## Run the sample

Clone the [samples repository](https://github.com/IO-Design-Team/hive_ce_samples) and run these commands from [`dark_mode_switch/`](https://github.com/IO-Design-Team/hive_ce_samples/tree/master/dark_mode_switch).

```shell
flutter pub get
flutter run -d chrome
```

Turn on dark mode and reload the app. The switch should still be on and the theme should still be dark.

## Read and watch the setting

After `Hive.initFlutter()`, open the `settings` box as a `Box<bool>` before calling `runApp()`. That way the first frame can use the saved value of `darkMode`. If the key is missing, the app starts in light mode.

The switch writes the new value with `put()`. A [`StreamBuilder`](/basics/hive_in_flutter.md) listens for changes with `box.watch()` and reads the setting from the box on each build. This keeps the switch and the theme in sync without a second copy of the setting.

[main.dart](https://raw.githubusercontent.com/IO-Design-Team/hive_ce_samples/master/dark_mode_switch/lib/main.dart ':include :type=code')
