export default class Node {
  #value = null;
  #next = null;

  constructor(value = null, next = null) {
    this.#value = value;
    this.#next = next;
  }

  set value(newValue) {
    this.#value = newValue;
  }

  set next(newNext) {
    this.#next = newNext;
  }

  get value() {
    return this.#value;
  }

  get next() {
    return this.#next;
  }
}

const mikay = new Node("cat", null);
console.log(mikay.value);
