/**
 * Definition for singly-linked list.
 * function ListNode(val, next) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.next = (next===undefined ? null : next)
 * }
 */
/**
 * @param {ListNode} l1
 * @param {ListNode} l2
 * @return {ListNode}
 */
var addTwoNumbers = function (l1, l2) {
    let carry = 0; // initially set carry to 0
    let ans = new ListNode(); // create dummy node to continue the list
    let ansCopy = ans; // create copy of dummy node as it it pointing to head
    while(carry || l1 || l2){ // run loop till any of these 3 has value
        let sum = (l1 ? l1.val : 0) + (l2 ? l2.val : 0) + carry; // sum = l1.val + l2.val + carry
        carry = Math.floor(sum/10); // 12/10 gives 1.2 so 1 is reminder and 2 to add
        let newNode = new ListNode(sum%10); // 12%10 gives 2 so add 2
        ans.next = newNode; // point next of last ans node to new node to extend the list 
        ans = ans.next; // move pointer of ans to next node
        l1 = l1 && l1.next; // move l1 next if exists
        l2 = l2 && l2.next; // move l2 next if exists
    }
    return ansCopy.next; // at this point ansCopy is dummy node and actual lists start from next. so return ansCopy.next 
}