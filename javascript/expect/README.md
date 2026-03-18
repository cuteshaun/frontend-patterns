# expect

Pattern: unit test matcher

Key idea:
- function returns assertion methods
- `toBe` checks equality
- `not` inverts the check
- throw on fail
- use `Object.is`

Edge cases:
- `NaN`
- `0` vs `-0`

Note:
- `Object.is` is used because `===` fails for these cases:
  - `NaN === NaN` → false
  - `0 === -0` → true
