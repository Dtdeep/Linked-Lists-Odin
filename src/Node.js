export default class Node {
  #key = null;
  #value = null;
  #next = null;

  constructor(value = null, next = null, key = null) {
    this.#key = key;
    this.#value = value;
    this.#next = next;
  }

  set key(newKey) {
    this.#key = newKey;
  }

  set value(newValue) {
    this.#value = newValue;
  }

  set next(newNext) {
    this.#next = newNext;
  }

  get key() {
    return this.#key;
  }

  get value() {
    return this.#value;
  }

  get next() {
    return this.#next;
  }
}
