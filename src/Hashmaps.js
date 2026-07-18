import LinkedList from "./LinkedList.js";
export default class Hashmap {
  #loadFactor = 0.75;
  #capacity = 16;
  #buckets = [];
  #numberOfNodes = 0;

  hash(key) {
    let hashCode = 0;
    const primeNumber = 31;
    for (let i = 0; i < key.length; i++) {
      hashCode = (primeNumber * hashCode + key.charCodeAt(i)) % this.#capacity;
    }
    return hashCode;
  }

  get capacity() {
    return this.#capacity;
  }

  get buckets() {
    return this.#buckets;
  }

  #doubleBuckets() {
    this.#capacity = this.#capacity * 2;
    for (let i = 0; i < this.#buckets.length; i++) {
      if (this.#buckets[i] == undefined) {
        continue;
      }
      let currentNode = this.#buckets[i].head;
      while (currentNode != null) {
        this.set(currentNode.key, currentNode.value);
        currentNode = currentNode.next;
      }
    }
    //traverse through the entire buckets array, if its undefined continue
    //if it is a linkedList then traverse through the linked list
  }

  set(key, value) {
    const index = this.hash(key);
    if (index < 0 || index >= this.#capacity) {
      throw new Error("Trying to access index out of bounds");
    }

    if (this.#buckets[index] === undefined) {
      const list = new LinkedList();
      list.append(key, value);
      this.#buckets[index] = list;
      this.#numberOfNodes++;
    } else if (this.#buckets[index].hasKey(key)) {
      this.#buckets[index].editValue(key, value);
    } else {
      this.#buckets[index].append(key, value);
      this.#numberOfNodes++;
    }

    const doubleCondition = this.#loadFactor * this.#capacity;
    if (doubleCondition <= this.#numberOfNodes) {
      this.#doubleBuckets();
    }
  }

  get(key) {
    const index = this.hash(key);
    if (this.#buckets[index] == undefined) {
      console.log("not found1cat");
      return null;
    }
    let currentNode = this.#buckets[index].head;

    while (currentNode !== null) {
      if (currentNode.key == key) {
        return currentNode.value;
      }
      currentNode = currentNode.next;
    }
    console.log("not found");
    return null;
  }
}
