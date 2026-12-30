# Create adapter manually

> [!WARNING]
> If you feel the need to create a custom `TypeAdapter`, please [create an issue on GitHub](https://github.com/IO-Design-Team/hive_ce/issues) to discuss your use case.

Sometimes it might be necessary to create a custom `TypeAdapter`. You can do that by extending the `TypeAdapter` class. Make sure to specify the generic argument.

If you only need to store a custom field type inside generated adapters (such as `Uri` or immutable collections), consider using a [field converter](/custom-objects/field_converters.md) instead.

> [!WARNING]
> Test your custom `TypeAdapter` thoroughly. If it does not work correctly, it may corrupt your box.

It is very easy to implement a `TypeAdapter`. Keep in mind that `TypeAdapter`s have to be immutable! Here is a simple example of a `TypeAdapter` for `DateTime`:

```dart
class CustomDateTimeAdapter extends TypeAdapter<DateTime> {
  @override
  final typeId = 27;

  @override
  DateTime read(BinaryReader reader) {
    final micros = reader.readInt();
    return DateTime.fromMicrosecondsSinceEpoch(micros);
  }

  @override
  void write(BinaryWriter writer, DateTime obj) {
    writer.writeInt(obj.microsecondsSinceEpoch);
  }
}
```

The `typeId` instance variable assigns the number to be registered to that adapter. It has to be unique between all adapters.
The `read()` method is called when your object has to be read from the disk. Use the `BinaryReader` to read all the properties of your object. In the above sample, it is only an `int` containing `microsecondsSinceEpoch`.  
The `write()` method is the same just for writing the object to the disk.

> [!TIP]
> Make sure, you read properties in the same order you have written them before.

## Use with GenerateAdapters

If you are registering manual `TypeAdapter`s, make sure to reserve the `typeId`s in the `GenerateAdapters` annotation:

```dart
@GenerateAdapters([], reservedTypeIds: {27})
```
