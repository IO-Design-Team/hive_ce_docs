# Favorite Books

[![](https://img.shields.io/badge/author-%40Reprevise-blue)](https://github.com/Reprevise)

Keep a fixed catalog of books in the app and save only the user's favorites in Hive.

## Run the sample

Clone the [samples repository](https://github.com/IO-Design-Team/hive_ce_samples) and run these commands from [`favorite_books/`](https://github.com/IO-Design-Team/hive_ce_samples/tree/master/favorite_books).

```shell
flutter pub get
flutter run -d chrome
```

Tap the heart next to the third book. Reload the app and check that the heart is still red. Tap it again to remove the favorite.

## Choose a key for each book

The app opens `favorite_books` as a `Box<String>` and stores each favorite's title under its catalog index. If the catalog can change order, use a stable book ID instead.

If the third book is your only favorite, its key is `2` and its [index in the box](/basics/auto_increment.md) is `0`. That's why the heart button uses `put()` and `delete()` with the catalog key.

A `StreamBuilder` listens to `favorites.watch()` and rebuilds the list when favorites change. Each row uses `favorites.containsKey(index)` to choose the heart icon.

[main.dart](https://raw.githubusercontent.com/IO-Design-Team/hive_ce_samples/master/favorite_books/lib/main.dart ':include :type=code')
