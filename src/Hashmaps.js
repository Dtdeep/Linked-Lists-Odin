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

  #traverseList(currentNode, callbackFunction) {
    while (currentNode != null) {
      const result = callbackFunction(currentNode);
      if (result !== undefined) return result;
      currentNode = currentNode.next;
    }
    return null;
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
      const bucket = this.#buckets[i];
      if (bucket == undefined) {
        continue;
      }
      let currentNode = bucket.head;
      this.#traverseList(currentNode, (node) => {
        this.set(node.key, node.value);
      });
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
    } else if (this.#buckets[index].hasKey(key)) {
      this.#buckets[index].editValue(key, value);
    } else {
      this.#buckets[index].append(key, value);
    }

    const doubleCondition = this.#loadFactor * this.#capacity;
    if (doubleCondition <= this.#numberOfNodes) {
      this.#doubleBuckets();
    }
  }

  get(key) {
    const index = this.hash(key);
    const bucket = this.#buckets[index];
    if (bucket == undefined) return null;

    let currentNode = bucket.head;
    const result = this.#traverseList(currentNode, (node) => {
      if (node.key == key) {
        return node.value;
      }
    });

    if (result === null) return false;
    return result;
  }

  has(key) {
    const hashedKey = this.hash(key);
    const bucket = this.#buckets[hashedKey];
    if (bucket === undefined) return false;
    const found = this.#traverseList(bucket.head, (node) => {
      if (node.key == key) return true;
    });

    if (found == null) return false;
    return found;
  }

  remove(key) {
    const hashedKey = this.hash(key);
    const bucket = this.#buckets[hashedKey];
    const keyExists = bucket.hasKey(key);
    if (bucket === undefined) {
      return false;
    }
    if (keyExists) {
      const indexOfKey = bucket.findIndexOfKey(key);
      bucket.removeAt(indexOfKey);
      return true;
    }
    return false;
  }

  get length() {
    this.#numberOfNodes = 0;
    for (let i = 0; i < this.#buckets.length; i++) {
      const bucket = this.#buckets[i];
      if (bucket == undefined) {
        continue;
      }
      let currentNode = bucket.head;
      this.#traverseList(currentNode, () => {
        this.#numberOfNodes++;
      });
    }
    return this.#numberOfNodes;
  }

  clear() {
    this.#capacity = 16;
    this.#buckets = [];
  }

  keys() {
    const keysArray = [];
    for (let i = 0; i < this.#buckets.length; i++) {
      const bucket = this.#buckets[i];
      if (bucket == undefined) {
        continue;
      }
      let currentNode = bucket.head;
      this.#traverseList(currentNode, (node) => {
        keysArray.push(node.key);
      });
    }
    return keysArray;
  }

  values() {
    const valuesArray = [];
    for (let i = 0; i < this.#buckets.length; i++) {
      const bucket = this.#buckets[i];
      if (bucket == undefined) {
        continue;
      }
      let currentNode = bucket.head;
      this.#traverseList(currentNode, (node) => {
        valuesArray.push(node.value);
      });
    }
    return valuesArray;
  }

  entries() {
    const valuesArray = [];
    for (let i = 0; i < this.#buckets.length; i++) {
      const bucket = this.#buckets[i];
      if (bucket == undefined) {
        continue;
      }
      let currentNode = bucket.head;
      this.#traverseList(currentNode, (node) => {
        const keyValue = [];
        keyValue.push(node.key);
        keyValue.push(node.value);
        valuesArray.push(keyValue);
      });
    }
    return valuesArray;
  }
}
