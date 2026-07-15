import Node from "../src/Node.js";

describe("Testing the node's values", () => {
  const node1 = new Node(null, "Mikay", null);
  const nullNode = new Node();

  const editingValue = jest
    .fn(node1.value)
    .mockImplementationOnce(() => node1.value)
    .mockImplementationOnce(() => {
      node1.value = "Baho";
      return node1.value;
    });

  test("should create a node with a value attribute", () => {
    expect(editingValue()).toBe("Mikay");
  });

  test("should be able to edit the node's value attribute's value", () => {
    expect(editingValue()).toBe("Baho");
  });

  test("creating a node without arguments should create a node with null values", () => {
    expect(nullNode.value).toBe(null);
  });
});

describe("Testing the node's next", () => {
  const nullNode2 = new Node();

  const node2 = new Node(null, "Lina", null);
  const node3 = new Node(null, "Chonky", node2);

  const editNext = jest
    .fn()
    .mockImplementationOnce(() => node3.next)
    .mockImplementationOnce(() => {
      node3.next = null;
      return node3.next;
    });

  test("should create a node with next attribute", () => {
    expect(editNext()).toEqual(node2);
  });

  test("Should be able to edit a node's next", () => {
    expect(editNext()).toBe(null);
  });

  test("creating a node without arguments should create a node with null values", () => {
    expect(nullNode2.next).toBe(null);
  });
});

describe("Testing Node's keys", () => {
  let node1 = null;
  beforeEach(() => {
    node1 = new Node("cat1", "mikay", null);
    console.log(node1.key);
  });
  test("already initialized key should be readable", () => {
    expect(node1.key).toBe("cat1");
  });
  test("already initialized key should be changable", () => {
    node1.key = "bahoCat1";
    expect(node1.key).toBe("bahoCat1");
  });
});
