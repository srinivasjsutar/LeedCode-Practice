// Merging two binary tree

function TreeNode(val, left = null, right = null) {
  this.val = val;
  this.left = left;
  this.right = right;
}

let t1 = new TreeNode(1);
t1.left = new TreeNode(3);
t1.left.left = new TreeNode(5);
t1.right = new TreeNode(2);

let t2 = new TreeNode(2);
t2.right = new TreeNode(3);
t2.left = new TreeNode(1);
t2.left.right = new TreeNode(4);
t2.right.right = new TreeNode(7);

function mergeTree(t1, t2) {
  if (t1 === null && t2 === null) return null;
  if (t1 === null) return t2;
  if (t2 === null) return t1;

  let output = new TreeNode(t1.val + t2.val);

  output.left = mergeTree(t1.left, t2.left);
  output.right = mergeTree(t1.right, t2.right);

  return output;
}
