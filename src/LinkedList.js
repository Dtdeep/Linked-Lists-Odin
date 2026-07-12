import Node from "../src/Node.js";
export default class LinkedList {
  #head = null;
  #size = 0;
  get head() {
    return this.#head;
  }

  get size() {
    return this.#size;
  }

  get tail() {
    let currentNode = this.#head;
    while (currentNode.next != null) {
      currentNode = currentNode.next;
    }
    return currentNode;
  }

  getHeadValue() {
    return this.#head.value;
  }

  getTailValue() {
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
    const oldHead = this.#head;
    this.#head = oldHead.next;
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
}
