# classNames

Pattern: flatten + normalize

Key idea:
- flatten nested arrays
- keep strings and numbers
- for objects, keep truthy keys
- ignore unsupported values

Edge cases:
- deeply nested arrays
- `null` (handled separately since `typeof null === 'object'`)

Note:
- can use `flat(Infinity)` or recursion for flattening
- `Object.entries()` to iterate object
