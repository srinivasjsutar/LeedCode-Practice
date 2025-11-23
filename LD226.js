// invert Binary tree

function TreeNode(val, left = null, right = null) {
  this.val = val;
  this.left = left;
  this.right = right;
}

let root = new TreeNode(4);

root.left = new TreeNode(2);
root.right = new TreeNode(7);

root.left.left = new TreeNode(1);
root.left.right = new TreeNode(3);

root.right.left = new TreeNode(6);
root.right.right = new TreeNode(9);

var invertTree = function (root) {
  if (root === null) return null;

  let temp = root.left;
  root.left = root.right;
  root.right = temp;

  invertTree(root.left);
  invertTree(root.right);

  return root;
};
