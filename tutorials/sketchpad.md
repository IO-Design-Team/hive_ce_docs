# Sketchpad

Save each stroke as a separate entry in Hive so you can undo the last stroke without rewriting the whole drawing.

## Run the sample

Clone the [samples repository](https://github.com/IO-Design-Team/hive_ce_samples) and run these commands from [`sketchpad/`](https://github.com/IO-Design-Team/hive_ce_samples/tree/master/sketchpad).

```shell
flutter pub get
flutter run -d chrome
```

Draw two strokes in different colors, undo the second one, then reload the app. The first stroke should still be there. Clear the sketch to remove all saved strokes.

## Store a stroke

The [drawing area](https://github.com/IO-Design-Team/hive_ce_samples/blob/master/sketchpad/lib/drawing_area.dart) collects points as you drag. When the stroke ends, `ColoredPath` makes an immutable copy of the points so clearing the drawing area's list won't erase the saved stroke.

[colored_path.dart](https://raw.githubusercontent.com/IO-Design-Team/hive_ce_samples/master/sketchpad/lib/colored_path.dart ':include :type=code')

## Write a binary adapter

The [handwritten adapter](/custom-objects/create_adapter_manually.md) writes the color index, the point count, then each point's `dx` and `dy`. The reader uses the count to reconstruct one `Offset` per coordinate pair.

[colored_path_adapter.dart](https://raw.githubusercontent.com/IO-Design-Team/hive_ce_samples/master/sketchpad/lib/colored_path_adapter.dart ':include :type=code')

## Restore and undo strokes

In [`main.dart`](https://github.com/IO-Design-Team/hive_ce_samples/blob/master/sketchpad/lib/main.dart), register the adapter after `Hive.initFlutter()` and before opening the `sketch` box so Hive can read saved strokes.

[main.dart](https://raw.githubusercontent.com/IO-Design-Team/hive_ce_samples/master/sketchpad/lib/main.dart ':include :type=code')

The [drawing screen](https://github.com/IO-Design-Team/hive_ce_samples/blob/master/sketchpad/lib/drawing_screen.dart) saves each stroke with `paths.add()`. A `StreamBuilder` listens to `paths.watch()` and redraws the strokes from `paths.values`. Undo deletes the last entry and Clear empties the box.
