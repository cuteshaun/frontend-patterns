function expect(val) {
  return {
    toBe(other) {
      if (!Object.is(val, other)) {
        throw new Error("Not Equal");
      }
      return true;
    },
    not: {
      toBe(other) {
        if (Object.is(val, other)) {
          throw new Error("Equal");
        }
        return true;
      }
    }
  };
}

expect(3).toBe(3); // true
expect(4).not.toBe(3) // true
