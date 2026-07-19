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

describe("Hashmap other methods testing", () => {
  let hashmap = "";
  beforeEach(() => {
    hashmap = new Hashmap();
    hashmap.set("zero", 0);
    hashmap.set("one", 1);
    hashmap.set("two", 2);
    hashmap.set("three", 3);
    hashmap.set("four", 4);
    hashmap.set("rama", "mikay");
    hashmap.set("sita", "LINAA");
  });
  test("1 get method should return the node's value based on key", () => {
    expect(hashmap.get("zero")).toBe(0);
  });

  test("2 get method should get the proper value even in collissions", () => {
    expect(hashmap.get("rama")).toBe("mikay");
    expect(hashmap.get("sita")).toBe("LINAA");
  });

  test("3 get method should work even when the hashmap's buckets double in size", () => {
    hashmap.set("five", 5);
    hashmap.set("six", 6);
    hashmap.set("seven", 7);
    hashmap.set("eight", 8);
    hashmap.set("ten", 10);
    hashmap.set("nine", 9);
    hashmap.set("eleven", 11);
    hashmap.set("twelve", 12);

    console.log("twelbe", hashmap.hash("nine"));
    console.log(hashmap.buckets[29]);
    // expect(hashmap.get("five")).toBe(5);
    expect(hashmap.get("ten")).toBe(10);
    expect(hashmap.get("eleven")).toBe(11);
    expect(hashmap.get("twelve")).toBe(12);
    expect(hashmap.get("rama")).toBe("mikay");
    expect(hashmap.get("sita")).toBe("LINAA");
    expect(hashmap.get("nine")).toBe(9);
  });

  test("4 get method should return null if it is not in the hashmap", () => {
    expect(hashmap.get("dfasadf")).toBe(null);
    expect(hashmap.get("mikayy")).toBe(null);
  });

  test("5 has method takes a key as an argument and returns true or false based on whether or not the key is in the hash map.", () => {
    expect(hashmap.has("rama")).toBe(true);
  });

  test("6 the has method should return false when the key is not found in the hashmap", () => {
    expect(hashmap.has("miayy")).toBe(false);
  });

  test("7 remove method should delete the entire node", () => {
    expect(hashmap.remove("four")).toBe(true);
    expect(hashmap.get("four")).toBe(false);
  });

  test("8 remove method should return false if key doesnt exist", () => {
    expect(hashmap.remove("fasdfasd")).toBe(false);
  });

  test("9 removing everything should work", () => {
    hashmap.remove("zero");
    hashmap.remove("one");
    hashmap.remove("two");
    hashmap.remove("three");
    hashmap.remove("four");
    hashmap.remove("rama");
    hashmap.remove("sita");

    expect(hashmap.has("zero")).toBe(false);
    expect(hashmap.has("rama")).toBe(false);
  });

  test("10 The length should be correct", () => {
    expect(hashmap.length).toBe(7);
    hashmap.set("aslsdjf", 345345);
    expect(hashmap.length).toBe(8);
    hashmap.remove("three");
    expect(hashmap.length).toBe(7);
  });

  test("11 clear() removes all entries in the map", () => {
    hashmap.set("five", 5);
    hashmap.set("six", 6);
    hashmap.set("seven", 7);
    hashmap.set("eight", 8);
    hashmap.set("ten", 10);
    hashmap.set("nine", 9);
    hashmap.set("eleven", 11);
    hashmap.set("twelve", 12);

    hashmap.clear();
    expect(hashmap.length).toBe(0);
    expect(hashmap.capacity).toBe(16);
    expect(hashmap.buckets.length).toBe(0);
  });

  test("12 keys() should return an array containing all keys in the hashmap", () => {
    expect(hashmap.keys().sort()).toEqual(
      ["zero", "one", "two", "three", "four", "rama", "sita"].sort(),
    );
    hashmap.set("five", 5);
    hashmap.set("six", 6);
    hashmap.set("seven", 7);
    hashmap.set("eight", 8);
    hashmap.set("ten", 10);
    hashmap.set("nine", 9);
    hashmap.set("eleven", 11);
    hashmap.set("twelve", 12);
    expect(hashmap.keys().sort()).toEqual(
      [
        "zero",
        "one",
        "two",
        "three",
        "four",
        "rama",
        "sita",
        "five",
        "six",
        "seven",
        "eight",
        "ten",
        "nine",
        "eleven",
        "twelve",
      ].sort(),
    );
  });

  test("13 values() should return an array containing all the values.", () => {
    expect(hashmap.values().sort()).toEqual(
      [0, 1, 2, 3, 4, "mikay", "LINAA"].sort(),
    );
    hashmap.set("five", 5);
    hashmap.set("six", 6);
    hashmap.set("seven", 7);
    hashmap.set("eight", 8);
    hashmap.set("ten", 10);
    hashmap.set("nine", 9);
    hashmap.set("eleven", 11);
    hashmap.set("twelve", 12);
    expect(hashmap.values().sort()).toEqual(
      [0, 1, 2, 3, 4, "mikay", "LINAA", 5, 6, 7, 8, 10, 9, 11, 12].sort(),
    );

    expect(hashmap.length).toBe(15);
  });

  test("14 entries() returns an array that contains each key, value pair", () => {
    expect(hashmap.entries().sort()).toEqual(
      [
        ["zero", 0],
        ["one", 1],
        ["two", 2],
        ["three", 3],
        ["four", 4],
        ["rama", "mikay"],
        ["sita", "LINAA"],
      ].sort(),
    );

    hashmap.set("five", 5);
    hashmap.set("six", 6);
    hashmap.set("seven", 7);
    hashmap.set("eight", 8);
    hashmap.set("ten", 10);
    hashmap.set("nine", 9);
    hashmap.set("eleven", 11);
    hashmap.set("twelve", 12);
    expect(hashmap.entries().sort()).toEqual(
      [
        ["zero", 0],
        ["one", 1],
        ["two", 2],
        ["three", 3],
        ["four", 4],
        ["rama", "mikay"],
        ["sita", "LINAA"],
        ["five", 5],
        ["six", 6],
        ["seven", 7],
        ["eight", 8],
        ["ten", 10],
        ["nine", 9],
        ["eleven", 11],
        ["twelve", 12],
      ].sort(),
    );
  });

  test("15 entries() returns an array that contains each key, value pair 2", () => {
    const test = new Hashmap();
    test.set("apple", "red");
    test.set("banana", "yellow");
    test.set("carrot", "orange");
    test.set("dog", "brown");
    test.set("elephant", "gray");
    test.set("frog", "green");
    test.set("grape", "purple");
    test.set("hat", "black");
    test.set("ice cream", "white");
    test.set("jacket", "blue");
    test.set("kite", "pink");
    test.set("lion", "golden");
    test.set("apple", "mikayy");
    test.set("banana", "bahoo");
    test.set("ice sdfsdcream", "white");
    expect(test.entries().sort()).toEqual(
      [
        ["apple", "mikayy"],
        ["banana", "bahoo"],
        ["carrot", "orange"],
        ["dog", "brown"],
        ["elephant", "gray"],
        ["frog", "green"],
        ["grape", "purple"],
        ["hat", "black"],
        ["ice cream", "white"],
        ["jacket", "blue"],
        ["kite", "pink"],
        ["lion", "golden"],
        ["ice sdfsdcream", "white"],
      ].sort(),
    );
  });
});
