// Reverse a linked list
// how it works : compare to the array the linked stores the address of the next data
// head -> 1 -> 2 -> 3 -> 4 -> 5 null
// they break the list to reverse
// null 1
// 2 -> 3 -> 4 -> 5 null
// reverse output -> 5 -> 4 -> 3 -> 2 -> 1 null

function ListNode(val, head) {
  this.val = val;
  this.head = head;
}

let head = new ListNode(1);
head.next = new ListNode(2);
head.next.next = new ListNode(3);
head.next.next.next = new ListNode(4);
head.next.next.next.next = new ListNode(5);

function reversList(head) {
  let output = null;
  while (head !== null) {
    let temp = head.next;
    head.next = output;
    output = head;
    head = temp;
  }
}
