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

The [drawing area](https://github.com/IO-Design-Team/hive_ce_samples/blob/master/sketchpad/lib/drawing_area.dart) collects points as you drag. When you lift your finger or release the mouse, it saves an immutable `ColoredPath` containing the palette index and the points.

[colored_path.dart](https://raw.githubusercontent.com/IO-Design-Team/hive_ce_samples/master/sketchpad/lib/colored_path.dart ':include :type=code')

## Write a binary adapter

This sample uses a [handwritten adapter](/custom-objects/create_adapter_manually.md) to control the binary format. It writes the color index, the number of points, then the `dx` and `dy` of each `Offset`. The reader uses the count to read exactly that many coordinate pairs in the same order.

[colored_path_adapter.dart](https://raw.githubusercontent.com/IO-Design-Team/hive_ce_samples/master/sketchpad/lib/colored_path_adapter.dart ':include :type=code')

## Restore and undo strokes

In [`main.dart`](https://github.com/IO-Design-Team/hive_ce_samples/blob/master/sketchpad/lib/main.dart), register the adapter after `Hive.initFlutter()` and before opening the `Box<ColoredPath>`.

[main.dart](https://raw.githubusercontent.com/IO-Design-Team/hive_ce_samples/master/sketchpad/lib/main.dart ':include :type=code')

On the [drawing screen](https://github.com/IO-Design-Team/hive_ce_samples/blob/master/sketchpad/lib/drawing_screen.dart), a `StreamBuilder` listens to `box.watch()` and redraws the saved strokes whenever the box changes. Undo deletes the last entry and Clear empties the box.
