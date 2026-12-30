# Limitations

- Keys must be 32-bit unsigned integers or UTF-8 strings (max 255 bytes).
- Box names must be ASCII strings (max 255 characters). Avoid characters that are illegal in file names (such as `/%&`).
- Supported integers include all values between `-2^53` and `2^53` (use `BigInt` for larger exact integers).
- Objects are not allowed to contain cycles. Hive will not detect them and storing will result in an infinite loop.
