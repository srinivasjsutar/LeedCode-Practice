//      Graph
/*
          1
      2      2
    3   4  3   4
*/
function TreeNode(val, left = null, right = null) {
  this.val = val;
  this.left = left;
  this.right = right;
}

let root = new TreeNode(1);
root.left = new TreeNode(2);
root.right = new TreeNode(2);

root.left.left = new TreeNode(3);
root.left.right = new TreeNode(4);

root.right.left = new TreeNode(4);
root.right.right = new TreeNode(3);

console.log(isSymmetric(root)); // true

function isSymmetric(root) {
  if (root === null) return true;
  return helper(root.left, root.right);
}

function helper(left, right) {
  if (left === null && right === null) return true;
  if (left === null || right === null || left.val !== right.val) return false;

  return helper(left.left, right.right) && helper(left.right, right.left);
}
