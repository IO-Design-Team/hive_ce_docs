# Contacts

[![](https://img.shields.io/badge/author-%40Reprevise-blue)](https://github.com/Reprevise)

Store contacts in a `Box<Contact>` and let Hive generate the code that reads and writes each contact and its relationship type.

## Run the sample

Clone the [samples repository](https://github.com/IO-Design-Team/hive_ce_samples) and run these commands from [`contacts/`](https://github.com/IO-Design-Team/hive_ce_samples/tree/master/contacts).

```shell
flutter pub get
dart run build_runner build
flutter run -d chrome
```

Add two contacts, then long-press the first one and confirm deletion. Reload the app and check that the second contact still has the relationship you selected.

## Generate the adapters

Keep `Contact` immutable and use the `Relationship` enum for the relationship field.

[contact.dart](https://raw.githubusercontent.com/IO-Design-Team/hive_ce_samples/master/contacts/lib/contact.dart ':include :type=code')

Declare the types in `lib/hive/hive_adapters.dart` with [`@GenerateAdapters`](/custom-objects/generate_adapters.md). The build command above generates the adapters and the method that registers them. Rerun it when the model changes and keep the generated `hive_adapters.g.yaml` schema in version control.

[hive_adapters.dart](https://raw.githubusercontent.com/IO-Design-Team/hive_ce_samples/master/contacts/lib/hive/hive_adapters.dart ':include :type=code')

## Add and delete contacts

In [`main.dart`](https://github.com/IO-Design-Team/hive_ce_samples/blob/master/contacts/lib/main.dart), call `Hive.registerAdapters()` after `Hive.initFlutter()` and before opening the box. Hive needs the adapters to read existing contacts as the box opens.

When the [form](https://github.com/IO-Design-Team/hive_ce_samples/blob/master/contacts/lib/add_contact.dart) returns a contact, `contacts.add()` assigns it an [auto-incrementing key](/basics/auto_increment.md). A `StreamBuilder` listens to `contacts.watch()` and refreshes the list.

Each row gets its key with `contacts.keyAt(index)`. The key stays the same even if the row moves, so the long-press handler can safely call `contacts.delete(key)` after you confirm.

[main.dart](https://raw.githubusercontent.com/IO-Design-Team/hive_ce_samples/master/contacts/lib/main.dart ':include :type=code')
