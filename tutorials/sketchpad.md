# Sketchpad

Save each stroke as a separate entry in Hive so you can undo the last stroke without rewriting the whole drawing.

## Run the sample

Clone the [samples repository](https://github.com/IO-Design-Team/hive_ce_samples) and run these commands from [`sketchpad/`](https://github.com/IO-Design-Team/hive_ce_samples/tree/master/sketchpad).

```shell
flutter pub get
flutter run -d chrome
```

Draw two strokes in different colors, undo the second one, and reload to confirm only the first remains. Clear the sketch to remove all saved strokes.

## Store a stroke

The [drawing area](https://github.com/IO-Design-Team/hive_ce_samples/blob/master/sketchpad/lib/drawing_area.dart) collects points as you drag. When the stroke ends, `ColoredPath` makes an immutable copy of the points so clearing the drawing area's list won't erase the saved stroke.

[colored_path.dart](https://raw.githubusercontent.com/IO-Design-Team/hive_ce_samples/master/sketchpad/lib/colored_path.dart ':include :type=code')

## Generate the adapters

Use [`@GenerateAdapters`](/custom-objects/generate_adapters.md) to generate adapters for `ColoredPath` and Flutter's `Offset` type. You can store the stroke's `Color` directly because `Hive.initFlutter()` registers the built-in `ColorAdapter`.

Generated adapters are checked in. If you change the model, run `dart run build_runner build` and commit `hive_adapters.g.yaml`.

[hive_adapters.dart](https://raw.githubusercontent.com/IO-Design-Team/hive_ce_samples/master/sketchpad/lib/hive/hive_adapters.dart ':include :type=code')

## Restore and undo strokes

In `main.dart`, call `Hive.registerAdapters()` after `Hive.initFlutter()` and before opening the `sketch` box so Hive can read saved strokes.

[main.dart](https://raw.githubusercontent.com/IO-Design-Team/hive_ce_samples/master/sketchpad/lib/main.dart ':include :type=code')

The [drawing screen](https://github.com/IO-Design-Team/hive_ce_samples/blob/master/sketchpad/lib/drawing_screen.dart) saves each stroke with `paths.add()`. A `StreamBuilder` listens to `paths.watch()` and redraws the strokes from `paths.values`. Undo deletes the last entry and Clear empties the box.
