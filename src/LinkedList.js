import Node from "../src/Node.js";
export default class LinkedList {
  #head = null;
  #size = 0;
  get head() {
    if (this.#head === null) {
      return undefined;
    }
    return this.#head;
  }

  get size() {
    return this.#size;
  }

  get tail() {
    if (this.head === undefined) return undefined;

    let currentNode = this.#head;
    while (currentNode.next != null) {
      currentNode = currentNode.next;
    }
    return currentNode;
  }

  getHeadValue() {
    if (this.head === undefined) return undefined;
    return this.head.value;
  }

  getTailValue() {
    if (this.head === undefined) return undefined;
    return this.tail.value;
  }

  at(index) {
    let currentNode = this.#head;
    for (let i = 0; i < index; i++) {
      if (currentNode == null) {
        return undefined;
      }
      currentNode = currentNode.next;
    }
    return currentNode.value;
  }

  pop() {
    if (this.head === undefined) {
      return undefined;
    }
    const oldHead = this.#head;
    this.#head = oldHead.next;
    this.#size--;
    return oldHead.value;
  }

  append(value) {
    if (this.#head == null) {
      this.prepend(value);
      return;
    }
    let currentNode = this.#head;
    while (currentNode.next != null) {
      currentNode = currentNode.next;
    }
    currentNode.next = new Node(value);
    this.#size++;
  }

  prepend(value) {
    const oldHead = this.#head;
    this.#head = new Node(value, oldHead);
    this.#size++;
  }

  contains(value) {
    let currentNode = this.#head;
    while (currentNode != null) {
      if (currentNode.value === value) return true;
      currentNode = currentNode.next;
    }
    return false;
  }

  findIndex(value) {
    if (this.head !== undefined && this.head.value == value) {
      return 0;
    }

    let currentNode = this.#head;
    let i = 0;
    while (currentNode.next != null) {
      i++;
      currentNode = currentNode.next;
      if (currentNode.value == value) return i;
    }
    return -1;
  }

  toString() {
    if (this.head === undefined) {
      return undefined;
    }
    let currentNode = this.#head;
    let message = `( ${this.getHeadValue()} ) -> `;
    while (currentNode.next != null) {
      currentNode = currentNode.next;

      message += `( ${currentNode.value} ) -> `;
    }
    return message + "null";
  }

  removeAt(index) {
    if (index === 0) {
      this.pop();
      return;
    }

    let currentNode = this.#head;
    let previousNode = "";
    for (let i = 0; i < index; i++) {
      if (currentNode == null) {
        throw new RangeError("Out of bounds");
      }
      previousNode = currentNode;
      currentNode = currentNode.next;
    }
    previousNode.next = currentNode.next;
    this.#size--;
  }
}
