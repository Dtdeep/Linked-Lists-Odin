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

  append(key, value) {
    if (this.#head == null) {
      this.prepend(key, value);
      return;
    }
    let currentNode = this.#head;
    while (currentNode.next != null) {
      currentNode = currentNode.next;
    }
    currentNode.next = new Node(key, value);
    this.#size++;
  }

  prepend(key, value) {
    const oldHead = this.#head;
    this.#head = new Node(key, value, oldHead);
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
    let message = `( ${currentNode.key} : ${this.getHeadValue()} ) -> `;
    while (currentNode.next != null) {
      currentNode = currentNode.next;

      message += `( ${currentNode.key} : ${currentNode.value} ) -> `;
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

  hasKey(key) {
    let currentNode = this.#head;
    while (currentNode != null) {
      if (currentNode.key === key) return true;
      currentNode = currentNode.next;
    }
    return false;
  }

  findIndexOfKey(key) {
    if (this.head !== undefined && this.head.key == key) {
      return 0;
    }

    let currentNode = this.#head;
    let i = 0;
    while (currentNode.next != null) {
      i++;
      currentNode = currentNode.next;
      if (currentNode.key == key) return i;
    }
    return -1;
  }

  editValue(key, newValue) {
    if (!this.hasKey(key)) return undefined;
    let currentNode = this.#head;
    while (currentNode != null) {
      if (currentNode.key === key) {
        currentNode.value = newValue;
        return;
      }
      currentNode = currentNode.next;
    }
  }
  insertAt(index, ...values) {
    if (index >= this.size) {
      throw new RangeError();
    }
    let currentNode = this.#head;
    let previousNode = "";
    const nodeArray = [];
    for (let i = 0; i < index; i++) {
      if (currentNode == null) {
        throw new RangeError("Out of bounds");
      }
      previousNode = currentNode;
      currentNode = currentNode.next;
    }
    for (let i = 0; i < values.length; i++) {
      const node = new Node(null, values[i]); //neg one, neg two
      nodeArray.push(node);
      this.#size++;
    }
    //currentNode: this.#head;
    //previousNode: ""
    for (let i = 0; i < nodeArray.length; i++) {
      if (currentNode === this.#head && i == 0) {
        this.#head = nodeArray[0];
      }
      if (previousNode && i == 0) {
        previousNode.next = nodeArray[0];
      }
      if (i === nodeArray.length - 1) {
        nodeArray[i].next = currentNode;
        console.log(
          "successfully connected",
          nodeArray[i].value,
          "to",
          currentNode.value,
        );
      } else {
        nodeArray[i].next = nodeArray[i + 1];
      }
    }
  }
}
