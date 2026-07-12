import LinkedList from "./LinkedList";

describe("Test the prepend in LinkedList", () => {
  const list = new LinkedList();
  const mockPrepend = jest
    .fn()
    .mockImplementationOnce(() => {
      list.prepend("mikay");
      return list.head.value;
    })
    .mockImplementationOnce(() => {
      return list.head.next;
    })
    .mockImplementationOnce(() => {
      list.prepend("chonky");
      return list.head.value;
    })
    .mockImplementationOnce(() => {
      return list.head.next.value;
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
});

describe("Test the append method of the linkedList", () => {
  const list = new LinkedList();

  const mockAppend = jest
    .fn()
    .mockImplementationOnce(() => {
      list.append("Desthiny");
      return list.head.value;
    })
    .mockImplementationOnce(() => {
      list.append("Mikay");
      return list.head.next.value;
    })
    .mockImplementationOnce(() => {
      list.append("Lina");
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

describe("Testing at, pop, contains, findIndex", () => {
  const list = new LinkedList();
  list.prepend("one");
  list.append("two");
  list.append("three");
  list.prepend("zero");
  const mockEdit = jest.fn().mockImplementationOnce(() => {
    return list.pop();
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
});
