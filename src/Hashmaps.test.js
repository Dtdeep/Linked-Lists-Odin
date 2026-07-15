import Hashmap from "./Hashmaps.js";

describe("Hashmap testing", () => {
  test(".hash method hashes properly", () => {
    const hashmap = new Hashmap();
    expect(hashmap.hash("Mikay")).toBe(7);
  });

  test(".hash method hashes very large keys properly", () => {
    const hashmap = new Hashmap();
    expect(
      hashmap.hash("Mikayasuie4inasdfasdfkjhsldkjfheuaiobdvmcasdf"),
    ).toBeLessThanOrEqual(16);
  });
});
