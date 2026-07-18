import Hashmap from "./Hashmaps.js";

describe("Hashmap hash and set testing", () => {
  let hashmap = "";
  beforeEach(() => {
    hashmap = new Hashmap();
  });
  test("1 .hash method hashes properly", () => {
    expect(hashmap.hash("Mikay")).toBe(7);
  });

  test("2 .hash method hashes very large keys properly", () => {
    expect(
      hashmap.hash("Mikayasuie4inasdfasdfkjhsldkjfheuaiobdvmcasdf"),
    ).toBeLessThanOrEqual(16);
  });

  test("3 .set method should put the node in the proper hashmap index", () => {
    hashmap.set("mikay", "bahoCat ni siya");
    expect(hashmap.buckets[hashmap.hash("mikay")].head.value).toBe(
      "bahoCat ni siya",
    );
    expect(hashmap.buckets[hashmap.hash("mikay")].head.key).toBe("mikay");
  });

  test("4 the set method should replace the value if a node matches the key's input key", () => {
    hashmap.set("mikay", "baho cat ni siya");
    hashmap.set("mikay", "good cat");
    expect(hashmap.buckets[hashmap.hash("mikay")].head.value).toBe("good cat");
  });

  test("5 when there is a collision the node should append", () => {
    hashmap.set("rama", "mikat");
    hashmap.set("sita", "Linaa");
    expect(hashmap.buckets[hashmap.hash("rama")].head.value).toBe("mikat");
    expect(hashmap.buckets[hashmap.hash("rama")].head.next.value).toBe("Linaa");
    expect(hashmap.buckets[hashmap.hash("rama")].toString()).toBe(
      "( rama : mikat ) -> ( sita : Linaa ) -> null",
    );
  });

  test("6 when 12 nodes or more are inputted into the hashmap the bucket capacity doubles for the first time", () => {
    hashmap.set("zero", 0);
    hashmap.set("one", 1);
    hashmap.set("two", 2);
    hashmap.set("three", 3);
    hashmap.set("four", 4);
    hashmap.set("five", 5);
    hashmap.set("six", 6);
    hashmap.set("seven", 7);
    hashmap.set("eight", 8);
    hashmap.set("nine", 9);
    hashmap.set("ten", 10);

    expect(hashmap.buckets.length).toBe(16);
    expect(hashmap.capacity).toBe(16);
    expect(hashmap.buckets[14].head.value).toBe(3);

    hashmap.set("eleven", 11);

    hashmap.set("twelve", 12);
    hashmap.set("?", 12);

    expect(hashmap.capacity).toBe(32);
    expect(hashmap.buckets.length).toBe(32);
    expect(hashmap.buckets[30].head.value).toBe(3);

    expect;
  });
});
