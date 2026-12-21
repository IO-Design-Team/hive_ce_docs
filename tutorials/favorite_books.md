# Favorite Books

[![](https://img.shields.io/badge/author-%40Reprevise-blue)](https://github.com/Reprevise)

Keep a fixed catalog of books in the app and save only the user's favorites in Hive.

## Run the sample

Clone the [samples repository](https://github.com/IO-Design-Team/hive_ce_samples) and run these commands from [`favorite_books/`](https://github.com/IO-Design-Team/hive_ce_samples/tree/master/favorite_books).

```shell
flutter pub get
flutter run -d chrome
```

Mark the third book as a favorite, then reload the app. Tap the same heart again to remove it.

## Choose a key for each book

After `Hive.initFlutter()`, the app opens `favorite_books` as a `Box<String>`. Each favorite uses the book's catalog index as its key and the title as its value.

If the third book is your only favorite, its key is `2` and its [index in the box](/basics/auto_increment.md) is `0`. Use `put()` and `delete()` with the catalog key. If your catalog can change order, use a stable book ID instead.

A `StreamBuilder` listens to `box.watch()` and rebuilds the list when favorites change. Each row checks `containsKey()` to decide which heart to show.

[main.dart](https://raw.githubusercontent.com/IO-Design-Team/hive_ce_samples/master/favorite_books/lib/main.dart ':include :type=code')
