# Field converters

Field converters let `@GenerateAdapters` serialize custom field types by converting them to and from an existing Hive-supported type without creating new `typeId`s.

?> Field converters require `hive_ce` 2.26.0+ and `hive_ce_generator` 1.13.0+.

## Creating a converter

Implement `HiveConverter<T, S>` with a `const` constructor, where `T` is the field type and `S` is a non-nullable Hive-supported storage type (`S extends Object`):

```dart
import 'package:hive_ce/hive_ce.dart';

class UriConverter implements HiveConverter<Uri, String> {
  const UriConverter();

  @override
  Uri fromHive(String value) => Uri.parse(value);

  @override
  String toHive(Uri value) => value.toString();
}
```

Pass `const` converter instances to the `converters` parameter of `@GenerateAdapters`:

```dart
import 'package:hive_ce/hive_ce.dart';
import 'bookmark.dart';
import 'uri_converter.dart';

@GenerateAdapters(
  [AdapterSpec<Bookmark>()],
  converters: [UriConverter()],
)
part 'hive_adapters.g.dart';
```

Then run `dart run build_runner build`. Any `Uri` fields on classes in `specs` will be stored as `String` values.

?> The storage type `S` must be non-nullable (`S extends Object`). `null` is reserved for null fields and missing fields when reading older boxes.

## Nullability, defaults, and collections

- Non-nullable converters like `HiveConverter<Uri, String>` automatically pass `null` through on nullable fields (`Uri?`).
- Converted fields work with constructor default values when reading older boxes that do not contain the field.
- Converters work inside `List`, `Set`, `Iterable`, and `Map` (including map keys), as well as nested converted collections like `BuiltMap<String, BuiltMap<String, String>>`.

## Generic converters

For generic types such as immutable collections, declare the converter's type parameters in the same order as the target type:

```dart
class IListConverter<T> implements HiveConverter<IList<T>, List<T>> {
  const IListConverter();

  @override
  IList<T> fromHive(List<T> value) => value.lockUnsafe;

  @override
  List<T> toHive(IList<T> value) => value.unlockView;
}
```

Omit type arguments when registering the converter:

```dart
@GenerateAdapters(
  [AdapterSpec<MyModel>()],
  converters: [IListConverter()],
)
part 'hive_adapters.g.dart';
```

The generator fills in the concrete type arguments for each field, so a single `IListConverter()` handles `IList<String>`, `IList<int>`, and any other element type.

If you register a converter with explicit type arguments (such as `IListConverter<int>()`), it only applies to that specific type.

## Collection converter examples

### fast_immutable_collections

```dart
import 'package:fast_immutable_collections/fast_immutable_collections.dart';
import 'package:hive_ce/hive_ce.dart';

// Safe because Hive creates a new collection on read
class IListConverter<T> implements HiveConverter<IList<T>, List<T>> {
  const IListConverter();

  @override
  IList<T> fromHive(List<T> value) => value.lockUnsafe;

  @override
  List<T> toHive(IList<T> value) => value.unlockView;
}

class ISetConverter<T> implements HiveConverter<ISet<T>, Set<T>> {
  const ISetConverter();

  @override
  ISet<T> fromHive(Set<T> value) => value.lockUnsafe;

  @override
  Set<T> toHive(ISet<T> value) => value.unlockView;
}

class IMapConverter<K, V> implements HiveConverter<IMap<K, V>, Map<K, V>> {
  const IMapConverter();

  @override
  IMap<K, V> fromHive(Map<K, V> value) => value.lockUnsafe;

  @override
  Map<K, V> toHive(IMap<K, V> value) => value.unlockView;
}
```

### built_collection

```dart
import 'package:built_collection/built_collection.dart';
import 'package:hive_ce/hive_ce.dart';

class BuiltListConverter<T> implements HiveConverter<BuiltList<T>, List<T>> {
  const BuiltListConverter();

  @override
  BuiltList<T> fromHive(List<T> value) => value.build();

  @override
  List<T> toHive(BuiltList<T> value) => value.asList();
}

class BuiltSetConverter<T> implements HiveConverter<BuiltSet<T>, Set<T>> {
  const BuiltSetConverter();

  @override
  BuiltSet<T> fromHive(Set<T> value) => value.build();

  @override
  Set<T> toHive(BuiltSet<T> value) => value.asSet();
}

class BuiltMapConverter<K, V>
    implements HiveConverter<BuiltMap<K, V>, Map<K, V>> {
  const BuiltMapConverter();

  @override
  BuiltMap<K, V> fromHive(Map<K, V> value) => value.build();

  @override
  Map<K, V> toHive(BuiltMap<K, V> value) => value.asMap();
}
```

## Generation errors

Code generation fails if:

- Multiple registered converters match the same type
- Converters form a cyclic dependency (for example, `A` converts to `List<B>` and `B` converts to `Map<bool, A>`)
