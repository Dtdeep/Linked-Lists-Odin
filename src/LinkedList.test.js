import LinkedList from "./LinkedList";

function makeList(values = []) {
  const list = new LinkedList();
  values.forEach((value) => list.append(null, value));
  return list;
}

describe.only("Test prepend and append to support node 'key' field", () => {
  let list = "";
  beforeEach(() => {
    list = new LinkedList();
    list.append("cat1", "Mikay");
    list.append("cat2", "Lina");
    list.append("cat3", "Tilapio");
  });

  test("toString method should work properly", () => {
    expect(list.toString()).toBe(
      "( cat1 : Mikay ) -> ( cat2 : Lina ) -> ( cat3 : Tilapio ) -> null",
    );
    list.pop();
    list.pop();
    expect(list.toString()).toBe("( cat3 : Tilapio ) -> null");
  });
  test("1 Test the head should have a key", () => {
    expect(list.head.key).toBe("cat1");
  });
  test("2 method hasKey should work", () => {
    expect(list.hasKey("cat1")).toBe(true);
    expect(list.hasKey("KSJJSJ")).toBe(false);

    expect(list.hasKey("cat3")).toBe(true);
    expect(list.hasKey("cat2")).toBe(true);
  });

  test("3 adding a new head should have the new key", () => {
    list.prepend("cat0", "TIKSS");
    expect(list.head.key).toBe("cat0");
  });

  test("4 the editValue method should work", () => {
    list.editValue("cat1", "Baho Mikat");
    expect(list.head.value).toBe("Baho Mikat");
    expect(list.editValue("BAHOKAT", "miaky")).toBe(undefined);
    list.editValue("cat3", "SIOPAO");
    expect(list.getTailValue()).toBe("SIOPAO");
  });

  test("5 findIndexOfKey should return 0 when the key is in the head", () => {
    expect(list.findIndexOfKey("cat1")).toBe(0);
  });

  test("5 findIndexOfKey should work when the key is in the tail", () => {
    expect(list.findIndexOfKey("cat3")).toBe(2);
  });

  test("5 findIndexOfKey should work when the key wherever in the linkedlist", () => {
    list.append("chiny", "chjingcong");
    list.append("asdfasd", "chjingasdfcong");
    list.append("chinfasdy", "chjingsadfcong");

    expect(list.findIndexOfKey("asdfasd")).toBe(4);
    expect(list.findIndexOfKey("chiny")).toBe(3);
  });
});

describe("Test the prepend values and next in LinkedList", () => {
  const list = new LinkedList();
  const emptyList = new LinkedList();
  const mockPrepend = jest
    .fn()
    .mockImplementationOnce(() => {
      list.prepend(null, "mikay");
      return list.head.value;
    })
    .mockImplementationOnce(() => {
      return list.head.next;
    })
    .mockImplementationOnce(() => {
      list.prepend(null, "chonky");
      return list.head.value;
    })
    .mockImplementationOnce(() => {
      return list.head.next.value;
    });

  const mockHeadTail = jest
    .fn()
    .mockImplementationOnce(() => {
      return emptyList.getHeadValue();
    })
    .mockImplementationOnce(() => {
      return emptyList.getTailValue();
    });

  test("should be able to add a node at the start even when empty", () => {
    expect(mockPrepend()).toBe("mikay");
  });

  test("The new head should reference the old head as its next", () => {
    expect(mockPrepend()).toBe(null);
  });

  test("should be able to add a node at the start even with existing nodes already", () => {
    expect(mockPrepend()).toBe("chonky");
  });

  test("The new head should reference the old head as its next [2]", () => {
    expect(mockPrepend()).toEqual("mikay");
  });

  test("Size should be 2", () => {
    expect(list.size).toBe(2);
  });

  test("There should be a new tail if prepended with only one node ", () => {
    expect(list.getTailValue()).toBe("mikay");
  });

  test("head should return undefined if LinkedList is empty", () => {
    expect(mockHeadTail()).toBe(undefined);
  });

  test("head should return undefined if LinkedList is empty", () => {
    expect(mockHeadTail()).toBe(undefined);
  });
});

describe("Test the append method of the linkedList", () => {
  const list = new LinkedList();

  const mockAppend = jest
    .fn()
    .mockImplementationOnce(() => {
      list.append(null, "Desthiny");
      return list.head.value;
    })
    .mockImplementationOnce(() => {
      list.append(null, "Mikay");
      return list.head.next.value;
    })
    .mockImplementationOnce(() => {
      list.append(null, "Lina");
      return list.head.next.next.value;
    });

  test("Appending in empty list should be placed it the head", () => {
    expect(mockAppend()).toBe("Desthiny");
  });
  test("Appending in existing list should be placed to the end", () => {
    expect(mockAppend()).toBe("Mikay");
  });
  test("Appending in existing list should be placed to the end [2]", () => {
    expect(mockAppend()).toBe("Lina");
  });

  test("size should be 3", () => {
    expect(list.size).toBe(3);
  });

  test("Appending in existing list should be placed to the end [3]", () => {
    expect(list.getTailValue()).toBe("Lina");
  });
});

describe("Testing at and pop", () => {
  const list = new LinkedList();
  const emptyList = new LinkedList();
  const containList = new LinkedList();

  containList.prepend(null, "zero");
  containList.append(null, "one");
  containList.append(null, "two");
  containList.append(null, "one");
  list.prepend(null, "one");
  list.append(null, "two");
  list.append(null, "three");
  list.prepend(null, "zero");
  const mockEdit = jest
    .fn()
    .mockImplementationOnce(() => {
      return list.pop();
    })
    .mockImplementationOnce(() => {
      return emptyList.pop();
    });

  test("the at method should return the correct value", () => {
    expect(list.at(0)).toBe("zero");
  });
  test("the at method should return the correct value", () => {
    expect(list.at(1)).toBe("one");
  });
  test("the at method should return the correct value", () => {
    expect(list.at(2)).toBe("two");
  });
  test("the at method should return the correct value", () => {
    expect(list.at(3)).toBe("three");
  });
  test("If there is no node in the given index, should return undefined", () => {
    expect(list.at(6)).toBe(undefined);
  });

  test("Pop should return the head", () => {
    expect(mockEdit()).toBe("zero");
  });

  test("Pop should delete the head, zero should no longer be the head and now replaced by 1", () => {
    expect(list.head.value).toBe("one");
  });

  test("Popping an empty list should return undefined", () => {
    expect(mockEdit()).toBe(undefined);
  });

  test("contains should return false when value is not in the linkedlist", () => {
    expect(list.contains("mikay")).toBe(false);
  });

  test("contains should return true when value is found in the linkedlist", () => {
    expect(containList.contains("one")).toBe(true);
    expect(containList.contains("two")).toBe(true);
    expect(containList.contains("zero")).toBe(true);
  });

  test("findIndex should return -1 if the value inputted is not inside the list", () => {
    expect(containList.findIndex("four")).toBe(-1);
    expect(containList.findIndex("Mikayyy")).toBe(-1);
  });

  test("findIndex should return the approriate index starting from 0 if the value is found inside the list", () => {
    expect(containList.findIndex("zero")).toBe(0);
    expect(containList.findIndex("one")).toBe(1);
    expect(containList.findIndex("two")).toBe(2);
  });

  test("multiple instance of a value, findIndex should only return the first index of that instance", () => {
    expect(containList.findIndex("one")).toBe(1);
  });
});

describe("Test toString method and deleteAt method", () => {
  const linkedList = new LinkedList();
  const mockToString = jest
    .fn()
    .mockImplementationOnce(() => {
      return linkedList.toString();
    })
    .mockImplementationOnce(() => {
      linkedList.prepend(null, "Mikay");
      return linkedList.toString();
    })
    .mockImplementationOnce(() => {
      linkedList.append(null, "Lina");
      return linkedList.toString();
    })
    .mockImplementationOnce(() => {
      linkedList.append(null, "Chonky");
      return linkedList.toString();
    });

  test("toString an empty list should result to null pointing at null", () => {
    expect(mockToString()).toBe(undefined);
  });

  test("toString to a one node list", () => {
    expect(mockToString()).toBe("( Mikay ) -> null");
  });

  test("toString to a two node list", () => {
    expect(mockToString()).toBe("( Mikay ) -> ( Lina ) -> null");
  });

  test("toString should work on a three node list", () => {
    expect(mockToString()).toBe("( Mikay ) -> ( Lina ) -> ( Chonky ) -> null");
  });
});

describe("deleting and inserting of a node in an existing linked list", () => {
  test("deleting the head makes the next of the head the new head", () => {
    const list = makeList(["zero", "one", "two", "three"]);
    list.removeAt(0);
    expect(list.toString()).toBe("( one ) -> ( two ) -> ( three ) -> null");
    expect(list.size).toBe(3);
  });

  test("deleting the tail should make the previous node pointing to null", () => {
    const list = makeList(["zero", "one", "two", "three"]);
    list.removeAt(list.size - 1);
    expect(list.toString()).toBe("( zero ) -> ( one ) -> ( two ) -> null");
    expect(list.size).toBe(3);
  });

  test("deleting something beyond the size of the linkedList should throw an error", () => {
    const list = makeList(["zero", "one", "two", "three"]);
    expect(() => list.removeAt(20)).toThrow(RangeError);
  });

  test("Should be able to delete any node in the list and should make the previous node connect to the deleted node's next", () => {
    const list = makeList(["zero", "one", "two", "three"]);
    list.removeAt(2);
    expect(list.toString()).toBe("( zero ) -> ( one ) -> ( three ) -> null");
    expect(list.size).toBe(3);
  });
});

//create test for insertAt and make it work!

describe("tests for insertAt", () => {
  let list = "";
  beforeEach(() => {
    list = makeList(["zero", "one", "two", "three"]);
  });

  test("inserting at the start should make node the new head", () => {
    list.insertAt(0, "negative one");
    expect(list.head.value).toBe("negative one");
  });

  test("inserting at the start with multiple nodes should make the first value the head and connect the values together", () => {
    list.insertAt(0, "neg one", "neg two");
    expect(list.head.value).toBe("neg one");
    expect(list.toString()).toBe(
      "( neg one ) -> ( neg two ) -> ( zero ) -> ( one ) -> ( two ) -> ( three ) -> null",
    );
  });

  test("Inserting at the end should make the new inserted node reference to the last node", () => {
    list.insertAt(list.size - 1, "poor");
    expect(list.toString()).toBe(
      "( zero ) -> ( one ) -> ( two ) -> ( poor ) -> ( three ) -> null",
    );
  });

  test("Inserting multiple nodes at the end should make the last new inserted node reference to the tail of the linked list", () => {
    list.insertAt(list.size - 1, "cat", "mikay");
    expect(list.toString()).toBe(
      "( zero ) -> ( one ) -> ( two ) -> ( cat ) -> ( mikay ) -> ( three ) -> null",
    );
    expect(list.size).toBe(6);
  });

  test("Inserting multiple nodes at every part of the linked list should work", () => {
    list.insertAt(2, "baho", "mikay", "cat");
    expect(list.toString()).toBe(
      "( zero ) -> ( one ) -> ( baho ) -> ( mikay ) -> ( cat ) -> ( two ) -> ( three ) -> null",
    );
    expect(list.size).toBe(7);
  });

  test("Inserting at index equal to or greater than the size of the linked list should throw an error", () => {
    expect(() => list.insertAt(4, "legal value")).toThrow(RangeError);
  });
});
