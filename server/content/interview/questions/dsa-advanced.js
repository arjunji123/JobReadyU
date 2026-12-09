// Part 2 of the DSA interview questions: trees, graphs, heaps, dynamic programming, greedy, tries, bit manipulation and design problems.
// All JavaScript and Python solutions were run against the sample inputs shown.
export default [
  {
    "id": "dsa-level-order-traversal",
    "topic": "dsa-essentials",
    "lecture": "trees-bst-heaps",
    "q": "Given a binary tree, return its level-order traversal: the values level by level, from left to right.",
    "level": "easy",
    "kind": "coding",
    "round": "online-test",
    "companies": [
      "amazon",
      "microsoft",
      "meta",
      "adobe",
      "tcs",
      "infosys",
      "cognizant",
      "growth-startup"
    ],
    "mins": 10,
    "short": "Use breadth-first search with a queue. Process the tree one level at a time: take everything currently in the queue (that is exactly one level), record the values, and push the children for the next round. It runs in O(n) time and O(w) space, where w is the widest level.",
    "answer": [
      {
        "t": "p",
        "text": "Depth-first recursion goes deep before it goes wide, so it visits nodes in the wrong order for this problem. You need a structure that hands out nodes **in the order they were discovered**, which is a queue. The only trick is knowing where one level ends and the next begins."
      },
      {
        "t": "p",
        "text": "The clean trick: at the start of each round, everything in the current list belongs to one level. Read it fully, and collect the children into a fresh list for the next round."
      },
      {
        "t": "diagram",
        "kind": "tree",
        "title": "Levels of the example tree",
        "root": {
          "label": "3",
          "sub": "level 0",
          "children": [
            {
              "label": "9",
              "sub": "level 1"
            },
            {
              "label": "20",
              "sub": "level 1",
              "children": [
                {
                  "label": "15",
                  "sub": "level 2"
                },
                {
                  "label": "7",
                  "sub": "level 2"
                }
              ]
            }
          ]
        }
      },
      {
        "t": "codetabs",
        "tabs": [
          {
            "label": "JavaScript",
            "lang": "js",
            "code": "class TreeNode {\n  constructor(val, left = null, right = null) { this.val = val; this.left = left; this.right = right; }\n}\n\nfunction levelOrder(root) {\n  const result = [];\n  let level = root ? [root] : [];\n  while (level.length) {\n    result.push(level.map((n) => n.val));\n    const next = [];\n    for (const n of level) {\n      if (n.left) next.push(n.left);\n      if (n.right) next.push(n.right);\n    }\n    level = next;\n  }\n  return result;\n}\n\nconst root = new TreeNode(3, new TreeNode(9), new TreeNode(20, new TreeNode(15), new TreeNode(7)));\nconsole.log(JSON.stringify(levelOrder(root)));",
            "notes": [
              {
                "line": 7,
                "text": "The current level. An empty tree gives an empty answer."
              },
              {
                "line": 9,
                "text": "Everything in `level` is one row of the answer."
              },
              {
                "line": 12,
                "text": "Children are collected for the next round, left before right."
              }
            ]
          },
          {
            "label": "Python",
            "lang": "python",
            "code": "from collections import deque\nclass TreeNode:\n    def __init__(self, val, left=None, right=None):\n        self.val, self.left, self.right = val, left, right\n\ndef level_order(root):\n    result = []\n    queue = deque([root] if root else [])\n    while queue:\n        level = []\n        for _ in range(len(queue)):  # snapshot of this level's size\n            node = queue.popleft()\n            level.append(node.val)\n            if node.left:\n                queue.append(node.left)\n            if node.right:\n                queue.append(node.right)\n        result.append(level)\n    return result\n\nroot = TreeNode(3, TreeNode(9), TreeNode(20, TreeNode(15), TreeNode(7)))\nprint(level_order(root))"
          },
          {
            "label": "Java",
            "lang": "java",
            "code": "import java.util.*;\n\nclass Solution {\n    static class TreeNode {\n        int val;\n        TreeNode left, right;\n        TreeNode(int val) { this.val = val; }\n        TreeNode(int val, TreeNode left, TreeNode right) { this.val = val; this.left = left; this.right = right; }\n    }\n\n    static List<List<Integer>> levelOrder(TreeNode root) {\n        List<List<Integer>> result = new ArrayList<>();\n        if (root == null) return result;\n        Queue<TreeNode> queue = new LinkedList<>();\n        queue.add(root);\n        while (!queue.isEmpty()) {\n            int size = queue.size(); // nodes on this level\n            List<Integer> level = new ArrayList<>();\n            for (int i = 0; i < size; i++) {\n                TreeNode node = queue.poll();\n                level.add(node.val);\n                if (node.left != null) queue.add(node.left);\n                if (node.right != null) queue.add(node.right);\n            }\n            result.add(level);\n        }\n        return result;\n    }\n\n    public static void main(String[] args) {\n        TreeNode root = new TreeNode(3, new TreeNode(9), new TreeNode(20, new TreeNode(15), new TreeNode(7)));\n        System.out.println(levelOrder(root));\n    }\n}"
          }
        ]
      },
      {
        "t": "callout",
        "kind": "interview",
        "title": "Common follow-up",
        "text": "Zigzag order is the same loop with the row reversed on every second level. For the right-side view, keep only the last value of each level. Ask whether an empty tree should return `[]`, and say that you handle it first."
      }
    ],
    "followups": [
      "How would you print the tree in zigzag order?",
      "How do you get the right-side view of the tree?",
      "Can you do level order with recursion? What is the cost?"
    ],
    "complexity": {
      "time": "O(n)",
      "space": "O(w)"
    },
    "tags": [
      "bfs",
      "binary-tree",
      "queue"
    ]
  },
  {
    "id": "dsa-maximum-depth-binary-tree",
    "topic": "dsa-essentials",
    "lecture": "trees-bst-heaps",
    "q": "Find the maximum depth (height) of a binary tree.",
    "level": "easy",
    "kind": "coding",
    "round": "online-test",
    "companies": [
      "amazon",
      "microsoft",
      "google",
      "adobe",
      "tcs",
      "infosys",
      "wipro",
      "accenture"
    ],
    "mins": 5,
    "short": "The depth of a tree is one plus the larger depth of its two subtrees, and an empty tree has depth 0. That recursive definition is the whole solution: visit each node once, so O(n) time, with O(h) stack space where h is the height.",
    "answer": [
      {
        "t": "p",
        "text": "Trees are recursive by nature: a tree is a root plus two smaller trees. If you can answer the question for the left and right subtrees, you can answer it for the whole tree. This pattern, **solve the children, then combine at the node**, is the base for most tree problems."
      },
      {
        "t": "diagram",
        "kind": "tree",
        "title": "Depth flows up from the leaves",
        "root": {
          "label": "3",
          "sub": "depth = 1 + max(1, 2) = 3",
          "children": [
            {
              "label": "9",
              "sub": "depth 1"
            },
            {
              "label": "20",
              "sub": "depth 2",
              "children": [
                {
                  "label": "15",
                  "sub": "depth 1"
                },
                {
                  "label": "7",
                  "sub": "depth 1"
                }
              ]
            }
          ]
        }
      },
      {
        "t": "codetabs",
        "tabs": [
          {
            "label": "JavaScript",
            "lang": "js",
            "code": "class TreeNode {\n  constructor(val, left = null, right = null) { this.val = val; this.left = left; this.right = right; }\n}\n\nfunction maxDepth(root) {\n  if (!root) return 0;                       // empty tree has depth 0\n  return 1 + Math.max(maxDepth(root.left), maxDepth(root.right));\n}\n\nconst root = new TreeNode(3, new TreeNode(9), new TreeNode(20, new TreeNode(15), new TreeNode(7)));\nconsole.log(maxDepth(root));",
            "notes": [
              {
                "line": 6,
                "text": "Base case. Without it the recursion never stops."
              },
              {
                "line": 7,
                "text": "Count this node, then take the deeper child."
              }
            ]
          },
          {
            "label": "Python",
            "lang": "python",
            "code": "class TreeNode:\n    def __init__(self, val, left=None, right=None):\n        self.val, self.left, self.right = val, left, right\n\ndef max_depth(root):\n    if not root:\n        return 0\n    return 1 + max(max_depth(root.left), max_depth(root.right))\n\nroot = TreeNode(3, TreeNode(9), TreeNode(20, TreeNode(15), TreeNode(7)))\nprint(max_depth(root))"
          },
          {
            "label": "Java",
            "lang": "java",
            "code": "class Solution {\n    static class TreeNode {\n        int val;\n        TreeNode left, right;\n        TreeNode(int val) { this.val = val; }\n        TreeNode(int val, TreeNode left, TreeNode right) { this.val = val; this.left = left; this.right = right; }\n    }\n\n    static int maxDepth(TreeNode root) {\n        if (root == null) return 0;\n        return 1 + Math.max(maxDepth(root.left), maxDepth(root.right));\n    }\n\n    public static void main(String[] args) {\n        TreeNode root = new TreeNode(3, new TreeNode(9), new TreeNode(20, new TreeNode(15), new TreeNode(7)));\n        System.out.println(maxDepth(root));\n    }\n}"
          }
        ]
      },
      {
        "t": "callout",
        "kind": "warn",
        "title": "Stack depth",
        "text": "A skewed tree with 100,000 nodes makes recursive code go 100,000 calls deep and can overflow the stack. Mention that a level-order BFS (count the levels) is the safe alternative, and say that depth counts nodes here, not edges. Confirm which one the interviewer wants."
      }
    ],
    "followups": [
      "How do you find the minimum depth, and what is the trap with one-child nodes?",
      "Write it iteratively using BFS.",
      "How do you check whether a tree is height-balanced?"
    ],
    "complexity": {
      "time": "O(n)",
      "space": "O(h)"
    },
    "tags": [
      "recursion",
      "binary-tree",
      "dfs"
    ]
  },
  {
    "id": "dsa-invert-binary-tree",
    "topic": "dsa-essentials",
    "lecture": "trees-bst-heaps",
    "q": "Invert a binary tree: swap the left and right child of every node.",
    "level": "easy",
    "kind": "coding",
    "round": "technical",
    "companies": [
      "google",
      "amazon",
      "microsoft",
      "apple",
      "adobe",
      "tcs",
      "wipro",
      "growth-startup"
    ],
    "mins": 5,
    "short": "Recurse into both children, then swap them at every node. Each node is touched exactly once, so it is O(n) time and O(h) stack space. You can also do it iteratively with a queue or stack and swap children as you pop each node.",
    "answer": [
      {
        "t": "p",
        "text": "Inversion is a mirror image. If a node has children A and B, the mirror has B and A, and each of A and B must be mirrored too. The order of swap and recursion does not matter, as long as **every node is swapped exactly once**."
      },
      {
        "t": "diagram",
        "kind": "flow",
        "title": "What happens at one node",
        "steps": [
          {
            "label": "node 4",
            "sub": "left = 2, right = 7",
            "tone": "violet"
          },
          {
            "label": "swap children",
            "sub": "left = 7, right = 2",
            "tone": "amber"
          },
          {
            "label": "invert both subtrees",
            "sub": "same rule below",
            "tone": "green"
          }
        ],
        "edges": [
          "",
          ""
        ]
      },
      {
        "t": "codetabs",
        "tabs": [
          {
            "label": "JavaScript",
            "lang": "js",
            "code": "class TreeNode {\n  constructor(val, left = null, right = null) { this.val = val; this.left = left; this.right = right; }\n}\n\nfunction invertTree(root) {\n  if (!root) return null;\n  [root.left, root.right] = [root.right, root.left];  // swap\n  invertTree(root.left);\n  invertTree(root.right);\n  return root;\n}\n\nconst pre = (n) => (n ? [n.val, ...pre(n.left), ...pre(n.right)] : []);\nconst root = new TreeNode(4, new TreeNode(2, new TreeNode(1), new TreeNode(3)), new TreeNode(7, new TreeNode(6), new TreeNode(9)));\nconsole.log(JSON.stringify(pre(invertTree(root))));",
            "notes": [
              {
                "line": 6,
                "text": "An empty subtree is already its own mirror."
              },
              {
                "line": 7,
                "text": "Destructuring swap. No temp variable needed."
              },
              {
                "line": 8,
                "text": "After the swap, both subtrees still need inverting."
              }
            ]
          },
          {
            "label": "Python",
            "lang": "python",
            "code": "class TreeNode:\n    def __init__(self, val, left=None, right=None):\n        self.val, self.left, self.right = val, left, right\n\ndef invert_tree(root):\n    if not root:\n        return None\n    root.left, root.right = root.right, root.left\n    invert_tree(root.left)\n    invert_tree(root.right)\n    return root\n\ndef pre(n):\n    return [n.val] + pre(n.left) + pre(n.right) if n else []\n\nroot = TreeNode(4, TreeNode(2, TreeNode(1), TreeNode(3)), TreeNode(7, TreeNode(6), TreeNode(9)))\nprint(pre(invert_tree(root)))"
          },
          {
            "label": "Java",
            "lang": "java",
            "code": "import java.util.*;\n\nclass Solution {\n    static class TreeNode {\n        int val;\n        TreeNode left, right;\n        TreeNode(int val) { this.val = val; }\n        TreeNode(int val, TreeNode left, TreeNode right) { this.val = val; this.left = left; this.right = right; }\n    }\n\n    static TreeNode invertTree(TreeNode root) {\n        if (root == null) return null;\n        TreeNode tmp = root.left;\n        root.left = root.right;\n        root.right = tmp;\n        invertTree(root.left);\n        invertTree(root.right);\n        return root;\n    }\n\n    static void pre(TreeNode n, List<Integer> out) {\n        if (n == null) return;\n        out.add(n.val);\n        pre(n.left, out);\n        pre(n.right, out);\n    }\n\n    public static void main(String[] args) {\n        TreeNode root = new TreeNode(4, new TreeNode(2, new TreeNode(1), new TreeNode(3)), new TreeNode(7, new TreeNode(6), new TreeNode(9)));\n        List<Integer> out = new ArrayList<>();\n        pre(invertTree(root), out);\n        System.out.println(out);\n    }\n}"
          }
        ]
      },
      {
        "t": "callout",
        "kind": "interview",
        "title": "Keep it calm",
        "text": "This problem is famous for being simple, so the interviewer is checking that you are clean, not clever. State the base case, mention the iterative version with a queue, and test on a tree with one child and on an empty tree."
      }
    ],
    "followups": [
      "Write the iterative version.",
      "How do you check if two trees are mirror images of each other (symmetric tree)?",
      "Does the swap-then-recurse order change the answer?"
    ],
    "complexity": {
      "time": "O(n)",
      "space": "O(h)"
    },
    "tags": [
      "recursion",
      "binary-tree"
    ]
  },
  {
    "id": "dsa-diameter-binary-tree",
    "topic": "dsa-essentials",
    "lecture": "trees-bst-heaps",
    "q": "Find the diameter of a binary tree: the length of the longest path between any two nodes.",
    "level": "easy",
    "kind": "coding",
    "round": "technical",
    "companies": [
      "meta",
      "amazon",
      "google",
      "microsoft",
      "flipkart",
      "uber",
      "adobe",
      "growth-startup"
    ],
    "mins": 12,
    "short": "The longest path through a node is its left height plus its right height. Compute heights bottom-up in one DFS, and at each node update a global best with leftHeight + rightHeight. The path does not have to pass through the root. This is O(n) time and O(h) space.",
    "answer": [
      {
        "t": "p",
        "text": "The naive idea calls the height function at every node, which gives O(n squared) on a skewed tree. The fix is to compute the answer **while** computing heights: the DFS returns the height, and as a side effect records the best path seen so far."
      },
      {
        "t": "diagram",
        "kind": "tree",
        "title": "Tree 1, 2, 3, 4, 5: the longest path is 4 - 2 - 1 - 3",
        "root": {
          "label": "1",
          "sub": "left 2 + right 1 = 3",
          "children": [
            {
              "label": "2",
              "sub": "left 1 + right 1 = 2",
              "children": [
                {
                  "label": "4",
                  "sub": "height 1"
                },
                {
                  "label": "5",
                  "sub": "height 1"
                }
              ]
            },
            {
              "label": "3",
              "sub": "height 1"
            }
          ]
        }
      },
      {
        "t": "codetabs",
        "tabs": [
          {
            "label": "JavaScript",
            "lang": "js",
            "code": "class TreeNode {\n  constructor(val, left = null, right = null) { this.val = val; this.left = left; this.right = right; }\n}\n\nfunction diameterOfBinaryTree(root) {\n  let best = 0;\n  function height(node) {\n    if (!node) return 0;\n    const l = height(node.left);\n    const r = height(node.right);\n    best = Math.max(best, l + r);       // path bending at this node\n    return 1 + Math.max(l, r);          // height reported upward\n  }\n  height(root);\n  return best;\n}\n\nconst root = new TreeNode(1, new TreeNode(2, new TreeNode(4), new TreeNode(5)), new TreeNode(3));\nconsole.log(diameterOfBinaryTree(root));",
            "notes": [
              {
                "line": 6,
                "text": "Shared answer, updated by every node."
              },
              {
                "line": 11,
                "text": "A path that turns at this node uses both subtrees. Counted in edges."
              },
              {
                "line": 12,
                "text": "A parent can only extend one side, so return the taller one."
              }
            ]
          },
          {
            "label": "Python",
            "lang": "python",
            "code": "class TreeNode:\n    def __init__(self, val, left=None, right=None):\n        self.val, self.left, self.right = val, left, right\n\ndef diameter_of_binary_tree(root):\n    best = 0\n\n    def height(node):\n        nonlocal best\n        if not node:\n            return 0\n        l, r = height(node.left), height(node.right)\n        best = max(best, l + r)\n        return 1 + max(l, r)\n\n    height(root)\n    return best\n\nroot = TreeNode(1, TreeNode(2, TreeNode(4), TreeNode(5)), TreeNode(3))\nprint(diameter_of_binary_tree(root))"
          },
          {
            "label": "Java",
            "lang": "java",
            "code": "class Solution {\n    static class TreeNode {\n        int val;\n        TreeNode left, right;\n        TreeNode(int val) { this.val = val; }\n        TreeNode(int val, TreeNode left, TreeNode right) { this.val = val; this.left = left; this.right = right; }\n    }\n\n    static int best;\n\n    static int height(TreeNode node) {\n        if (node == null) return 0;\n        int l = height(node.left), r = height(node.right);\n        best = Math.max(best, l + r);\n        return 1 + Math.max(l, r);\n    }\n\n    static int diameterOfBinaryTree(TreeNode root) {\n        best = 0;\n        height(root);\n        return best;\n    }\n\n    public static void main(String[] args) {\n        TreeNode root = new TreeNode(1, new TreeNode(2, new TreeNode(4), new TreeNode(5)), new TreeNode(3));\n        System.out.println(diameterOfBinaryTree(root));\n    }\n}"
          }
        ]
      },
      {
        "t": "callout",
        "kind": "mistake",
        "title": "Common slip",
        "text": "Do not assume the longest path goes through the root. In a tree with a huge left subtree, the best path can sit entirely inside it. Also clarify whether length is counted in edges (the usual choice) or nodes."
      }
    ],
    "followups": [
      "How would you also return the actual path, not just its length?",
      "How does this change for the maximum path sum between any two nodes?",
      "What is the complexity of the version that calls height at every node?"
    ],
    "complexity": {
      "time": "O(n)",
      "space": "O(h)"
    },
    "tags": [
      "binary-tree",
      "dfs",
      "recursion"
    ]
  },
  {
    "id": "dsa-validate-bst",
    "topic": "dsa-essentials",
    "lecture": "trees-bst-heaps",
    "q": "Given a binary tree, check whether it is a valid binary search tree.",
    "level": "medium",
    "kind": "coding",
    "round": "technical",
    "companies": [
      "amazon",
      "microsoft",
      "meta",
      "google",
      "adobe",
      "flipkart",
      "phonepe",
      "tcs"
    ],
    "mins": 12,
    "short": "Passing a node its allowed range is the clean way. Start with (-infinity, +infinity); going left shrinks the upper bound to the parent value, going right raises the lower bound. Every node must fall strictly inside its range. An inorder traversal that is strictly increasing also works. Both are O(n).",
    "answer": [
      {
        "t": "p",
        "text": "The tempting check, \"left child is smaller and right child is bigger\", is **wrong**. A BST needs every node in the left subtree to be smaller than the root, not just the direct child. So each node carries limits inherited from all of its ancestors."
      },
      {
        "t": "diagram",
        "kind": "tree",
        "title": "Invalid: 3 sits in the right subtree of 5 but is smaller than 5",
        "root": {
          "label": "5",
          "sub": "range (-inf, +inf)",
          "children": [
            {
              "label": "1",
              "sub": "range (-inf, 5)"
            },
            {
              "label": "4",
              "sub": "range (5, +inf)",
              "children": [
                {
                  "label": "3",
                  "sub": "fails: 3 is not above 5",
                  "tone": "red"
                },
                {
                  "label": "6"
                }
              ]
            }
          ]
        }
      },
      {
        "t": "codetabs",
        "tabs": [
          {
            "label": "JavaScript",
            "lang": "js",
            "code": "class TreeNode {\n  constructor(val, left = null, right = null) { this.val = val; this.left = left; this.right = right; }\n}\n\nfunction isValidBST(node, low = -Infinity, high = Infinity) {\n  if (!node) return true;\n  if (node.val <= low || node.val >= high) return false;   // strict: no duplicates\n  return isValidBST(node.left, low, node.val) &&\n         isValidBST(node.right, node.val, high);\n}\n\nconst bad = new TreeNode(5, new TreeNode(1), new TreeNode(4, new TreeNode(3), new TreeNode(6)));\nconst good = new TreeNode(2, new TreeNode(1), new TreeNode(3));\nconsole.log(isValidBST(bad), isValidBST(good));",
            "notes": [
              {
                "line": 5,
                "text": "The root has no limits yet."
              },
              {
                "line": 7,
                "text": "Must be strictly inside the range inherited from all ancestors."
              },
              {
                "line": 8,
                "text": "Going left, the parent becomes the new upper bound."
              },
              {
                "line": 9,
                "text": "Going right, the parent becomes the new lower bound."
              }
            ]
          },
          {
            "label": "Python",
            "lang": "python",
            "code": "class TreeNode:\n    def __init__(self, val, left=None, right=None):\n        self.val, self.left, self.right = val, left, right\n\ndef is_valid_bst(node, low=float('-inf'), high=float('inf')):\n    if not node:\n        return True\n    if node.val <= low or node.val >= high:\n        return False\n    return is_valid_bst(node.left, low, node.val) and is_valid_bst(node.right, node.val, high)\n\nbad = TreeNode(5, TreeNode(1), TreeNode(4, TreeNode(3), TreeNode(6)))\ngood = TreeNode(2, TreeNode(1), TreeNode(3))\nprint(is_valid_bst(bad), is_valid_bst(good))"
          },
          {
            "label": "Java",
            "lang": "java",
            "code": "class Solution {\n    static class TreeNode {\n        int val;\n        TreeNode left, right;\n        TreeNode(int val) { this.val = val; }\n        TreeNode(int val, TreeNode left, TreeNode right) { this.val = val; this.left = left; this.right = right; }\n    }\n\n    static boolean isValidBST(TreeNode node, long low, long high) {\n        if (node == null) return true;\n        if (node.val <= low || node.val >= high) return false;\n        return isValidBST(node.left, low, node.val) && isValidBST(node.right, node.val, high);\n    }\n\n    public static void main(String[] args) {\n        TreeNode bad = new TreeNode(5, new TreeNode(1), new TreeNode(4, new TreeNode(3), new TreeNode(6)));\n        TreeNode good = new TreeNode(2, new TreeNode(1), new TreeNode(3));\n        System.out.println(isValidBST(bad, Long.MIN_VALUE, Long.MAX_VALUE) + \" \" + isValidBST(good, Long.MIN_VALUE, Long.MAX_VALUE));\n    }\n}"
          }
        ]
      },
      {
        "t": "callout",
        "kind": "warn",
        "title": "Edge cases that fail people",
        "text": "A node with value Integer.MIN_VALUE breaks an int-based bound in Java, so use long (or null bounds). Ask whether duplicates are allowed. The inorder version is also short: traverse inorder and check that each value is greater than the previous one."
      }
    ],
    "followups": [
      "Solve it with an inorder traversal and a single previous variable.",
      "How do you find the kth smallest element in a BST?",
      "What if duplicates are allowed on the left side?"
    ],
    "complexity": {
      "time": "O(n)",
      "space": "O(h)"
    },
    "tags": [
      "bst",
      "recursion",
      "binary-tree"
    ]
  },
  {
    "id": "dsa-lowest-common-ancestor",
    "topic": "dsa-essentials",
    "lecture": "trees-bst-heaps",
    "q": "Find the lowest common ancestor (LCA) of two nodes in a binary tree. How is it simpler for a BST?",
    "level": "medium",
    "kind": "coding",
    "round": "technical",
    "companies": [
      "amazon",
      "meta",
      "microsoft",
      "google",
      "uber",
      "flipkart",
      "atlassian",
      "adobe"
    ],
    "mins": 12,
    "short": "Recurse from the root. If the current node is null or equals p or q, return it. Otherwise search both subtrees: if both return something, this node is the LCA; if only one does, pass that result up. In a BST you just walk down, going left or right by comparing values, in O(h) time.",
    "answer": [
      {
        "t": "p",
        "text": "Think of the recursion as a message passing up the tree: \"I found p\" or \"I found q\". The first node that receives a message from **both** sides is the lowest node that has p and q below it, which is exactly the LCA. A node can also be an ancestor of itself, so if you meet p, you may stop early."
      },
      {
        "t": "diagram",
        "kind": "tree",
        "title": "LCA of 5 and 1 is 3. LCA of 5 and 4 is 5 itself",
        "root": {
          "label": "3",
          "sub": "gets both: LCA",
          "tone": "green",
          "children": [
            {
              "label": "5",
              "sub": "found p",
              "tone": "amber",
              "children": [
                {
                  "label": "6"
                },
                {
                  "label": "2",
                  "children": [
                    {
                      "label": "7"
                    },
                    {
                      "label": "4"
                    }
                  ]
                }
              ]
            },
            {
              "label": "1",
              "sub": "found q",
              "tone": "amber",
              "children": [
                {
                  "label": "0"
                },
                {
                  "label": "8"
                }
              ]
            }
          ]
        }
      },
      {
        "t": "codetabs",
        "tabs": [
          {
            "label": "JavaScript",
            "lang": "js",
            "code": "class TreeNode {\n  constructor(val, left = null, right = null) { this.val = val; this.left = left; this.right = right; }\n}\n\nfunction lowestCommonAncestor(root, p, q) {\n  if (!root || root === p || root === q) return root;\n  const left = lowestCommonAncestor(root.left, p, q);\n  const right = lowestCommonAncestor(root.right, p, q);\n  if (left && right) return root;   // p and q are on different sides\n  return left || right;             // both are on one side, or not found\n}\n\n// BST version: no recursion into both sides is needed\nfunction lcaBST(root, p, q) {\n  while (root) {\n    if (p.val < root.val && q.val < root.val) root = root.left;\n    else if (p.val > root.val && q.val > root.val) root = root.right;\n    else return root;\n  }\n  return null;\n}\n\nconst n7 = new TreeNode(7), n4 = new TreeNode(4), n2 = new TreeNode(2, n7, n4);\nconst n5 = new TreeNode(5, new TreeNode(6), n2);\nconst n1 = new TreeNode(1, new TreeNode(0), new TreeNode(8));\nconst root = new TreeNode(3, n5, n1);\nconsole.log(lowestCommonAncestor(root, n5, n1).val, lowestCommonAncestor(root, n5, n4).val);\n\nconst bst = new TreeNode(6, new TreeNode(2, new TreeNode(0), new TreeNode(4)), new TreeNode(8));\nconsole.log(lcaBST(bst, bst.left, bst.right).val);",
            "notes": [
              {
                "line": 6,
                "text": "Found one target. Return it. If the other lies below, this is the answer."
              },
              {
                "line": 9,
                "text": "Targets were found on both sides, so this node is the lowest split point."
              },
              {
                "line": 10,
                "text": "Pass up whichever side found something."
              },
              {
                "line": 16,
                "text": "BST shortcut: if both values are smaller, the LCA is in the left subtree."
              }
            ]
          },
          {
            "label": "Python",
            "lang": "python",
            "code": "class TreeNode:\n    def __init__(self, val, left=None, right=None):\n        self.val, self.left, self.right = val, left, right\n\ndef lowest_common_ancestor(root, p, q):\n    if not root or root is p or root is q:\n        return root\n    left = lowest_common_ancestor(root.left, p, q)\n    right = lowest_common_ancestor(root.right, p, q)\n    if left and right:\n        return root\n    return left or right\n\ndef lca_bst(root, p, q):\n    while root:\n        if p.val < root.val and q.val < root.val:\n            root = root.left\n        elif p.val > root.val and q.val > root.val:\n            root = root.right\n        else:\n            return root\n    return None\n\nn7, n4 = TreeNode(7), TreeNode(4)\nn2 = TreeNode(2, n7, n4)\nn5 = TreeNode(5, TreeNode(6), n2)\nn1 = TreeNode(1, TreeNode(0), TreeNode(8))\nroot = TreeNode(3, n5, n1)\nprint(lowest_common_ancestor(root, n5, n1).val, lowest_common_ancestor(root, n5, n4).val)\n\nbst = TreeNode(6, TreeNode(2, TreeNode(0), TreeNode(4)), TreeNode(8))\nprint(lca_bst(bst, bst.left, bst.right).val)"
          },
          {
            "label": "Java",
            "lang": "java",
            "code": "class Solution {\n    static class TreeNode {\n        int val;\n        TreeNode left, right;\n        TreeNode(int val) { this.val = val; }\n        TreeNode(int val, TreeNode left, TreeNode right) { this.val = val; this.left = left; this.right = right; }\n    }\n\n    static TreeNode lowestCommonAncestor(TreeNode root, TreeNode p, TreeNode q) {\n        if (root == null || root == p || root == q) return root;\n        TreeNode left = lowestCommonAncestor(root.left, p, q);\n        TreeNode right = lowestCommonAncestor(root.right, p, q);\n        if (left != null && right != null) return root;\n        return left != null ? left : right;\n    }\n\n    static TreeNode lcaBST(TreeNode root, TreeNode p, TreeNode q) {\n        while (root != null) {\n            if (p.val < root.val && q.val < root.val) root = root.left;\n            else if (p.val > root.val && q.val > root.val) root = root.right;\n            else return root;\n        }\n        return null;\n    }\n\n    public static void main(String[] args) {\n        TreeNode n7 = new TreeNode(7), n4 = new TreeNode(4);\n        TreeNode n2 = new TreeNode(2, n7, n4);\n        TreeNode n5 = new TreeNode(5, new TreeNode(6), n2);\n        TreeNode n1 = new TreeNode(1, new TreeNode(0), new TreeNode(8));\n        TreeNode root = new TreeNode(3, n5, n1);\n        System.out.println(lowestCommonAncestor(root, n5, n1).val + \" \" + lowestCommonAncestor(root, n5, n4).val);\n\n        TreeNode bst = new TreeNode(6, new TreeNode(2, new TreeNode(0), new TreeNode(4)), new TreeNode(8));\n        System.out.println(lcaBST(bst, bst.left, bst.right).val);\n    }\n}"
          }
        ]
      },
      {
        "t": "callout",
        "kind": "interview",
        "title": "Say this assumption out loud",
        "text": "The recursive solution assumes both nodes exist in the tree. If they might be missing, you need to confirm that both were really found (for example with a counter), otherwise you can return a wrong ancestor. Also ask whether nodes have parent pointers, which turns the problem into finding the intersection of two linked lists."
      }
    ],
    "followups": [
      "What changes if p or q may not exist in the tree?",
      "How do you solve it if every node has a parent pointer?",
      "Why is the BST version O(h) while the general one is O(n)?"
    ],
    "complexity": {
      "time": "O(n)",
      "space": "O(h)"
    },
    "tags": [
      "binary-tree",
      "bst",
      "recursion"
    ]
  },
  {
    "id": "dsa-kth-smallest-bst",
    "topic": "dsa-essentials",
    "lecture": "trees-bst-heaps",
    "q": "Find the kth smallest element in a binary search tree.",
    "level": "medium",
    "kind": "coding",
    "round": "technical",
    "companies": [
      "amazon",
      "microsoft",
      "google",
      "meta",
      "uber",
      "flipkart",
      "adobe",
      "infosys"
    ],
    "mins": 10,
    "short": "An inorder traversal of a BST visits values in sorted order. Do the traversal iteratively with a stack and stop as soon as you pop the kth node. That is O(h + k) time and O(h) space, with no need to collect all the values.",
    "answer": [
      {
        "t": "p",
        "text": "Sorting all values costs O(n log n) and ignores the BST property. Since **left subtree < node < right subtree**, going left as far as possible and then visiting nodes in order gives ascending values for free. Using an explicit stack lets you stop early instead of walking the whole tree."
      },
      {
        "t": "steps",
        "items": [
          {
            "title": "Go left",
            "text": "Push nodes onto the stack while moving to the left child, until you hit null."
          },
          {
            "title": "Visit",
            "text": "Pop a node. It is the next smallest value. Decrease k."
          },
          {
            "title": "Stop or go right",
            "text": "If k reached 0, return this value. Otherwise move to the right child and repeat."
          }
        ]
      },
      {
        "t": "codetabs",
        "tabs": [
          {
            "label": "JavaScript",
            "lang": "js",
            "code": "class TreeNode {\n  constructor(val, left = null, right = null) { this.val = val; this.left = left; this.right = right; }\n}\n\nfunction kthSmallest(root, k) {\n  const stack = [];\n  let node = root;\n  while (node || stack.length) {\n    while (node) { stack.push(node); node = node.left; }  // go left\n    node = stack.pop();\n    if (--k === 0) return node.val;                       // kth visited\n    node = node.right;\n  }\n  return -1;\n}\n\nconst a = new TreeNode(3, new TreeNode(1, null, new TreeNode(2)), new TreeNode(4));\nconsole.log(kthSmallest(a, 1));\nconst b = new TreeNode(5, new TreeNode(3, new TreeNode(2, new TreeNode(1)), new TreeNode(4)), new TreeNode(6));\nconsole.log(kthSmallest(b, 3));",
            "notes": [
              {
                "line": 9,
                "text": "Push the whole left spine. The top of the stack is the smallest unvisited node."
              },
              {
                "line": 11,
                "text": "Each pop is the next value in sorted order."
              },
              {
                "line": 12,
                "text": "After a node, its right subtree holds the next larger values."
              }
            ]
          },
          {
            "label": "Python",
            "lang": "python",
            "code": "class TreeNode:\n    def __init__(self, val, left=None, right=None):\n        self.val, self.left, self.right = val, left, right\n\ndef kth_smallest(root, k):\n    stack, node = [], root\n    while node or stack:\n        while node:\n            stack.append(node)\n            node = node.left\n        node = stack.pop()\n        k -= 1\n        if k == 0:\n            return node.val\n        node = node.right\n    return -1\n\na = TreeNode(3, TreeNode(1, None, TreeNode(2)), TreeNode(4))\nprint(kth_smallest(a, 1))\nb = TreeNode(5, TreeNode(3, TreeNode(2, TreeNode(1)), TreeNode(4)), TreeNode(6))\nprint(kth_smallest(b, 3))"
          },
          {
            "label": "Java",
            "lang": "java",
            "code": "import java.util.*;\n\nclass Solution {\n    static class TreeNode {\n        int val;\n        TreeNode left, right;\n        TreeNode(int val) { this.val = val; }\n        TreeNode(int val, TreeNode left, TreeNode right) { this.val = val; this.left = left; this.right = right; }\n    }\n\n    static int kthSmallest(TreeNode root, int k) {\n        Deque<TreeNode> stack = new ArrayDeque<>();\n        TreeNode node = root;\n        while (node != null || !stack.isEmpty()) {\n            while (node != null) { stack.push(node); node = node.left; }\n            node = stack.pop();\n            if (--k == 0) return node.val;\n            node = node.right;\n        }\n        return -1;\n    }\n\n    public static void main(String[] args) {\n        TreeNode a = new TreeNode(3, new TreeNode(1, null, new TreeNode(2)), new TreeNode(4));\n        System.out.println(kthSmallest(a, 1));\n        TreeNode b = new TreeNode(5, new TreeNode(3, new TreeNode(2, new TreeNode(1), null), new TreeNode(4)), new TreeNode(6));\n        System.out.println(kthSmallest(b, 3));\n    }\n}"
          }
        ]
      },
      {
        "t": "callout",
        "kind": "interview",
        "title": "The follow-up they love",
        "text": "If the tree is modified often and kth smallest is queried often, store the size of each subtree in every node. Then you can decide to go left, return, or go right by comparing k with the left size, giving O(h) per query."
      }
    ],
    "followups": [
      "How would you speed up repeated queries on a tree that changes often?",
      "How would you find the kth largest instead?",
      "Write the recursive version. What is its stack cost?"
    ],
    "complexity": {
      "time": "O(h + k)",
      "space": "O(h)"
    },
    "tags": [
      "bst",
      "inorder",
      "stack"
    ]
  },
  {
    "id": "dsa-serialize-deserialize-binary-tree",
    "topic": "dsa-essentials",
    "lecture": "trees-bst-heaps",
    "q": "Design an algorithm to serialize a binary tree to a string and deserialize the string back to the same tree.",
    "level": "hard",
    "kind": "coding",
    "round": "technical",
    "companies": [
      "google",
      "meta",
      "amazon",
      "microsoft",
      "uber",
      "atlassian",
      "flipkart",
      "phonepe"
    ],
    "mins": 20,
    "short": "Use a preorder traversal and write a marker such as # for every null child. The marker makes the structure unambiguous, so the same stream can be read back recursively: read a value, build the node, then build its left and right subtrees from the next tokens. It is O(n) for both directions.",
    "answer": [
      {
        "t": "p",
        "text": "A plain list of values cannot rebuild a tree, because many shapes share the same values. Writing the **null markers** removes the ambiguity: every non-null node is followed by exactly two subtrees, even when they are empty. Level order with nulls also works, but preorder gives the shortest recursive code."
      },
      {
        "t": "diagram",
        "kind": "tree",
        "title": "Tree 1 / 2 / 3 / 4 / 5  becomes  1,2,#,#,3,4,#,#,5,#,#",
        "root": {
          "label": "1",
          "children": [
            {
              "label": "2"
            },
            {
              "label": "3",
              "children": [
                {
                  "label": "4"
                },
                {
                  "label": "5"
                }
              ]
            }
          ]
        }
      },
      {
        "t": "codetabs",
        "tabs": [
          {
            "label": "JavaScript",
            "lang": "js",
            "code": "class TreeNode {\n  constructor(val, left = null, right = null) { this.val = val; this.left = left; this.right = right; }\n}\n\nfunction serialize(root) {\n  const out = [];\n  (function walk(n) {\n    if (!n) { out.push('#'); return; }\n    out.push(n.val);\n    walk(n.left);\n    walk(n.right);\n  })(root);\n  return out.join(',');\n}\n\nfunction deserialize(data) {\n  const tokens = data.split(',');\n  let i = 0;\n  function build() {\n    const t = tokens[i++];\n    if (t === '#') return null;\n    const node = new TreeNode(Number(t));\n    node.left = build();      // consumes the left subtree tokens\n    node.right = build();     // then the right subtree tokens\n    return node;\n  }\n  return build();\n}\n\nconst root = new TreeNode(1, new TreeNode(2), new TreeNode(3, new TreeNode(4), new TreeNode(5)));\nconst s = serialize(root);\nconsole.log(s);\nconsole.log(serialize(deserialize(s)) === s);",
            "notes": [
              {
                "line": 8,
                "text": "The null marker is what makes the format reversible."
              },
              {
                "line": 9,
                "text": "Preorder: node first, then left, then right."
              },
              {
                "line": 18,
                "text": "A shared cursor. Each build call advances it past the tokens it uses."
              },
              {
                "line": 23,
                "text": "Order matters: left must be rebuilt before right, mirroring serialize."
              }
            ]
          },
          {
            "label": "Python",
            "lang": "python",
            "code": "class TreeNode:\n    def __init__(self, val, left=None, right=None):\n        self.val, self.left, self.right = val, left, right\n\ndef serialize(root):\n    out = []\n\n    def walk(n):\n        if not n:\n            out.append('#')\n            return\n        out.append(str(n.val))\n        walk(n.left)\n        walk(n.right)\n\n    walk(root)\n    return ','.join(out)\n\ndef deserialize(data):\n    tokens = iter(data.split(','))\n\n    def build():\n        t = next(tokens)\n        if t == '#':\n            return None\n        node = TreeNode(int(t))\n        node.left = build()\n        node.right = build()\n        return node\n\n    return build()\n\nroot = TreeNode(1, TreeNode(2), TreeNode(3, TreeNode(4), TreeNode(5)))\ns = serialize(root)\nprint(s)\nprint(serialize(deserialize(s)) == s)"
          },
          {
            "label": "Java",
            "lang": "java",
            "code": "import java.util.*;\n\nclass Solution {\n    static class TreeNode {\n        int val;\n        TreeNode left, right;\n        TreeNode(int val) { this.val = val; }\n        TreeNode(int val, TreeNode left, TreeNode right) { this.val = val; this.left = left; this.right = right; }\n    }\n\n    static String serialize(TreeNode root) {\n        StringBuilder sb = new StringBuilder();\n        walk(root, sb);\n        sb.setLength(sb.length() - 1); // drop trailing comma\n        return sb.toString();\n    }\n\n    static void walk(TreeNode n, StringBuilder sb) {\n        if (n == null) { sb.append(\"#,\"); return; }\n        sb.append(n.val).append(',');\n        walk(n.left, sb);\n        walk(n.right, sb);\n    }\n\n    static TreeNode deserialize(String data) {\n        return build(new ArrayDeque<>(Arrays.asList(data.split(\",\"))));\n    }\n\n    static TreeNode build(Deque<String> tokens) {\n        String t = tokens.poll();\n        if (t.equals(\"#\")) return null;\n        TreeNode node = new TreeNode(Integer.parseInt(t));\n        node.left = build(tokens);\n        node.right = build(tokens);\n        return node;\n    }\n\n    public static void main(String[] args) {\n        TreeNode root = new TreeNode(1, new TreeNode(2), new TreeNode(3, new TreeNode(4), new TreeNode(5)));\n        String s = serialize(root);\n        System.out.println(s);\n        System.out.println(serialize(deserialize(s)).equals(s));\n    }\n}"
          }
        ]
      },
      {
        "t": "callout",
        "kind": "tip",
        "title": "Design points to mention",
        "text": "Pick a delimiter that cannot appear in values, and handle negative numbers and multi-digit values (splitting on commas does). For deep trees, recursion can overflow, so mention an iterative or level-order version. For a BST you can skip the null markers entirely, because preorder plus the BST rule is enough to rebuild it."
      }
    ],
    "followups": [
      "How would you serialize a BST in a more compact form?",
      "Write the level-order (BFS) version.",
      "How would you handle a tree with a million nodes without recursion?"
    ],
    "complexity": {
      "time": "O(n)",
      "space": "O(n)"
    },
    "tags": [
      "design",
      "preorder",
      "binary-tree"
    ]
  },
  {
    "id": "dsa-number-of-islands",
    "topic": "dsa-essentials",
    "lecture": "graphs",
    "q": "Given a 2D grid of 1s (land) and 0s (water), count the number of islands.",
    "level": "medium",
    "kind": "coding",
    "round": "online-test",
    "companies": [
      "amazon",
      "google",
      "microsoft",
      "meta",
      "uber",
      "flipkart",
      "swiggy",
      "tcs",
      "growth-startup"
    ],
    "mins": 15,
    "short": "Scan the grid. Each time you meet an unvisited 1, you have found a new island: add one to the count and flood-fill the whole island with DFS or BFS, marking cells as visited so they are never counted again. Every cell is visited a constant number of times, so it is O(rows x cols).",
    "answer": [
      {
        "t": "p",
        "text": "Treat the grid as a graph where each land cell is a node and its four neighbours are edges. An island is a **connected component**. Counting components is the classic job for a flood fill: start from any unvisited land cell, visit everything reachable, and move on."
      },
      {
        "t": "diagram",
        "kind": "cells",
        "title": "Grid with 3 islands (1 = land). Each row shown as an array",
        "rows": [
          {
            "label": "row 0",
            "cells": [
              1,
              1,
              0,
              0,
              0
            ],
            "highlight": [
              0,
              1
            ]
          },
          {
            "label": "row 1",
            "cells": [
              1,
              1,
              0,
              0,
              0
            ],
            "highlight": [
              0,
              1
            ]
          },
          {
            "label": "row 2",
            "cells": [
              0,
              0,
              1,
              0,
              0
            ],
            "highlight": [
              2
            ]
          },
          {
            "label": "row 3",
            "cells": [
              0,
              0,
              0,
              1,
              1
            ],
            "highlight": [
              3,
              4
            ]
          }
        ]
      },
      {
        "t": "codetabs",
        "tabs": [
          {
            "label": "JavaScript",
            "lang": "js",
            "code": "function numIslands(grid) {\n  const rows = grid.length, cols = grid[0].length;\n  let count = 0;\n\n  function sink(r, c) {\n    if (r < 0 || c < 0 || r >= rows || c >= cols || grid[r][c] !== 1) return;\n    grid[r][c] = 0;                       // mark visited by sinking the land\n    sink(r + 1, c); sink(r - 1, c); sink(r, c + 1); sink(r, c - 1);\n  }\n\n  for (let r = 0; r < rows; r++) {\n    for (let c = 0; c < cols; c++) {\n      if (grid[r][c] === 1) { count++; sink(r, c); }\n    }\n  }\n  return count;\n}\n\nconsole.log(numIslands([\n  [1, 1, 0, 0, 0],\n  [1, 1, 0, 0, 0],\n  [0, 0, 1, 0, 0],\n  [0, 0, 0, 1, 1],\n]));",
            "notes": [
              {
                "line": 6,
                "text": "Stops at the edge of the grid, at water, and at cells already sunk."
              },
              {
                "line": 7,
                "text": "Reuses the grid as the visited set. Copy the grid first if you must not change the input."
              },
              {
                "line": 13,
                "text": "A land cell that is still 1 here must belong to a new island."
              }
            ]
          },
          {
            "label": "Python",
            "lang": "python",
            "code": "def num_islands(grid):\n    rows, cols = len(grid), len(grid[0])\n\n    def sink(r, c):\n        if r < 0 or c < 0 or r >= rows or c >= cols or grid[r][c] != 1:\n            return\n        grid[r][c] = 0\n        sink(r + 1, c); sink(r - 1, c); sink(r, c + 1); sink(r, c - 1)\n\n    count = 0\n    for r in range(rows):\n        for c in range(cols):\n            if grid[r][c] == 1:\n                count += 1\n                sink(r, c)\n    return count\n\nprint(num_islands([\n    [1, 1, 0, 0, 0],\n    [1, 1, 0, 0, 0],\n    [0, 0, 1, 0, 0],\n    [0, 0, 0, 1, 1],\n]))"
          },
          {
            "label": "Java",
            "lang": "java",
            "code": "class Solution {\n    static void sink(int[][] grid, int r, int c) {\n        if (r < 0 || c < 0 || r >= grid.length || c >= grid[0].length || grid[r][c] != 1) return;\n        grid[r][c] = 0;\n        sink(grid, r + 1, c); sink(grid, r - 1, c); sink(grid, r, c + 1); sink(grid, r, c - 1);\n    }\n\n    static int numIslands(int[][] grid) {\n        int count = 0;\n        for (int r = 0; r < grid.length; r++) {\n            for (int c = 0; c < grid[0].length; c++) {\n                if (grid[r][c] == 1) { count++; sink(grid, r, c); }\n            }\n        }\n        return count;\n    }\n\n    public static void main(String[] args) {\n        int[][] grid = {\n            {1, 1, 0, 0, 0},\n            {1, 1, 0, 0, 0},\n            {0, 0, 1, 0, 0},\n            {0, 0, 0, 1, 1},\n        };\n        System.out.println(numIslands(grid));\n    }\n}"
          }
        ]
      },
      {
        "t": "callout",
        "kind": "warn",
        "title": "Recursion depth",
        "text": "A 1000 x 1000 grid of all land makes the recursive DFS a million calls deep, which can overflow the stack. Offer BFS with a queue (or an explicit stack) as the safe version. Also ask whether diagonals count as connected; the usual answer is no."
      }
    ],
    "followups": [
      "Solve it with BFS or union-find instead of DFS.",
      "How do you find the area of the largest island?",
      "What if cells are added one at a time and you must report the count after each (Number of Islands II)?"
    ],
    "complexity": {
      "time": "O(R x C)",
      "space": "O(R x C)"
    },
    "tags": [
      "dfs",
      "bfs",
      "grid",
      "connected-components"
    ]
  },
  {
    "id": "dsa-course-schedule",
    "topic": "dsa-essentials",
    "lecture": "graphs",
    "q": "There are n courses and a list of prerequisite pairs. Can you finish all courses? (Detect a cycle in a directed graph.)",
    "level": "medium",
    "kind": "coding",
    "round": "technical",
    "companies": [
      "amazon",
      "google",
      "microsoft",
      "meta",
      "uber",
      "flipkart",
      "atlassian",
      "razorpay"
    ],
    "mins": 15,
    "short": "Model courses as a directed graph. You can finish all of them only if the graph has no cycle. Use Kahn's algorithm: compute in-degrees, start with courses that have no prerequisites, and remove them one by one while lowering the in-degree of their dependants. If you process all n courses, there is no cycle. It is O(V + E).",
    "answer": [
      {
        "t": "p",
        "text": "A pair `[a, b]` means \"take b before a\", so draw an edge from b to a. A cycle such as a needs b and b needs a can never be completed. **Topological sorting** finds an order if one exists, and fails exactly when a cycle exists."
      },
      {
        "t": "diagram",
        "kind": "graph",
        "title": "Prerequisites 0 -> 1 -> 2 -> 3 (valid). Adding 3 -> 1 would create a cycle",
        "nodes": [
          {
            "id": "0",
            "label": "0",
            "x": 10,
            "y": 50,
            "tone": "green"
          },
          {
            "id": "1",
            "label": "1",
            "x": 37,
            "y": 50
          },
          {
            "id": "2",
            "label": "2",
            "x": 63,
            "y": 50
          },
          {
            "id": "3",
            "label": "3",
            "x": 90,
            "y": 50
          }
        ],
        "edges": [
          {
            "from": "0",
            "to": "1",
            "directed": true
          },
          {
            "from": "1",
            "to": "2",
            "directed": true
          },
          {
            "from": "2",
            "to": "3",
            "directed": true
          }
        ]
      },
      {
        "t": "codetabs",
        "tabs": [
          {
            "label": "JavaScript",
            "lang": "js",
            "code": "function canFinish(numCourses, prerequisites) {\n  const graph = Array.from({ length: numCourses }, () => []);\n  const indegree = new Array(numCourses).fill(0);\n  for (const [course, pre] of prerequisites) {\n    graph[pre].push(course);               // pre must come before course\n    indegree[course]++;\n  }\n\n  const queue = [];\n  for (let i = 0; i < numCourses; i++) if (indegree[i] === 0) queue.push(i);\n\n  let done = 0;\n  for (let head = 0; head < queue.length; head++) {\n    const cur = queue[head];\n    done++;\n    for (const next of graph[cur]) {\n      if (--indegree[next] === 0) queue.push(next);   // all prerequisites met\n    }\n  }\n  return done === numCourses;                         // a cycle leaves courses stuck\n}\n\nconsole.log(canFinish(4, [[1, 0], [2, 1], [3, 2]]), canFinish(2, [[0, 1], [1, 0]]));",
            "notes": [
              {
                "line": 5,
                "text": "Edge from the prerequisite to the course that depends on it."
              },
              {
                "line": 10,
                "text": "Courses with no prerequisites can be taken right now."
              },
              {
                "line": 17,
                "text": "Finishing cur removes one blocker from each dependant."
              },
              {
                "line": 20,
                "text": "Courses on a cycle never reach in-degree 0, so done stays smaller."
              }
            ]
          },
          {
            "label": "Python",
            "lang": "python",
            "code": "from collections import deque\n\ndef can_finish(num_courses, prerequisites):\n    graph = [[] for _ in range(num_courses)]\n    indegree = [0] * num_courses\n    for course, pre in prerequisites:\n        graph[pre].append(course)\n        indegree[course] += 1\n\n    queue = deque(i for i in range(num_courses) if indegree[i] == 0)\n    done = 0\n    while queue:\n        cur = queue.popleft()\n        done += 1\n        for nxt in graph[cur]:\n            indegree[nxt] -= 1\n            if indegree[nxt] == 0:\n                queue.append(nxt)\n    return done == num_courses\n\nprint(can_finish(4, [[1, 0], [2, 1], [3, 2]]), can_finish(2, [[0, 1], [1, 0]]))"
          },
          {
            "label": "Java",
            "lang": "java",
            "code": "import java.util.*;\n\nclass Solution {\n    static boolean canFinish(int numCourses, int[][] prerequisites) {\n        List<List<Integer>> graph = new ArrayList<>();\n        for (int i = 0; i < numCourses; i++) graph.add(new ArrayList<>());\n        int[] indegree = new int[numCourses];\n        for (int[] p : prerequisites) {\n            graph.get(p[1]).add(p[0]);\n            indegree[p[0]]++;\n        }\n\n        Queue<Integer> queue = new LinkedList<>();\n        for (int i = 0; i < numCourses; i++) if (indegree[i] == 0) queue.add(i);\n\n        int done = 0;\n        while (!queue.isEmpty()) {\n            int cur = queue.poll();\n            done++;\n            for (int next : graph.get(cur)) {\n                if (--indegree[next] == 0) queue.add(next);\n            }\n        }\n        return done == numCourses;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(canFinish(4, new int[][] { {1, 0}, {2, 1}, {3, 2} }) + \" \" + canFinish(2, new int[][] { {0, 1}, {1, 0} }));\n    }\n}"
          }
        ]
      },
      {
        "t": "callout",
        "kind": "interview",
        "title": "Know the second method",
        "text": "DFS with three states (unvisited, in the current path, done) also detects cycles: meeting a node that is in the current path means a cycle. If the interviewer asks for the actual order (Course Schedule II), return the order in which Kahn's algorithm pops nodes. Also handle duplicate pairs, which are harmless here."
      }
    ],
    "followups": [
      "Return one valid order of courses (topological sort).",
      "Detect the cycle with DFS using three colours.",
      "How would you find the minimum number of semesters if you can take any number of courses per semester?"
    ],
    "complexity": {
      "time": "O(V + E)",
      "space": "O(V + E)"
    },
    "tags": [
      "graph",
      "topological-sort",
      "bfs",
      "cycle-detection"
    ]
  },
  {
    "id": "dsa-number-of-provinces",
    "topic": "dsa-essentials",
    "lecture": "union-find",
    "q": "Given an n x n matrix where isConnected[i][j] = 1 means cities i and j are directly connected, find the number of provinces (connected groups).",
    "level": "medium",
    "kind": "coding",
    "round": "technical",
    "companies": [
      "amazon",
      "google",
      "microsoft",
      "adobe",
      "uber",
      "flipkart",
      "infosys",
      "growth-startup"
    ],
    "mins": 12,
    "short": "Use union-find (disjoint set union). Start with every city in its own set, so the count is n. For every connected pair, merge their sets, and each successful merge lowers the count by one. Path compression and union by size make each operation nearly constant, so the total is about O(n squared) for scanning the matrix.",
    "answer": [
      {
        "t": "p",
        "text": "DFS also solves this, but union-find is the tool to remember when the question is about **groups that merge over time**. Each set has a representative (root). `find` walks up to the root and flattens the path on the way, and `union` links one root under another."
      },
      {
        "t": "diagram",
        "kind": "graph",
        "title": "Cities 0 and 1 are connected, city 2 is alone: 2 provinces",
        "nodes": [
          {
            "id": "0",
            "label": "0",
            "x": 20,
            "y": 40,
            "tone": "cyan"
          },
          {
            "id": "1",
            "label": "1",
            "x": 45,
            "y": 40,
            "tone": "cyan"
          },
          {
            "id": "2",
            "label": "2",
            "x": 80,
            "y": 40,
            "tone": "amber"
          }
        ],
        "edges": [
          {
            "from": "0",
            "to": "1"
          }
        ]
      },
      {
        "t": "codetabs",
        "tabs": [
          {
            "label": "JavaScript",
            "lang": "js",
            "code": "function findCircleNum(isConnected) {\n  const n = isConnected.length;\n  const parent = Array.from({ length: n }, (_, i) => i);\n  const size = new Array(n).fill(1);\n  let groups = n;\n\n  function find(x) {\n    while (parent[x] !== x) {\n      parent[x] = parent[parent[x]];     // path compression (halving)\n      x = parent[x];\n    }\n    return x;\n  }\n\n  function union(a, b) {\n    let ra = find(a), rb = find(b);\n    if (ra === rb) return;               // already in the same province\n    if (size[ra] < size[rb]) [ra, rb] = [rb, ra];\n    parent[rb] = ra;                     // attach the smaller tree\n    size[ra] += size[rb];\n    groups--;\n  }\n\n  for (let i = 0; i < n; i++)\n    for (let j = i + 1; j < n; j++)\n      if (isConnected[i][j] === 1) union(i, j);\n  return groups;\n}\n\nconsole.log(findCircleNum([[1, 1, 0], [1, 1, 0], [0, 0, 1]]));\nconsole.log(findCircleNum([[1, 0, 0, 0], [0, 1, 0, 0], [0, 0, 1, 1], [0, 0, 1, 1]]));",
            "notes": [
              {
                "line": 5,
                "text": "Every city starts as its own province."
              },
              {
                "line": 9,
                "text": "Path halving keeps trees very flat."
              },
              {
                "line": 17,
                "text": "Only a merge of two different sets reduces the count."
              },
              {
                "line": 18,
                "text": "Union by size keeps the trees shallow."
              }
            ]
          },
          {
            "label": "Python",
            "lang": "python",
            "code": "def find_circle_num(is_connected):\n    n = len(is_connected)\n    parent = list(range(n))\n    size = [1] * n\n    groups = n\n\n    def find(x):\n        while parent[x] != x:\n            parent[x] = parent[parent[x]]\n            x = parent[x]\n        return x\n\n    for i in range(n):\n        for j in range(i + 1, n):\n            if is_connected[i][j] == 1:\n                ra, rb = find(i), find(j)\n                if ra != rb:\n                    if size[ra] < size[rb]:\n                        ra, rb = rb, ra\n                    parent[rb] = ra\n                    size[ra] += size[rb]\n                    groups -= 1\n    return groups\n\nprint(find_circle_num([[1, 1, 0], [1, 1, 0], [0, 0, 1]]))\nprint(find_circle_num([[1, 0, 0, 0], [0, 1, 0, 0], [0, 0, 1, 1], [0, 0, 1, 1]]))"
          },
          {
            "label": "Java",
            "lang": "java",
            "code": "class Solution {\n    static int[] parent, size;\n\n    static int find(int x) {\n        while (parent[x] != x) {\n            parent[x] = parent[parent[x]];\n            x = parent[x];\n        }\n        return x;\n    }\n\n    static int findCircleNum(int[][] isConnected) {\n        int n = isConnected.length, groups = n;\n        parent = new int[n];\n        size = new int[n];\n        for (int i = 0; i < n; i++) { parent[i] = i; size[i] = 1; }\n        for (int i = 0; i < n; i++) {\n            for (int j = i + 1; j < n; j++) {\n                if (isConnected[i][j] == 1) {\n                    int ra = find(i), rb = find(j);\n                    if (ra != rb) {\n                        if (size[ra] < size[rb]) { int t = ra; ra = rb; rb = t; }\n                        parent[rb] = ra;\n                        size[ra] += size[rb];\n                        groups--;\n                    }\n                }\n            }\n        }\n        return groups;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(findCircleNum(new int[][] { {1, 1, 0}, {1, 1, 0}, {0, 0, 1} }));\n        System.out.println(findCircleNum(new int[][] { {1, 0, 0, 0}, {0, 1, 0, 0}, {0, 0, 1, 1}, {0, 0, 1, 1} }));\n    }\n}"
          }
        ]
      },
      {
        "t": "callout",
        "kind": "tip",
        "title": "When to pick union-find over DFS",
        "text": "Both are fine for a fixed graph. Union-find wins when edges arrive one by one (online connectivity), when you need to detect a cycle in an undirected graph, or in Kruskal's minimum spanning tree. Quote the cost as O(alpha(n)) per operation, which is effectively constant."
      }
    ],
    "followups": [
      "Solve it with DFS. When would you prefer that?",
      "How does union-find detect a cycle in an undirected graph?",
      "How is union-find used in Kruskal's algorithm?"
    ],
    "complexity": {
      "time": "O(n^2 x alpha(n))",
      "space": "O(n)"
    },
    "tags": [
      "union-find",
      "graph",
      "connected-components"
    ]
  },
  {
    "id": "dsa-word-ladder",
    "topic": "dsa-essentials",
    "lecture": "graphs",
    "q": "Given beginWord, endWord and a word list, find the length of the shortest transformation sequence, changing one letter at a time, where each word must be in the list.",
    "level": "hard",
    "kind": "coding",
    "round": "technical",
    "companies": [
      "amazon",
      "google",
      "meta",
      "microsoft",
      "uber",
      "atlassian",
      "flipkart",
      "swiggy"
    ],
    "mins": 20,
    "short": "Treat words as nodes and connect two words that differ by one letter. The shortest transformation in an unweighted graph is a BFS. To find neighbours fast, try every position with every letter a to z and check the word set, instead of comparing each pair of words. Complexity is O(N x L x 26).",
    "answer": [
      {
        "t": "p",
        "text": "Comparing every pair of words to build the graph costs O(N squared x L). Instead, generate neighbours **on demand**: for a word of length L, change one position to each of 26 letters and keep results that exist in the word set. BFS guarantees that the first time you reach `endWord`, the path is the shortest."
      },
      {
        "t": "diagram",
        "kind": "graph",
        "title": "hit to cog: hit - hot - dot - dog - cog, length 5",
        "nodes": [
          {
            "id": "hit",
            "label": "hit",
            "x": 8,
            "y": 50,
            "tone": "green"
          },
          {
            "id": "hot",
            "label": "hot",
            "x": 27,
            "y": 50
          },
          {
            "id": "dot",
            "label": "dot",
            "x": 48,
            "y": 25
          },
          {
            "id": "lot",
            "label": "lot",
            "x": 48,
            "y": 75
          },
          {
            "id": "dog",
            "label": "dog",
            "x": 70,
            "y": 25
          },
          {
            "id": "log",
            "label": "log",
            "x": 70,
            "y": 75
          },
          {
            "id": "cog",
            "label": "cog",
            "x": 92,
            "y": 50,
            "tone": "amber"
          }
        ],
        "edges": [
          {
            "from": "hit",
            "to": "hot"
          },
          {
            "from": "hot",
            "to": "dot"
          },
          {
            "from": "hot",
            "to": "lot"
          },
          {
            "from": "dot",
            "to": "dog"
          },
          {
            "from": "lot",
            "to": "log"
          },
          {
            "from": "dog",
            "to": "cog"
          },
          {
            "from": "log",
            "to": "cog"
          }
        ]
      },
      {
        "t": "codetabs",
        "tabs": [
          {
            "label": "JavaScript",
            "lang": "js",
            "code": "function ladderLength(beginWord, endWord, wordList) {\n  const words = new Set(wordList);\n  if (!words.has(endWord)) return 0;\n  let level = [beginWord], steps = 1;\n  words.delete(beginWord);\n\n  while (level.length) {\n    const next = [];\n    for (const word of level) {\n      if (word === endWord) return steps;\n      for (let i = 0; i < word.length; i++) {\n        for (let c = 97; c <= 122; c++) {\n          const cand = word.slice(0, i) + String.fromCharCode(c) + word.slice(i + 1);\n          if (words.delete(cand)) next.push(cand);   // seen once, never again\n        }\n      }\n    }\n    level = next;\n    steps++;\n  }\n  return 0;\n}\n\nconsole.log(ladderLength('hit', 'cog', ['hot', 'dot', 'dog', 'lot', 'log', 'cog']));\nconsole.log(ladderLength('hit', 'cog', ['hot', 'dot', 'dog', 'lot', 'log']));",
            "notes": [
              {
                "line": 3,
                "text": "If the target is not in the list, no sequence exists."
              },
              {
                "line": 5,
                "text": "Deleting from the set doubles as the visited marker."
              },
              {
                "line": 9,
                "text": "One BFS layer equals one more step in the sequence."
              },
              {
                "line": 14,
                "text": "Returns true only if the word was still unvisited and valid."
              }
            ]
          },
          {
            "label": "Python",
            "lang": "python",
            "code": "def ladder_length(begin_word, end_word, word_list):\n    words = set(word_list)\n    if end_word not in words:\n        return 0\n    words.discard(begin_word)\n    level, steps = [begin_word], 1\n    while level:\n        nxt = []\n        for word in level:\n            if word == end_word:\n                return steps\n            for i in range(len(word)):\n                for c in 'abcdefghijklmnopqrstuvwxyz':\n                    cand = word[:i] + c + word[i + 1:]\n                    if cand in words:\n                        words.remove(cand)\n                        nxt.append(cand)\n        level = nxt\n        steps += 1\n    return 0\n\nprint(ladder_length('hit', 'cog', ['hot', 'dot', 'dog', 'lot', 'log', 'cog']))\nprint(ladder_length('hit', 'cog', ['hot', 'dot', 'dog', 'lot', 'log']))"
          },
          {
            "label": "Java",
            "lang": "java",
            "code": "import java.util.*;\n\nclass Solution {\n    static int ladderLength(String beginWord, String endWord, List<String> wordList) {\n        Set<String> words = new HashSet<>(wordList);\n        if (!words.contains(endWord)) return 0;\n        words.remove(beginWord);\n        List<String> level = new ArrayList<>();\n        level.add(beginWord);\n        int steps = 1;\n        while (!level.isEmpty()) {\n            List<String> next = new ArrayList<>();\n            for (String word : level) {\n                if (word.equals(endWord)) return steps;\n                char[] chars = word.toCharArray();\n                for (int i = 0; i < chars.length; i++) {\n                    char original = chars[i];\n                    for (char c = 'a'; c <= 'z'; c++) {\n                        chars[i] = c;\n                        String cand = new String(chars);\n                        if (words.remove(cand)) next.add(cand);\n                    }\n                    chars[i] = original;\n                }\n            }\n            level = next;\n            steps++;\n        }\n        return 0;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(ladderLength(\"hit\", \"cog\", Arrays.asList(\"hot\", \"dot\", \"dog\", \"lot\", \"log\", \"cog\")));\n        System.out.println(ladderLength(\"hit\", \"cog\", Arrays.asList(\"hot\", \"dot\", \"dog\", \"lot\", \"log\")));\n    }\n}"
          }
        ]
      },
      {
        "t": "callout",
        "kind": "interview",
        "title": "Optimisation to mention",
        "text": "Bidirectional BFS searches from both ends and stops when the frontiers meet. It shrinks the search a lot because the frontier grows with the branching factor at each depth. Also note the answer counts words, not edges, so confirm which one the interviewer expects."
      }
    ],
    "followups": [
      "How would you return all shortest sequences (Word Ladder II)?",
      "Explain bidirectional BFS and why it is faster.",
      "What changes if the dictionary is huge but words are short?"
    ],
    "complexity": {
      "time": "O(N x L x 26)",
      "space": "O(N x L)"
    },
    "tags": [
      "bfs",
      "graph",
      "shortest-path",
      "strings"
    ]
  },
  {
    "id": "dsa-dijkstra-network-delay",
    "topic": "dsa-essentials",
    "lecture": "graphs",
    "q": "Given a weighted directed graph (travel times) and a source node, how long until a signal reaches every node? Implement Dijkstra's algorithm.",
    "level": "hard",
    "kind": "coding",
    "round": "technical",
    "companies": [
      "google",
      "amazon",
      "uber",
      "microsoft",
      "atlassian",
      "flipkart",
      "swiggy",
      "phonepe"
    ],
    "mins": 20,
    "short": "Dijkstra finds the shortest distance from a source to all nodes when edge weights are non-negative. Keep a min-heap of (distance, node). Pop the closest node, and for each neighbour try to improve its distance through this node; push any improvement. The answer is the largest distance, or -1 if a node is unreachable. It is O(E log V).",
    "answer": [
      {
        "t": "p",
        "text": "BFS fails on weighted graphs because the path with fewer edges can be longer. Dijkstra is a BFS that always expands the **closest unfinalised node first**, which is why it needs a priority queue. Once a node is popped with its smallest distance, that distance is final, because every other path to it would have to go through a node that is farther away."
      },
      {
        "t": "diagram",
        "kind": "graph",
        "title": "Source 2. Distances: node 1 = 1, node 3 = 1, node 4 = 2",
        "nodes": [
          {
            "id": "1",
            "label": "1",
            "x": 12,
            "y": 50
          },
          {
            "id": "2",
            "label": "2",
            "x": 37,
            "y": 50,
            "tone": "green"
          },
          {
            "id": "3",
            "label": "3",
            "x": 63,
            "y": 50
          },
          {
            "id": "4",
            "label": "4",
            "x": 88,
            "y": 50,
            "tone": "amber"
          }
        ],
        "edges": [
          {
            "from": "2",
            "to": "1",
            "label": "1",
            "directed": true
          },
          {
            "from": "2",
            "to": "3",
            "label": "1",
            "directed": true
          },
          {
            "from": "3",
            "to": "4",
            "label": "1",
            "directed": true
          }
        ]
      },
      {
        "t": "codetabs",
        "tabs": [
          {
            "label": "JavaScript",
            "lang": "js",
            "code": "class MinHeap {\n  constructor(cmp = (a, b) => a - b) { this.a = []; this.cmp = cmp; }\n  get size() { return this.a.length; }\n  peek() { return this.a[0]; }\n  push(x) {\n    const a = this.a;\n    a.push(x);\n    for (let i = a.length - 1; i > 0;) {\n      const p = (i - 1) >> 1;\n      if (this.cmp(a[i], a[p]) >= 0) break;\n      [a[i], a[p]] = [a[p], a[i]];\n      i = p;\n    }\n  }\n  pop() {\n    const a = this.a, top = a[0], last = a.pop();\n    if (a.length) {\n      a[0] = last;\n      for (let i = 0;;) {\n        let s = i;\n        const l = 2 * i + 1, rt = l + 1;\n        if (l < a.length && this.cmp(a[l], a[s]) < 0) s = l;\n        if (rt < a.length && this.cmp(a[rt], a[s]) < 0) s = rt;\n        if (s === i) break;\n        [a[i], a[s]] = [a[s], a[i]];\n        i = s;\n      }\n    }\n    return top;\n  }\n}\n\nfunction networkDelayTime(times, n, k) {\n  const graph = Array.from({ length: n + 1 }, () => []);\n  for (const [u, v, w] of times) graph[u].push([v, w]);\n\n  const dist = new Array(n + 1).fill(Infinity);\n  dist[k] = 0;\n  const heap = new MinHeap((a, b) => a[0] - b[0]);   // [distance, node]\n  heap.push([0, k]);\n\n  while (heap.size) {\n    const [d, u] = heap.pop();\n    if (d > dist[u]) continue;                       // stale entry, skip\n    for (const [v, w] of graph[u]) {\n      if (d + w < dist[v]) {\n        dist[v] = d + w;\n        heap.push([dist[v], v]);\n      }\n    }\n  }\n  const worst = Math.max(...dist.slice(1));\n  return worst === Infinity ? -1 : worst;\n}\n\nconsole.log(networkDelayTime([[2, 1, 1], [2, 3, 1], [3, 4, 1]], 4, 2));\nconsole.log(networkDelayTime([[1, 2, 1]], 2, 2));",
            "notes": [
              {
                "line": 39,
                "text": "The heap always gives the closest unfinished node."
              },
              {
                "line": 44,
                "text": "A better distance was found after this entry was pushed. Ignore the old one."
              },
              {
                "line": 46,
                "text": "Relaxation: is going through u shorter than the best known path?"
              },
              {
                "line": 53,
                "text": "An unreachable node means the signal never reaches everyone."
              }
            ]
          },
          {
            "label": "Python",
            "lang": "python",
            "code": "import heapq\n\ndef network_delay_time(times, n, k):\n    graph = [[] for _ in range(n + 1)]\n    for u, v, w in times:\n        graph[u].append((v, w))\n\n    dist = [float('inf')] * (n + 1)\n    dist[k] = 0\n    heap = [(0, k)]\n    while heap:\n        d, u = heapq.heappop(heap)\n        if d > dist[u]:\n            continue\n        for v, w in graph[u]:\n            if d + w < dist[v]:\n                dist[v] = d + w\n                heapq.heappush(heap, (dist[v], v))\n    worst = max(dist[1:])\n    return -1 if worst == float('inf') else worst\n\nprint(network_delay_time([[2, 1, 1], [2, 3, 1], [3, 4, 1]], 4, 2))\nprint(network_delay_time([[1, 2, 1]], 2, 2))"
          },
          {
            "label": "Java",
            "lang": "java",
            "code": "import java.util.*;\n\nclass Solution {\n    static int networkDelayTime(int[][] times, int n, int k) {\n        List<List<int[]>> graph = new ArrayList<>();\n        for (int i = 0; i <= n; i++) graph.add(new ArrayList<>());\n        for (int[] t : times) graph.get(t[0]).add(new int[] { t[1], t[2] });\n\n        int[] dist = new int[n + 1];\n        Arrays.fill(dist, Integer.MAX_VALUE);\n        dist[k] = 0;\n        PriorityQueue<int[]> heap = new PriorityQueue<>((a, b) -> a[0] - b[0]); // {distance, node}\n        heap.add(new int[] { 0, k });\n\n        while (!heap.isEmpty()) {\n            int[] cur = heap.poll();\n            int d = cur[0], u = cur[1];\n            if (d > dist[u]) continue;\n            for (int[] edge : graph.get(u)) {\n                int v = edge[0], w = edge[1];\n                if (d + w < dist[v]) {\n                    dist[v] = d + w;\n                    heap.add(new int[] { dist[v], v });\n                }\n            }\n        }\n        int worst = 0;\n        for (int i = 1; i <= n; i++) worst = Math.max(worst, dist[i]);\n        return worst == Integer.MAX_VALUE ? -1 : worst;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(networkDelayTime(new int[][] { {2, 1, 1}, {2, 3, 1}, {3, 4, 1} }, 4, 2));\n        System.out.println(networkDelayTime(new int[][] { {1, 2, 1} }, 2, 2));\n    }\n}"
          }
        ]
      },
      {
        "t": "callout",
        "kind": "warn",
        "title": "Dijkstra limits",
        "text": "It breaks with negative edge weights. Use Bellman-Ford for those (and for negative cycle detection). In Java, watch out for Integer.MAX_VALUE + w overflowing, which is why the code compares d + w only for finite d. For an unweighted graph, plain BFS is simpler and faster."
      }
    ],
    "followups": [
      "Why does Dijkstra fail with negative weights, and what do you use instead?",
      "How do you recover the actual shortest path, not just the distance?",
      "What is the complexity with a simple array instead of a heap?"
    ],
    "complexity": {
      "time": "O(E log V)",
      "space": "O(V + E)"
    },
    "tags": [
      "dijkstra",
      "heap",
      "shortest-path",
      "graph"
    ]
  },
  {
    "id": "dsa-kth-largest-element",
    "topic": "dsa-essentials",
    "lecture": "heaps-priority-queues",
    "q": "Find the kth largest element in an unsorted array.",
    "level": "medium",
    "kind": "coding",
    "round": "technical",
    "companies": [
      "amazon",
      "google",
      "meta",
      "microsoft",
      "apple",
      "flipkart",
      "adobe",
      "tcs",
      "infosys"
    ],
    "mins": 10,
    "short": "Keep a min-heap of size k. For each number, push it, and if the heap grows beyond k, pop the smallest. After one pass, the heap holds the k largest values and its top is the kth largest. That is O(n log k) time and O(k) space. Quickselect gives O(n) on average.",
    "answer": [
      {
        "t": "p",
        "text": "Sorting the whole array costs O(n log n) and does more work than needed. You only care about the top k, so keep **just those k**. A min-heap is perfect: its smallest element is the weakest member of the top k, and it is the one to kick out when something larger arrives."
      },
      {
        "t": "steps",
        "items": [
          {
            "title": "nums = [3, 2, 1, 5, 6, 4], k = 2",
            "text": "Push 3, 2. The heap holds {2, 3}."
          },
          {
            "title": "Next: 1",
            "text": "Push 1, size is 3, pop the smallest (1). Heap {2, 3}."
          },
          {
            "title": "Next: 5 and 6",
            "text": "Push 5, pop 2. Heap {3, 5}. Push 6, pop 3. Heap {5, 6}."
          },
          {
            "title": "Next: 4",
            "text": "Push 4, pop 4. Heap {5, 6}. The top, 5, is the 2nd largest."
          }
        ]
      },
      {
        "t": "codetabs",
        "tabs": [
          {
            "label": "JavaScript",
            "lang": "js",
            "code": "class MinHeap {\n  constructor(cmp = (a, b) => a - b) { this.a = []; this.cmp = cmp; }\n  get size() { return this.a.length; }\n  peek() { return this.a[0]; }\n  push(x) {\n    const a = this.a;\n    a.push(x);\n    for (let i = a.length - 1; i > 0;) {\n      const p = (i - 1) >> 1;\n      if (this.cmp(a[i], a[p]) >= 0) break;\n      [a[i], a[p]] = [a[p], a[i]];\n      i = p;\n    }\n  }\n  pop() {\n    const a = this.a, top = a[0], last = a.pop();\n    if (a.length) {\n      a[0] = last;\n      for (let i = 0;;) {\n        let s = i;\n        const l = 2 * i + 1, rt = l + 1;\n        if (l < a.length && this.cmp(a[l], a[s]) < 0) s = l;\n        if (rt < a.length && this.cmp(a[rt], a[s]) < 0) s = rt;\n        if (s === i) break;\n        [a[i], a[s]] = [a[s], a[i]];\n        i = s;\n      }\n    }\n    return top;\n  }\n}\n\nfunction findKthLargest(nums, k) {\n  const heap = new MinHeap();\n  for (const x of nums) {\n    heap.push(x);\n    if (heap.size > k) heap.pop();   // drop the smallest of the k + 1\n  }\n  return heap.peek();                // the weakest of the top k\n}\n\nconsole.log(findKthLargest([3, 2, 1, 5, 6, 4], 2));\nconsole.log(findKthLargest([3, 2, 3, 1, 2, 4, 5, 5, 6], 4));",
            "notes": [
              {
                "line": 34,
                "text": "A min-heap, even though we want the largest. The top is the smallest of our k winners."
              },
              {
                "line": 37,
                "text": "Keeps the heap at exactly k elements."
              },
              {
                "line": 39,
                "text": "After the loop, the top is the kth largest."
              }
            ]
          },
          {
            "label": "Python",
            "lang": "python",
            "code": "import heapq\n\ndef find_kth_largest(nums, k):\n    heap = []\n    for x in nums:\n        heapq.heappush(heap, x)\n        if len(heap) > k:\n            heapq.heappop(heap)\n    return heap[0]\n\nprint(find_kth_largest([3, 2, 1, 5, 6, 4], 2))\nprint(find_kth_largest([3, 2, 3, 1, 2, 4, 5, 5, 6], 4))"
          },
          {
            "label": "Java",
            "lang": "java",
            "code": "import java.util.*;\n\nclass Solution {\n    static int findKthLargest(int[] nums, int k) {\n        PriorityQueue<Integer> heap = new PriorityQueue<>(); // min-heap by default\n        for (int x : nums) {\n            heap.add(x);\n            if (heap.size() > k) heap.poll();\n        }\n        return heap.peek();\n    }\n\n    public static void main(String[] args) {\n        System.out.println(findKthLargest(new int[] { 3, 2, 1, 5, 6, 4 }, 2));\n        System.out.println(findKthLargest(new int[] { 3, 2, 3, 1, 2, 4, 5, 5, 6 }, 4));\n    }\n}"
          }
        ]
      },
      {
        "t": "table",
        "title": "Which approach when?",
        "head": [
          "Approach",
          "Time",
          "Space",
          "Use when"
        ],
        "rows": [
          [
            "Sort",
            "O(n log n)",
            "O(1)",
            "Simplest; fine for small n"
          ],
          [
            "Min-heap of size k",
            "O(n log k)",
            "O(k)",
            "Streaming data, small k"
          ],
          [
            "Quickselect",
            "O(n) average, O(n^2) worst",
            "O(1)",
            "One-shot query, array fits in memory"
          ]
        ]
      },
      {
        "t": "callout",
        "kind": "interview",
        "title": "Duplicates",
        "text": "The kth largest counts duplicates as separate elements: in [5, 5, 4], the 2nd largest is 5. Say this early, because candidates often confuse it with the kth distinct value."
      }
    ],
    "followups": [
      "Implement Quickselect and explain its worst case.",
      "How would you find the top k frequent elements?",
      "The numbers arrive as a stream. How do you keep the kth largest at all times?"
    ],
    "complexity": {
      "time": "O(n log k)",
      "space": "O(k)"
    },
    "tags": [
      "heap",
      "priority-queue",
      "quickselect"
    ]
  },
  {
    "id": "dsa-merge-k-sorted-lists",
    "topic": "dsa-essentials",
    "lecture": "heaps-priority-queues",
    "q": "Merge k sorted linked lists into one sorted linked list.",
    "level": "hard",
    "kind": "coding",
    "round": "technical",
    "companies": [
      "amazon",
      "google",
      "meta",
      "microsoft",
      "uber",
      "flipkart",
      "atlassian",
      "adobe"
    ],
    "mins": 15,
    "short": "Put the head of every list in a min-heap. Repeatedly pop the smallest node, append it to the result, and push that node's next node. The heap never holds more than k nodes, so each of the N total nodes costs O(log k): O(N log k) overall. Divide and conquer (merge pairs) has the same complexity.",
    "answer": [
      {
        "t": "p",
        "text": "Merging lists one after another costs O(N x k), because early nodes get copied past again and again. The smarter view: at any moment, the next output node must be the smallest among the **current heads** of the k lists. A min-heap answers \"smallest of k\" in O(log k)."
      },
      {
        "t": "diagram",
        "kind": "flow",
        "title": "One round of the loop",
        "steps": [
          {
            "label": "Heap holds k heads",
            "sub": "1, 1, 2",
            "tone": "violet"
          },
          {
            "label": "Pop the smallest",
            "sub": "append to result",
            "tone": "amber"
          },
          {
            "label": "Push its next node",
            "sub": "heap size stays k",
            "tone": "green"
          }
        ],
        "edges": [
          "",
          ""
        ]
      },
      {
        "t": "codetabs",
        "tabs": [
          {
            "label": "JavaScript",
            "lang": "js",
            "code": "class MinHeap {\n  constructor(cmp = (a, b) => a - b) { this.a = []; this.cmp = cmp; }\n  get size() { return this.a.length; }\n  peek() { return this.a[0]; }\n  push(x) {\n    const a = this.a;\n    a.push(x);\n    for (let i = a.length - 1; i > 0;) {\n      const p = (i - 1) >> 1;\n      if (this.cmp(a[i], a[p]) >= 0) break;\n      [a[i], a[p]] = [a[p], a[i]];\n      i = p;\n    }\n  }\n  pop() {\n    const a = this.a, top = a[0], last = a.pop();\n    if (a.length) {\n      a[0] = last;\n      for (let i = 0;;) {\n        let s = i;\n        const l = 2 * i + 1, rt = l + 1;\n        if (l < a.length && this.cmp(a[l], a[s]) < 0) s = l;\n        if (rt < a.length && this.cmp(a[rt], a[s]) < 0) s = rt;\n        if (s === i) break;\n        [a[i], a[s]] = [a[s], a[i]];\n        i = s;\n      }\n    }\n    return top;\n  }\n}\n\nclass ListNode {\n  constructor(val, next = null) { this.val = val; this.next = next; }\n}\n\nfunction mergeKLists(lists) {\n  const heap = new MinHeap((a, b) => a.val - b.val);\n  for (const head of lists) if (head) heap.push(head);\n\n  const dummy = new ListNode(0);\n  let tail = dummy;\n  while (heap.size) {\n    const node = heap.pop();             // smallest current head\n    tail.next = node;\n    tail = node;\n    if (node.next) heap.push(node.next);\n  }\n  return dummy.next;\n}\n\nconst build = (arr) => arr.reduceRight((next, v) => new ListNode(v, next), null);\nlet out = [];\nfor (let n = mergeKLists([build([1, 4, 5]), build([1, 3, 4]), build([2, 6])]); n; n = n.next) out.push(n.val);\nconsole.log(JSON.stringify(out));",
            "notes": [
              {
                "line": 38,
                "text": "Compare nodes by value. The heap holds at most one node per list."
              },
              {
                "line": 41,
                "text": "A dummy head avoids special-casing the first node."
              },
              {
                "line": 44,
                "text": "The global smallest remaining value."
              },
              {
                "line": 47,
                "text": "Replace the popped node with its successor from the same list."
              }
            ]
          },
          {
            "label": "Python",
            "lang": "python",
            "code": "import heapq\n\nclass ListNode:\n    def __init__(self, val=0, next=None):\n        self.val, self.next = val, next\n\ndef merge_k_lists(lists):\n    heap = []\n    for i, head in enumerate(lists):\n        if head:\n            heapq.heappush(heap, (head.val, i, head))  # i breaks ties, nodes cannot be compared\n\n    dummy = tail = ListNode()\n    while heap:\n        _, i, node = heapq.heappop(heap)\n        tail.next = node\n        tail = node\n        if node.next:\n            heapq.heappush(heap, (node.next.val, i, node.next))\n    return dummy.next\n\ndef build(arr):\n    head = None\n    for v in reversed(arr):\n        head = ListNode(v, head)\n    return head\n\nout, n = [], merge_k_lists([build([1, 4, 5]), build([1, 3, 4]), build([2, 6])])\nwhile n:\n    out.append(n.val)\n    n = n.next\nprint(out)"
          },
          {
            "label": "Java",
            "lang": "java",
            "code": "import java.util.*;\n\nclass Solution {\n    static class ListNode {\n        int val;\n        ListNode next;\n        ListNode(int val) { this.val = val; }\n    }\n\n    static ListNode mergeKLists(ListNode[] lists) {\n        PriorityQueue<ListNode> heap = new PriorityQueue<>((a, b) -> a.val - b.val);\n        for (ListNode head : lists) if (head != null) heap.add(head);\n\n        ListNode dummy = new ListNode(0), tail = dummy;\n        while (!heap.isEmpty()) {\n            ListNode node = heap.poll();\n            tail.next = node;\n            tail = node;\n            if (node.next != null) heap.add(node.next);\n        }\n        return dummy.next;\n    }\n\n    static ListNode build(int... vals) {\n        ListNode dummy = new ListNode(0), cur = dummy;\n        for (int v : vals) { cur.next = new ListNode(v); cur = cur.next; }\n        return dummy.next;\n    }\n\n    public static void main(String[] args) {\n        ListNode merged = mergeKLists(new ListNode[] { build(1, 4, 5), build(1, 3, 4), build(2, 6) });\n        List<Integer> out = new ArrayList<>();\n        for (ListNode n = merged; n != null; n = n.next) out.add(n.val);\n        System.out.println(out);\n    }\n}"
          }
        ]
      },
      {
        "t": "callout",
        "kind": "warn",
        "title": "Python tie-break",
        "text": "In Python, if two values are equal, heapq tries to compare the next tuple item. Nodes cannot be compared, so add a unique index (as above) or the code crashes. Also handle empty lists and a list of all-empty lists."
      }
    ],
    "followups": [
      "Solve it with divide and conquer by merging pairs of lists. What is the complexity?",
      "Why is merging one list at a time O(N x k)?",
      "How would you merge k sorted files that do not fit in memory?"
    ],
    "complexity": {
      "time": "O(N log k)",
      "space": "O(k)"
    },
    "tags": [
      "heap",
      "linked-list",
      "divide-and-conquer"
    ]
  },
  {
    "id": "dsa-median-data-stream",
    "topic": "dsa-essentials",
    "lecture": "heaps-priority-queues",
    "q": "Design a data structure that supports adding numbers from a stream and finding the median of all numbers so far.",
    "level": "hard",
    "kind": "coding",
    "round": "technical",
    "companies": [
      "google",
      "amazon",
      "meta",
      "microsoft",
      "uber",
      "atlassian",
      "phonepe",
      "razorpay"
    ],
    "mins": 20,
    "short": "Keep two heaps: a max-heap for the smaller half and a min-heap for the larger half, balanced so their sizes differ by at most one. The median is the top of the bigger heap, or the average of both tops. Adding is O(log n) and finding the median is O(1).",
    "answer": [
      {
        "t": "p",
        "text": "Re-sorting after every insert costs O(n log n) per query, and a sorted array still needs O(n) to insert. The median only depends on the **middle**, so split the data at the middle: everything in the lower half sits in a max-heap, everything in the upper half in a min-heap. Their tops are the two middle values."
      },
      {
        "t": "diagram",
        "kind": "cells",
        "title": "After adding 1, 2, 3, 4",
        "rows": [
          {
            "label": "low (max-heap)",
            "cells": [
              2,
              1
            ],
            "highlight": [
              0
            ],
            "pointers": [
              {
                "index": 0,
                "label": "top"
              }
            ]
          },
          {
            "label": "high (min-heap)",
            "cells": [
              3,
              4
            ],
            "highlight": [
              0
            ],
            "pointers": [
              {
                "index": 0,
                "label": "top"
              }
            ]
          }
        ]
      },
      {
        "t": "p",
        "text": "Median of 1, 2, 3, 4 is (2 + 3) / 2 = 2.5, the average of the two tops."
      },
      {
        "t": "codetabs",
        "tabs": [
          {
            "label": "JavaScript",
            "lang": "js",
            "code": "class MinHeap {\n  constructor(cmp = (a, b) => a - b) { this.a = []; this.cmp = cmp; }\n  get size() { return this.a.length; }\n  peek() { return this.a[0]; }\n  push(x) {\n    const a = this.a;\n    a.push(x);\n    for (let i = a.length - 1; i > 0;) {\n      const p = (i - 1) >> 1;\n      if (this.cmp(a[i], a[p]) >= 0) break;\n      [a[i], a[p]] = [a[p], a[i]];\n      i = p;\n    }\n  }\n  pop() {\n    const a = this.a, top = a[0], last = a.pop();\n    if (a.length) {\n      a[0] = last;\n      for (let i = 0;;) {\n        let s = i;\n        const l = 2 * i + 1, rt = l + 1;\n        if (l < a.length && this.cmp(a[l], a[s]) < 0) s = l;\n        if (rt < a.length && this.cmp(a[rt], a[s]) < 0) s = rt;\n        if (s === i) break;\n        [a[i], a[s]] = [a[s], a[i]];\n        i = s;\n      }\n    }\n    return top;\n  }\n}\n\nclass MedianFinder {\n  constructor() {\n    this.low = new MinHeap((a, b) => b - a);   // max-heap: smaller half\n    this.high = new MinHeap();                 // min-heap: larger half\n  }\n  addNum(x) {\n    this.low.push(x);\n    this.high.push(this.low.pop());            // move the largest of low to high\n    if (this.high.size > this.low.size) this.low.push(this.high.pop());   // keep low >= high in size\n  }\n  findMedian() {\n    if (this.low.size > this.high.size) return this.low.peek();\n    return (this.low.peek() + this.high.peek()) / 2;\n  }\n}\n\nconst mf = new MedianFinder();\nconst medians = [];\nfor (const x of [1, 2, 3, 4]) { mf.addNum(x); medians.push(mf.findMedian()); }\nconsole.log(JSON.stringify(medians));",
            "notes": [
              {
                "line": 35,
                "text": "Reverse comparator turns the min-heap into a max-heap."
              },
              {
                "line": 39,
                "text": "Push into low, then pass its largest to high. This keeps every value in low no bigger than every value in high."
              },
              {
                "line": 41,
                "text": "Rebalance so low is never smaller than high, and holds the extra element when the count is odd."
              },
              {
                "line": 44,
                "text": "Odd count: the median is the single middle value."
              }
            ]
          },
          {
            "label": "Python",
            "lang": "python",
            "code": "import heapq\n\nclass MedianFinder:\n    def __init__(self):\n        self.low = []    # max-heap using negatives: smaller half\n        self.high = []   # min-heap: larger half\n\n    def add_num(self, x):\n        heapq.heappush(self.low, -x)\n        heapq.heappush(self.high, -heapq.heappop(self.low))\n        if len(self.high) > len(self.low):\n            heapq.heappush(self.low, -heapq.heappop(self.high))\n\n    def find_median(self):\n        if len(self.low) > len(self.high):\n            return -self.low[0]\n        return (-self.low[0] + self.high[0]) / 2\n\nmf = MedianFinder()\nmedians = []\nfor x in [1, 2, 3, 4]:\n    mf.add_num(x)\n    medians.append(mf.find_median())\nprint(medians)"
          },
          {
            "label": "Java",
            "lang": "java",
            "code": "import java.util.*;\n\nclass Solution {\n    static class MedianFinder {\n        PriorityQueue<Integer> low = new PriorityQueue<>(Collections.reverseOrder()); // max-heap\n        PriorityQueue<Integer> high = new PriorityQueue<>();                          // min-heap\n\n        void addNum(int x) {\n            low.add(x);\n            high.add(low.poll());\n            if (high.size() > low.size()) low.add(high.poll());\n        }\n\n        double findMedian() {\n            if (low.size() > high.size()) return low.peek();\n            return (low.peek() + (double) high.peek()) / 2;\n        }\n    }\n\n    public static void main(String[] args) {\n        MedianFinder mf = new MedianFinder();\n        List<Double> medians = new ArrayList<>();\n        for (int x : new int[] { 1, 2, 3, 4 }) { mf.addNum(x); medians.add(mf.findMedian()); }\n        System.out.println(medians);\n    }\n}"
          }
        ]
      },
      {
        "t": "callout",
        "kind": "interview",
        "title": "Follow-up to prepare",
        "text": "If almost all numbers lie in a small range (say 0 to 100), a counting array gives O(1) insert and O(range) median. If they must handle deletions too, mention two heaps with lazy deletion, or an ordered structure such as a balanced tree. Use double for the average to avoid integer division mistakes."
      }
    ],
    "followups": [
      "What if 99 percent of the numbers are between 0 and 100?",
      "How would you support removing a number from the stream?",
      "How would you maintain a sliding-window median?"
    ],
    "complexity": {
      "time": "O(log n) add, O(1) median",
      "space": "O(n)"
    },
    "tags": [
      "two-heaps",
      "design",
      "stream"
    ]
  },
  {
    "id": "dsa-climbing-stairs",
    "topic": "dsa-essentials",
    "lecture": "dynamic-programming",
    "q": "You can climb 1 or 2 steps at a time. In how many distinct ways can you climb n stairs?",
    "level": "easy",
    "kind": "coding",
    "round": "online-test",
    "companies": [
      "amazon",
      "google",
      "microsoft",
      "adobe",
      "apple",
      "tcs",
      "infosys",
      "wipro",
      "cognizant"
    ],
    "mins": 8,
    "short": "To reach step n, your last move came from step n-1 (one step) or step n-2 (two steps), so ways(n) = ways(n-1) + ways(n-2). That is the Fibonacci sequence. Keep only the last two values in variables and the solution runs in O(n) time and O(1) space.",
    "answer": [
      {
        "t": "p",
        "text": "Plain recursion recomputes the same sub-answers again and again and takes exponential time. This is the textbook example of **overlapping subproblems**: ways(3) is needed by both ways(4) and ways(5). Store each answer once, bottom-up, and the work drops to linear."
      },
      {
        "t": "callout",
        "kind": "remember",
        "title": "Recurrence",
        "text": "ways(0) = 1, ways(1) = 1, ways(i) = ways(i-1) + ways(i-2)."
      },
      {
        "t": "diagram",
        "kind": "cells",
        "title": "ways[i] for i = 0 to 5",
        "rows": [
          {
            "label": "i",
            "cells": [
              0,
              1,
              2,
              3,
              4,
              5
            ]
          },
          {
            "label": "ways",
            "cells": [
              1,
              1,
              2,
              3,
              5,
              8
            ],
            "highlight": [
              5
            ],
            "pointers": [
              {
                "index": 5,
                "label": "answer for n = 5"
              }
            ]
          }
        ]
      },
      {
        "t": "codetabs",
        "tabs": [
          {
            "label": "JavaScript",
            "lang": "js",
            "code": "function climbStairs(n) {\n  let prev = 1, curr = 1;           // ways(0), ways(1)\n  for (let i = 2; i <= n; i++) {\n    [prev, curr] = [curr, prev + curr];\n  }\n  return curr;\n}\n\nconsole.log(climbStairs(2), climbStairs(5), climbStairs(10));",
            "notes": [
              {
                "line": 2,
                "text": "Base cases: one way to stand at the bottom, one way to reach step 1."
              },
              {
                "line": 4,
                "text": "Slide the window: the new value is the sum of the previous two."
              },
              {
                "line": 6,
                "text": "For n = 0 and n = 1 the loop is skipped and 1 is correct."
              }
            ]
          },
          {
            "label": "Python",
            "lang": "python",
            "code": "def climb_stairs(n):\n    prev, curr = 1, 1\n    for _ in range(2, n + 1):\n        prev, curr = curr, prev + curr\n    return curr\n\nprint(climb_stairs(2), climb_stairs(5), climb_stairs(10))"
          },
          {
            "label": "Java",
            "lang": "java",
            "code": "class Solution {\n    static int climbStairs(int n) {\n        int prev = 1, curr = 1;\n        for (int i = 2; i <= n; i++) {\n            int next = prev + curr;\n            prev = curr;\n            curr = next;\n        }\n        return curr;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(climbStairs(2) + \" \" + climbStairs(5) + \" \" + climbStairs(10));\n    }\n}"
          }
        ]
      },
      {
        "t": "callout",
        "kind": "interview",
        "title": "Show the path from naive to optimal",
        "text": "Say it in three steps: recursion is O(2^n); memoization makes it O(n) time and O(n) space; rolling two variables makes it O(1) space. For very large n the numbers overflow, so mention modulo or big integers. A variant allows steps of 1, 2 or 3, or any set of steps: then sum the last k values."
      }
    ],
    "followups": [
      "What if you can take 1, 2 or 3 steps?",
      "What if some stairs are broken and cannot be stepped on?",
      "Can you compute it in O(log n)?"
    ],
    "complexity": {
      "time": "O(n)",
      "space": "O(1)"
    },
    "tags": [
      "dp",
      "fibonacci"
    ]
  },
  {
    "id": "dsa-single-number-xor",
    "topic": "dsa-essentials",
    "lecture": "bit-manipulation",
    "q": "Every number in an array appears twice except one. Find the single number in O(n) time and O(1) space.",
    "level": "easy",
    "kind": "coding",
    "round": "online-test",
    "companies": [
      "amazon",
      "google",
      "microsoft",
      "apple",
      "adobe",
      "tcs",
      "infosys",
      "techmahindra"
    ],
    "mins": 6,
    "short": "XOR all the numbers together. Because a ^ a = 0, a ^ 0 = a, and XOR is commutative and associative, every pair cancels out and only the single number remains. It is O(n) time and O(1) space, with no hash set needed.",
    "answer": [
      {
        "t": "p",
        "text": "A hash set solves this in O(n) time but costs O(n) memory, and sorting costs O(n log n). The XOR trick uses the structure of the problem: pairs are **self-cancelling** under XOR, and the order of the numbers does not matter."
      },
      {
        "t": "table",
        "title": "XOR rules you need",
        "head": [
          "Rule",
          "Example",
          "Why it helps"
        ],
        "rows": [
          [
            "x ^ x = 0",
            "5 ^ 5 = 0",
            "Pairs vanish"
          ],
          [
            "x ^ 0 = x",
            "7 ^ 0 = 7",
            "Zero is neutral"
          ],
          [
            "Order does not matter",
            "4 ^ 1 ^ 2 ^ 1 ^ 2 = 4",
            "No need to sort or pair up"
          ]
        ]
      },
      {
        "t": "codetabs",
        "tabs": [
          {
            "label": "JavaScript",
            "lang": "js",
            "code": "function singleNumber(nums) {\n  let result = 0;\n  for (const x of nums) result ^= x;   // pairs cancel, the single one stays\n  return result;\n}\n\nconsole.log(singleNumber([4, 1, 2, 1, 2]), singleNumber([-3, 5, 5]));",
            "notes": [
              {
                "line": 2,
                "text": "Zero is the identity of XOR."
              },
              {
                "line": 3,
                "text": "After the loop all duplicates have cancelled out. Works for negative numbers too."
              }
            ]
          },
          {
            "label": "Python",
            "lang": "python",
            "code": "def single_number(nums):\n    result = 0\n    for x in nums:\n        result ^= x\n    return result\n\nprint(single_number([4, 1, 2, 1, 2]), single_number([-3, 5, 5]))"
          },
          {
            "label": "Java",
            "lang": "java",
            "code": "class Solution {\n    static int singleNumber(int[] nums) {\n        int result = 0;\n        for (int x : nums) result ^= x;\n        return result;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(singleNumber(new int[] { 4, 1, 2, 1, 2 }) + \" \" + singleNumber(new int[] { -3, 5, 5 }));\n    }\n}"
          }
        ]
      },
      {
        "t": "callout",
        "kind": "interview",
        "title": "Variants that follow",
        "text": "If every number appears three times except one (Single Number II), count each bit position modulo 3, or use two accumulators. If two numbers appear once (Single Number III), XOR everything to get a ^ b, pick any set bit to split the array into two groups, and XOR each group. Only use XOR when the guarantee \"all others appear an even number of times\" holds."
      }
    ],
    "followups": [
      "Two numbers appear once and all others twice. How do you find both?",
      "Every number appears three times except one. What now?",
      "Find the missing number in 0 to n using XOR."
    ],
    "complexity": {
      "time": "O(n)",
      "space": "O(1)"
    },
    "tags": [
      "xor",
      "bit-manipulation"
    ]
  },
  {
    "id": "dsa-house-robber",
    "topic": "dsa-essentials",
    "lecture": "dynamic-programming",
    "q": "Houses in a row hold some money each. You cannot rob two adjacent houses. What is the maximum you can rob?",
    "level": "medium",
    "kind": "coding",
    "round": "online-test",
    "companies": [
      "amazon",
      "google",
      "microsoft",
      "adobe",
      "flipkart",
      "swiggy",
      "tcs",
      "growth-startup"
    ],
    "mins": 12,
    "short": "At each house you either skip it, keeping the best so far, or rob it and add its value to the best from two houses back. So best[i] = max(best[i-1], best[i-2] + nums[i]). Only the last two values are needed, giving O(n) time and O(1) space.",
    "answer": [
      {
        "t": "p",
        "text": "A greedy choice such as \"always take the bigger house\" fails: in `[2, 7, 9, 3, 1]`, taking 7 blocks 9. The decision at each house depends on the earlier ones, which is the signature of **dynamic programming**. Define `best[i]` as the maximum you can rob from the first i + 1 houses."
      },
      {
        "t": "callout",
        "kind": "remember",
        "title": "Recurrence",
        "text": "best[i] = max(best[i-1] (skip house i), best[i-2] + nums[i] (rob house i)). Base: best[0] = nums[0], best[1] = max(nums[0], nums[1])."
      },
      {
        "t": "diagram",
        "kind": "cells",
        "title": "nums = [2, 7, 9, 3, 1]",
        "rows": [
          {
            "label": "nums",
            "cells": [
              2,
              7,
              9,
              3,
              1
            ]
          },
          {
            "label": "best",
            "cells": [
              2,
              7,
              11,
              11,
              12
            ],
            "highlight": [
              4
            ],
            "pointers": [
              {
                "index": 4,
                "label": "answer 12 = 2 + 9 + 1"
              }
            ]
          }
        ]
      },
      {
        "t": "codetabs",
        "tabs": [
          {
            "label": "JavaScript",
            "lang": "js",
            "code": "function rob(nums) {\n  let skip = 0, take = 0;            // best up to the previous house, and the one before\n  for (const money of nums) {\n    const next = Math.max(take, skip + money);\n    skip = take;\n    take = next;\n  }\n  return take;\n}\n\nconsole.log(rob([2, 7, 9, 3, 1]), rob([1, 2, 3, 1]), rob([]));",
            "notes": [
              {
                "line": 2,
                "text": "\"skip\" is best two houses back, \"take\" is best one house back."
              },
              {
                "line": 4,
                "text": "Either leave this house, or rob it and add the best from two houses back."
              },
              {
                "line": 5,
                "text": "Slide the window forward by one house."
              }
            ]
          },
          {
            "label": "Python",
            "lang": "python",
            "code": "def rob(nums):\n    skip = take = 0\n    for money in nums:\n        skip, take = take, max(take, skip + money)\n    return take\n\nprint(rob([2, 7, 9, 3, 1]), rob([1, 2, 3, 1]), rob([]))"
          },
          {
            "label": "Java",
            "lang": "java",
            "code": "class Solution {\n    static int rob(int[] nums) {\n        int skip = 0, take = 0;\n        for (int money : nums) {\n            int next = Math.max(take, skip + money);\n            skip = take;\n            take = next;\n        }\n        return take;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(rob(new int[] { 2, 7, 9, 3, 1 }) + \" \" + rob(new int[] { 1, 2, 3, 1 }) + \" \" + rob(new int[] {}));\n    }\n}"
          }
        ]
      },
      {
        "t": "callout",
        "kind": "tip",
        "title": "Variants",
        "text": "House Robber II puts the houses in a circle: run the same function twice, once without the first house and once without the last, and take the larger. House Robber III uses a tree: return a pair (rob this node, skip this node) from each subtree. Handle an empty array, which returns 0."
      }
    ],
    "followups": [
      "How do you solve it if the houses form a circle?",
      "How do you solve it on a binary tree of houses?",
      "Return the list of houses robbed, not just the total."
    ],
    "complexity": {
      "time": "O(n)",
      "space": "O(1)"
    },
    "tags": [
      "dp",
      "arrays"
    ]
  },
  {
    "id": "dsa-coin-change",
    "topic": "dsa-essentials",
    "lecture": "dynamic-programming",
    "q": "Given coin denominations and an amount, find the fewest coins needed to make that amount, or -1 if it is impossible.",
    "level": "medium",
    "kind": "coding",
    "round": "technical",
    "companies": [
      "amazon",
      "google",
      "microsoft",
      "uber",
      "flipkart",
      "phonepe",
      "razorpay",
      "adobe",
      "tcs"
    ],
    "mins": 15,
    "short": "Build a table dp[a] = fewest coins for amount a. For each amount from 1 to the target, try every coin c and take dp[a - c] + 1 when a - c is reachable. dp[0] = 0, and the answer is dp[amount], or -1 if it stayed unreachable. It is O(amount x coins) time and O(amount) space.",
    "answer": [
      {
        "t": "p",
        "text": "Greedy (always take the largest coin) is **wrong** for general coin sets: with coins `[1, 3, 4]` and amount 6, greedy picks 4 + 1 + 1 (3 coins) while 3 + 3 uses 2. Because the best choice for the last coin depends on the best answer for smaller amounts, use DP."
      },
      {
        "t": "callout",
        "kind": "remember",
        "title": "Recurrence",
        "text": "dp[0] = 0. dp[a] = min over coins c with c <= a of (dp[a - c] + 1). Start every other cell at infinity, meaning \"not reachable yet\"."
      },
      {
        "t": "diagram",
        "kind": "cells",
        "title": "coins = [1, 2, 5], amount = 11",
        "rows": [
          {
            "label": "amount",
            "cells": [
              0,
              1,
              2,
              3,
              4,
              5,
              6,
              7,
              8,
              9,
              10,
              11
            ]
          },
          {
            "label": "fewest coins",
            "cells": [
              0,
              1,
              1,
              2,
              2,
              1,
              2,
              2,
              3,
              3,
              2,
              3
            ],
            "highlight": [
              11
            ],
            "pointers": [
              {
                "index": 11,
                "label": "5 + 5 + 1"
              }
            ]
          }
        ]
      },
      {
        "t": "codetabs",
        "tabs": [
          {
            "label": "JavaScript",
            "lang": "js",
            "code": "function coinChange(coins, amount) {\n  const dp = new Array(amount + 1).fill(Infinity);\n  dp[0] = 0;                                   // zero coins make amount 0\n  for (let a = 1; a <= amount; a++) {\n    for (const c of coins) {\n      if (c <= a && dp[a - c] + 1 < dp[a]) dp[a] = dp[a - c] + 1;\n    }\n  }\n  return dp[amount] === Infinity ? -1 : dp[amount];\n}\n\nconsole.log(coinChange([1, 2, 5], 11), coinChange([2], 3), coinChange([1, 3, 4], 6));",
            "notes": [
              {
                "line": 2,
                "text": "Infinity means \"cannot be made yet\". It never wins a min()."
              },
              {
                "line": 3,
                "text": "The base case that every other cell builds on."
              },
              {
                "line": 6,
                "text": "Use coin c last: the best for the remaining amount plus this one coin."
              },
              {
                "line": 9,
                "text": "Unreachable amounts return -1."
              }
            ]
          },
          {
            "label": "Python",
            "lang": "python",
            "code": "def coin_change(coins, amount):\n    dp = [float('inf')] * (amount + 1)\n    dp[0] = 0\n    for a in range(1, amount + 1):\n        for c in coins:\n            if c <= a and dp[a - c] + 1 < dp[a]:\n                dp[a] = dp[a - c] + 1\n    return -1 if dp[amount] == float('inf') else dp[amount]\n\nprint(coin_change([1, 2, 5], 11), coin_change([2], 3), coin_change([1, 3, 4], 6))"
          },
          {
            "label": "Java",
            "lang": "java",
            "code": "import java.util.*;\n\nclass Solution {\n    static int coinChange(int[] coins, int amount) {\n        int[] dp = new int[amount + 1];\n        Arrays.fill(dp, amount + 1);      // amount + 1 acts as infinity\n        dp[0] = 0;\n        for (int a = 1; a <= amount; a++) {\n            for (int c : coins) {\n                if (c <= a && dp[a - c] + 1 < dp[a]) dp[a] = dp[a - c] + 1;\n            }\n        }\n        return dp[amount] > amount ? -1 : dp[amount];\n    }\n\n    public static void main(String[] args) {\n        System.out.println(coinChange(new int[] { 1, 2, 5 }, 11) + \" \" + coinChange(new int[] { 2 }, 3) + \" \" + coinChange(new int[] { 1, 3, 4 }, 6));\n    }\n}"
          }
        ]
      },
      {
        "t": "callout",
        "kind": "interview",
        "title": "Related question: count the ways",
        "text": "Coin Change II asks for the number of combinations. Loop over coins in the outer loop and amounts in the inner loop, with ways[a] += ways[a - c]. Swapping the loops counts permutations instead, a very common mistake. Also mention amount = 0 returns 0."
      }
    ],
    "followups": [
      "How many different combinations make the amount (Coin Change II)?",
      "Why does the greedy approach fail, and when does it work?",
      "Write it top-down with memoization. When is that better?"
    ],
    "complexity": {
      "time": "O(amount x coins)",
      "space": "O(amount)"
    },
    "tags": [
      "dp",
      "unbounded-knapsack"
    ]
  },
  {
    "id": "dsa-longest-increasing-subsequence",
    "topic": "dsa-essentials",
    "lecture": "dynamic-programming",
    "q": "Find the length of the longest strictly increasing subsequence in an array.",
    "level": "medium",
    "kind": "coding",
    "round": "technical",
    "companies": [
      "amazon",
      "google",
      "microsoft",
      "meta",
      "uber",
      "flipkart",
      "adobe",
      "phonepe"
    ],
    "mins": 18,
    "short": "The simple DP is dp[i] = 1 + max(dp[j]) over earlier smaller values, which is O(n squared). The faster way keeps a tails array, where tails[k] is the smallest possible last value of an increasing subsequence of length k+1. For each number, binary search its position in tails and overwrite it, or append if it is larger than all. That is O(n log n).",
    "answer": [
      {
        "t": "p",
        "text": "A subsequence keeps the order but may skip elements. The O(n squared) DP is the one to say first, because it is easy to derive: `dp[i]` is the best length **ending at** index i. Then show the upgrade: only the smallest tail for each length matters, and tails is always sorted, so you can binary search it."
      },
      {
        "t": "callout",
        "kind": "remember",
        "title": "DP recurrence (O(n squared))",
        "text": "dp[i] = 1 + max(dp[j]) for all j < i with nums[j] < nums[i], and 1 if there is no such j. The answer is the maximum dp[i]."
      },
      {
        "t": "table",
        "title": "nums = [10, 9, 2, 5, 3, 7, 101, 18]: tails after each number",
        "head": [
          "Number",
          "tails",
          "What happened"
        ],
        "rows": [
          [
            "10",
            "[10]",
            "Append"
          ],
          [
            "9",
            "[9]",
            "Replace 10, smaller tail is better"
          ],
          [
            "2",
            "[2]",
            "Replace 9"
          ],
          [
            "5",
            "[2, 5]",
            "Append, length 2"
          ],
          [
            "3",
            "[2, 3]",
            "Replace 5"
          ],
          [
            "7",
            "[2, 3, 7]",
            "Append, length 3"
          ],
          [
            "101",
            "[2, 3, 7, 101]",
            "Append, length 4"
          ],
          [
            "18",
            "[2, 3, 7, 18]",
            "Replace 101"
          ]
        ]
      },
      {
        "t": "codetabs",
        "tabs": [
          {
            "label": "JavaScript",
            "lang": "js",
            "code": "function lengthOfLIS(nums) {\n  const tails = [];                     // tails[k] = smallest tail of a length k+1 subsequence\n  for (const x of nums) {\n    let lo = 0, hi = tails.length;\n    while (lo < hi) {                   // first index with tails[i] >= x\n      const mid = (lo + hi) >> 1;\n      if (tails[mid] < x) lo = mid + 1; else hi = mid;\n    }\n    tails[lo] = x;                      // replace, or append when lo === tails.length\n  }\n  return tails.length;\n}\n\nconsole.log(lengthOfLIS([10, 9, 2, 5, 3, 7, 101, 18]), lengthOfLIS([0, 1, 0, 3, 2, 3]), lengthOfLIS([7, 7, 7]));",
            "notes": [
              {
                "line": 2,
                "text": "tails is sorted, but it is not itself the subsequence."
              },
              {
                "line": 7,
                "text": "Lower bound search. Using < (not <=) keeps the subsequence strictly increasing."
              },
              {
                "line": 9,
                "text": "A smaller tail keeps more future options open. Appending grows the length."
              },
              {
                "line": 11,
                "text": "Length of tails is the answer."
              }
            ]
          },
          {
            "label": "Python",
            "lang": "python",
            "code": "from bisect import bisect_left\n\ndef length_of_lis(nums):\n    tails = []\n    for x in nums:\n        i = bisect_left(tails, x)   # first index with tails[i] >= x\n        if i == len(tails):\n            tails.append(x)\n        else:\n            tails[i] = x\n    return len(tails)\n\nprint(length_of_lis([10, 9, 2, 5, 3, 7, 101, 18]), length_of_lis([0, 1, 0, 3, 2, 3]), length_of_lis([7, 7, 7]))"
          },
          {
            "label": "Java",
            "lang": "java",
            "code": "import java.util.*;\n\nclass Solution {\n    static int lengthOfLIS(int[] nums) {\n        int[] tails = new int[nums.length];\n        int size = 0;\n        for (int x : nums) {\n            int lo = 0, hi = size;\n            while (lo < hi) {\n                int mid = (lo + hi) >>> 1;\n                if (tails[mid] < x) lo = mid + 1; else hi = mid;\n            }\n            tails[lo] = x;\n            if (lo == size) size++;\n        }\n        return size;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(lengthOfLIS(new int[] { 10, 9, 2, 5, 3, 7, 101, 18 }) + \" \" + lengthOfLIS(new int[] { 0, 1, 0, 3, 2, 3 }) + \" \" + lengthOfLIS(new int[] { 7, 7, 7 }));\n    }\n}"
          }
        ]
      },
      {
        "t": "callout",
        "kind": "warn",
        "title": "Do not print tails as the answer",
        "text": "The tails array is not always a real subsequence of the input, because replacements mix values that came from different positions. Only its length is guaranteed to be right. If the interviewer wants the actual sequence, store parent pointers or use the O(n squared) DP and walk back. For non-decreasing sequences, change the lower bound to an upper bound."
      }
    ],
    "followups": [
      "How do you print the actual subsequence?",
      "How does the answer change for a non-decreasing subsequence?",
      "How does LIS relate to the Russian Doll Envelopes problem?"
    ],
    "complexity": {
      "time": "O(n log n)",
      "space": "O(n)"
    },
    "tags": [
      "dp",
      "binary-search",
      "subsequence"
    ]
  },
  {
    "id": "dsa-longest-common-subsequence",
    "topic": "dsa-essentials",
    "lecture": "dynamic-programming",
    "q": "Find the length of the longest common subsequence of two strings.",
    "level": "medium",
    "kind": "coding",
    "round": "technical",
    "companies": [
      "amazon",
      "google",
      "microsoft",
      "adobe",
      "uber",
      "flipkart",
      "atlassian",
      "tcs"
    ],
    "mins": 15,
    "short": "Build a 2D table where dp[i][j] is the LCS length of the first i characters of a and the first j of b. If the characters match, dp[i][j] = dp[i-1][j-1] + 1; otherwise take the better of dp[i-1][j] and dp[i][j-1]. The answer is the bottom-right cell. It is O(m x n) time.",
    "answer": [
      {
        "t": "p",
        "text": "Trying every subsequence of one string against the other costs 2^m. Notice the problem breaks into smaller copies of itself: compare the **last characters**. If they match, they extend the LCS of both prefixes. If they do not, at least one of them is not in the LCS, so drop one and take the better result."
      },
      {
        "t": "callout",
        "kind": "remember",
        "title": "Recurrence",
        "text": "a[i-1] == b[j-1]: dp[i][j] = dp[i-1][j-1] + 1. Otherwise: dp[i][j] = max(dp[i-1][j], dp[i][j-1]). The first row and column are 0 (an empty string has nothing in common)."
      },
      {
        "t": "diagram",
        "kind": "cells",
        "title": "a = \"abcde\" (rows), b = \"ace\" (columns). Each row lists dp for columns \"\", a, c, e",
        "rows": [
          {
            "label": "\"\"",
            "cells": [
              0,
              0,
              0,
              0
            ]
          },
          {
            "label": "a",
            "cells": [
              0,
              1,
              1,
              1
            ]
          },
          {
            "label": "b",
            "cells": [
              0,
              1,
              1,
              1
            ]
          },
          {
            "label": "c",
            "cells": [
              0,
              1,
              2,
              2
            ]
          },
          {
            "label": "d",
            "cells": [
              0,
              1,
              2,
              2
            ]
          },
          {
            "label": "e",
            "cells": [
              0,
              1,
              2,
              3
            ],
            "highlight": [
              3
            ],
            "pointers": [
              {
                "index": 3,
                "label": "LCS = 3 (\"ace\")"
              }
            ]
          }
        ]
      },
      {
        "t": "codetabs",
        "tabs": [
          {
            "label": "JavaScript",
            "lang": "js",
            "code": "function longestCommonSubsequence(a, b) {\n  const m = a.length, n = b.length;\n  const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));\n  for (let i = 1; i <= m; i++) {\n    for (let j = 1; j <= n; j++) {\n      if (a[i - 1] === b[j - 1]) dp[i][j] = dp[i - 1][j - 1] + 1;       // match extends the diagonal\n      else dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]);            // skip one character\n    }\n  }\n  return dp[m][n];\n}\n\nconsole.log(longestCommonSubsequence('abcde', 'ace'), longestCommonSubsequence('abc', 'def'));",
            "notes": [
              {
                "line": 3,
                "text": "One extra row and column of zeros for the empty prefixes."
              },
              {
                "line": 6,
                "text": "dp is 1-based, strings are 0-based, so compare index i - 1."
              },
              {
                "line": 6,
                "text": "A matching pair adds one to the best of both shorter prefixes."
              },
              {
                "line": 7,
                "text": "No match: drop the last character of a, or of b, whichever is better."
              }
            ]
          },
          {
            "label": "Python",
            "lang": "python",
            "code": "def longest_common_subsequence(a, b):\n    m, n = len(a), len(b)\n    dp = [[0] * (n + 1) for _ in range(m + 1)]\n    for i in range(1, m + 1):\n        for j in range(1, n + 1):\n            if a[i - 1] == b[j - 1]:\n                dp[i][j] = dp[i - 1][j - 1] + 1\n            else:\n                dp[i][j] = max(dp[i - 1][j], dp[i][j - 1])\n    return dp[m][n]\n\nprint(longest_common_subsequence('abcde', 'ace'), longest_common_subsequence('abc', 'def'))"
          },
          {
            "label": "Java",
            "lang": "java",
            "code": "class Solution {\n    static int longestCommonSubsequence(String a, String b) {\n        int m = a.length(), n = b.length();\n        int[][] dp = new int[m + 1][n + 1];\n        for (int i = 1; i <= m; i++) {\n            for (int j = 1; j <= n; j++) {\n                if (a.charAt(i - 1) == b.charAt(j - 1)) dp[i][j] = dp[i - 1][j - 1] + 1;\n                else dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]);\n            }\n        }\n        return dp[m][n];\n    }\n\n    public static void main(String[] args) {\n        System.out.println(longestCommonSubsequence(\"abcde\", \"ace\") + \" \" + longestCommonSubsequence(\"abc\", \"def\"));\n    }\n}"
          }
        ]
      },
      {
        "t": "callout",
        "kind": "tip",
        "title": "Improve and extend",
        "text": "Each row only needs the previous row, so space can drop to O(min(m, n)). To print the subsequence itself, walk back from dp[m][n]: on a match go diagonally and record the character, otherwise move toward the larger neighbour. Do not confuse subsequence (can skip) with substring (must be contiguous)."
      }
    ],
    "followups": [
      "Reduce the space to a single row.",
      "Print the actual subsequence, not only its length.",
      "How do you find the longest common substring? What changes in the recurrence?"
    ],
    "complexity": {
      "time": "O(m x n)",
      "space": "O(m x n)"
    },
    "tags": [
      "dp",
      "strings",
      "2d-dp"
    ]
  },
  {
    "id": "dsa-edit-distance",
    "topic": "dsa-essentials",
    "lecture": "dp-advanced-patterns",
    "q": "Given two strings, find the minimum number of insert, delete and replace operations to convert one into the other (edit distance).",
    "level": "hard",
    "kind": "coding",
    "round": "technical",
    "companies": [
      "google",
      "amazon",
      "microsoft",
      "meta",
      "adobe",
      "uber",
      "atlassian",
      "flipkart"
    ],
    "mins": 20,
    "short": "Use a table where dp[i][j] is the edit distance between the first i characters of a and the first j of b. If the last characters match, copy dp[i-1][j-1]. Otherwise take 1 plus the minimum of delete (dp[i-1][j]), insert (dp[i][j-1]) and replace (dp[i-1][j-1]). The answer is dp[m][n], in O(m x n).",
    "answer": [
      {
        "t": "p",
        "text": "Each cell asks: what is the cheapest way to turn this prefix of a into that prefix of b? The first row and column are the base cases: turning an empty string into j characters needs j inserts, and i characters into an empty string needs i deletes. The three neighbours of a cell map to the three operations."
      },
      {
        "t": "callout",
        "kind": "remember",
        "title": "Recurrence",
        "text": "If a[i-1] == b[j-1]: dp[i][j] = dp[i-1][j-1]. Else: dp[i][j] = 1 + min(dp[i-1][j] (delete), dp[i][j-1] (insert), dp[i-1][j-1] (replace))."
      },
      {
        "t": "diagram",
        "kind": "cells",
        "title": "a = \"horse\" (rows), b = \"ros\" (columns \"\", r, o, s)",
        "rows": [
          {
            "label": "\"\"",
            "cells": [
              0,
              1,
              2,
              3
            ]
          },
          {
            "label": "h",
            "cells": [
              1,
              1,
              2,
              3
            ]
          },
          {
            "label": "o",
            "cells": [
              2,
              2,
              1,
              2
            ]
          },
          {
            "label": "r",
            "cells": [
              3,
              2,
              2,
              2
            ]
          },
          {
            "label": "s",
            "cells": [
              4,
              3,
              3,
              2
            ]
          },
          {
            "label": "e",
            "cells": [
              5,
              4,
              4,
              3
            ],
            "highlight": [
              3
            ],
            "pointers": [
              {
                "index": 3,
                "label": "3 edits"
              }
            ]
          }
        ]
      },
      {
        "t": "codetabs",
        "tabs": [
          {
            "label": "JavaScript",
            "lang": "js",
            "code": "function minDistance(a, b) {\n  const m = a.length, n = b.length;\n  const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));\n  for (let i = 0; i <= m; i++) dp[i][0] = i;       // delete everything\n  for (let j = 0; j <= n; j++) dp[0][j] = j;       // insert everything\n\n  for (let i = 1; i <= m; i++) {\n    for (let j = 1; j <= n; j++) {\n      if (a[i - 1] === b[j - 1]) dp[i][j] = dp[i - 1][j - 1];\n      else dp[i][j] = 1 + Math.min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]);\n    }\n  }\n  return dp[m][n];\n}\n\nconsole.log(minDistance('horse', 'ros'), minDistance('intention', 'execution'), minDistance('', 'abc'));",
            "notes": [
              {
                "line": 4,
                "text": "Base case: turning i characters into nothing costs i deletes."
              },
              {
                "line": 5,
                "text": "Base case: building j characters from nothing costs j inserts."
              },
              {
                "line": 9,
                "text": "Equal characters cost nothing, so carry over the diagonal."
              },
              {
                "line": 10,
                "text": "Up is delete, left is insert, diagonal is replace."
              }
            ]
          },
          {
            "label": "Python",
            "lang": "python",
            "code": "def min_distance(a, b):\n    m, n = len(a), len(b)\n    dp = [[0] * (n + 1) for _ in range(m + 1)]\n    for i in range(m + 1):\n        dp[i][0] = i\n    for j in range(n + 1):\n        dp[0][j] = j\n    for i in range(1, m + 1):\n        for j in range(1, n + 1):\n            if a[i - 1] == b[j - 1]:\n                dp[i][j] = dp[i - 1][j - 1]\n            else:\n                dp[i][j] = 1 + min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1])\n    return dp[m][n]\n\nprint(min_distance('horse', 'ros'), min_distance('intention', 'execution'), min_distance('', 'abc'))"
          },
          {
            "label": "Java",
            "lang": "java",
            "code": "class Solution {\n    static int minDistance(String a, String b) {\n        int m = a.length(), n = b.length();\n        int[][] dp = new int[m + 1][n + 1];\n        for (int i = 0; i <= m; i++) dp[i][0] = i;\n        for (int j = 0; j <= n; j++) dp[0][j] = j;\n        for (int i = 1; i <= m; i++) {\n            for (int j = 1; j <= n; j++) {\n                if (a.charAt(i - 1) == b.charAt(j - 1)) dp[i][j] = dp[i - 1][j - 1];\n                else dp[i][j] = 1 + Math.min(dp[i - 1][j - 1], Math.min(dp[i - 1][j], dp[i][j - 1]));\n            }\n        }\n        return dp[m][n];\n    }\n\n    public static void main(String[] args) {\n        System.out.println(minDistance(\"horse\", \"ros\") + \" \" + minDistance(\"intention\", \"execution\") + \" \" + minDistance(\"\", \"abc\"));\n    }\n}"
          }
        ]
      },
      {
        "t": "callout",
        "kind": "interview",
        "title": "What a strong answer adds",
        "text": "Explain why a match needs no min(): matching the last characters is never worse than any edit. Mention the one-row optimisation (O(min(m, n)) space) and how to recover the operations by walking back from dp[m][n]. Real uses are spell checkers, DNA alignment and fuzzy search."
      }
    ],
    "followups": [
      "Reduce the space to O(n).",
      "Print the sequence of edits, not just the count.",
      "How would you change the costs if a replace costs 2 instead of 1?"
    ],
    "complexity": {
      "time": "O(m x n)",
      "space": "O(m x n)"
    },
    "tags": [
      "dp",
      "strings",
      "2d-dp"
    ]
  },
  {
    "id": "dsa-zero-one-knapsack",
    "topic": "dsa-essentials",
    "lecture": "dynamic-programming",
    "q": "Given item weights and values and a bag of capacity W, find the maximum total value you can carry. Each item can be taken at most once (0/1 knapsack).",
    "level": "medium",
    "kind": "coding",
    "round": "technical",
    "companies": [
      "amazon",
      "google",
      "microsoft",
      "adobe",
      "flipkart",
      "phonepe",
      "tcs",
      "infosys"
    ],
    "mins": 15,
    "short": "Let dp[w] be the best value with capacity w. For each item, update the array from high capacity down to the item weight: dp[w] = max(dp[w], dp[w - weight] + value). Going downward makes sure each item is used only once. It is O(n x W) time and O(W) space.",
    "answer": [
      {
        "t": "p",
        "text": "Greedy by value per weight fails for 0/1 items because you cannot take a fraction of an item. For each item there are only two choices, **take it or leave it**, and the best result depends on the remaining capacity. That is a classic DP over (item, capacity)."
      },
      {
        "t": "callout",
        "kind": "remember",
        "title": "Recurrence",
        "text": "dp[i][w] = max(dp[i-1][w] (skip item i), dp[i-1][w - wt[i]] + val[i] (take it, if wt[i] <= w)). Rolling it into one array means looping w from W down to wt[i]."
      },
      {
        "t": "diagram",
        "kind": "cells",
        "title": "weights [1, 3, 4, 5], values [1, 4, 5, 7], capacity 7. dp after each item, capacity 0 to 7",
        "rows": [
          {
            "label": "start",
            "cells": [
              0,
              0,
              0,
              0,
              0,
              0,
              0,
              0
            ]
          },
          {
            "label": "+ item (1, 1)",
            "cells": [
              0,
              1,
              1,
              1,
              1,
              1,
              1,
              1
            ]
          },
          {
            "label": "+ item (3, 4)",
            "cells": [
              0,
              1,
              1,
              4,
              5,
              5,
              5,
              5
            ]
          },
          {
            "label": "+ item (4, 5)",
            "cells": [
              0,
              1,
              1,
              4,
              5,
              6,
              6,
              9
            ]
          },
          {
            "label": "+ item (5, 7)",
            "cells": [
              0,
              1,
              1,
              4,
              5,
              7,
              8,
              9
            ],
            "highlight": [
              7
            ],
            "pointers": [
              {
                "index": 7,
                "label": "best = 9"
              }
            ]
          }
        ]
      },
      {
        "t": "codetabs",
        "tabs": [
          {
            "label": "JavaScript",
            "lang": "js",
            "code": "function knapsack(weights, values, capacity) {\n  const dp = new Array(capacity + 1).fill(0);\n  for (let i = 0; i < weights.length; i++) {\n    for (let w = capacity; w >= weights[i]; w--) {          // downward: use item i once\n      dp[w] = Math.max(dp[w], dp[w - weights[i]] + values[i]);\n    }\n  }\n  return dp[capacity];\n}\n\nconsole.log(knapsack([1, 3, 4, 5], [1, 4, 5, 7], 7), knapsack([2, 3], [3, 4], 1));",
            "notes": [
              {
                "line": 2,
                "text": "dp[w] holds the best value for capacity w. Zero items give zero value."
              },
              {
                "line": 4,
                "text": "Loop downward. Upward would reuse the same item many times (unbounded knapsack)."
              },
              {
                "line": 5,
                "text": "Take the item: best value of the leftover capacity plus this value."
              }
            ]
          },
          {
            "label": "Python",
            "lang": "python",
            "code": "def knapsack(weights, values, capacity):\n    dp = [0] * (capacity + 1)\n    for wt, val in zip(weights, values):\n        for w in range(capacity, wt - 1, -1):\n            dp[w] = max(dp[w], dp[w - wt] + val)\n    return dp[capacity]\n\nprint(knapsack([1, 3, 4, 5], [1, 4, 5, 7], 7), knapsack([2, 3], [3, 4], 1))"
          },
          {
            "label": "Java",
            "lang": "java",
            "code": "class Solution {\n    static int knapsack(int[] weights, int[] values, int capacity) {\n        int[] dp = new int[capacity + 1];\n        for (int i = 0; i < weights.length; i++) {\n            for (int w = capacity; w >= weights[i]; w--) {\n                dp[w] = Math.max(dp[w], dp[w - weights[i]] + values[i]);\n            }\n        }\n        return dp[capacity];\n    }\n\n    public static void main(String[] args) {\n        System.out.println(knapsack(new int[] { 1, 3, 4, 5 }, new int[] { 1, 4, 5, 7 }, 7) + \" \" + knapsack(new int[] { 2, 3 }, new int[] { 3, 4 }, 1));\n    }\n}"
          }
        ]
      },
      {
        "t": "callout",
        "kind": "mistake",
        "title": "Direction of the inner loop",
        "text": "The most common bug is looping capacity upward with a 1D array. That lets item i be used again in the same pass. Looping downward for 0/1, and upward for unlimited copies, is the one rule to remember. Many problems are disguised knapsack: subset sum, partition equal subset sum and target sum."
      }
    ],
    "followups": [
      "What changes for the unbounded knapsack, where items repeat?",
      "Solve Partition Equal Subset Sum using the same idea.",
      "Why is O(n x W) called pseudo-polynomial?"
    ],
    "complexity": {
      "time": "O(n x W)",
      "space": "O(W)"
    },
    "tags": [
      "dp",
      "knapsack",
      "subset-sum"
    ]
  },
  {
    "id": "dsa-word-break",
    "topic": "dsa-essentials",
    "lecture": "dynamic-programming",
    "q": "Given a string and a dictionary of words, can the string be split into a sequence of dictionary words?",
    "level": "medium",
    "kind": "coding",
    "round": "technical",
    "companies": [
      "amazon",
      "google",
      "meta",
      "microsoft",
      "uber",
      "flipkart",
      "swiggy",
      "adobe"
    ],
    "mins": 15,
    "short": "Let dp[i] mean \"the first i characters can be segmented\". dp[0] is true. For each i, check every split point j: if dp[j] is true and the substring from j to i is in the dictionary, dp[i] is true. The answer is dp[n]. With a hash set it is O(n squared) substring checks.",
    "answer": [
      {
        "t": "p",
        "text": "Trying all splits recursively repeats the same suffixes over and over and takes exponential time. The question for each prefix is simply: **is there a last word** that ends here and starts at a position where the prefix was already segmentable?"
      },
      {
        "t": "callout",
        "kind": "remember",
        "title": "Recurrence",
        "text": "dp[0] = true. dp[i] = true if there is a j < i with dp[j] true and s[j..i) in the dictionary."
      },
      {
        "t": "diagram",
        "kind": "cells",
        "title": "s = \"leetcode\", words = leet, code. dp[i] for i = 0 to 8",
        "rows": [
          {
            "label": "i",
            "cells": [
              0,
              1,
              2,
              3,
              4,
              5,
              6,
              7,
              8
            ]
          },
          {
            "label": "dp",
            "cells": [
              "T",
              "F",
              "F",
              "F",
              "T",
              "F",
              "F",
              "F",
              "T"
            ],
            "highlight": [
              4,
              8
            ],
            "pointers": [
              {
                "index": 4,
                "label": "leet"
              },
              {
                "index": 8,
                "label": "leet + code"
              }
            ]
          }
        ]
      },
      {
        "t": "codetabs",
        "tabs": [
          {
            "label": "JavaScript",
            "lang": "js",
            "code": "function wordBreak(s, wordDict) {\n  const words = new Set(wordDict);\n  const dp = new Array(s.length + 1).fill(false);\n  dp[0] = true;                                       // empty prefix is fine\n  for (let i = 1; i <= s.length; i++) {\n    for (let j = 0; j < i; j++) {\n      if (dp[j] && words.has(s.slice(j, i))) {        // last word is s[j..i)\n        dp[i] = true;\n        break;\n      }\n    }\n  }\n  return dp[s.length];\n}\n\nconsole.log(wordBreak('leetcode', ['leet', 'code']), wordBreak('catsandog', ['cats', 'dog', 'sand', 'and', 'cat']));",
            "notes": [
              {
                "line": 2,
                "text": "A set gives O(1) average word lookup."
              },
              {
                "line": 4,
                "text": "The empty prefix can always be segmented. It seeds the chain."
              },
              {
                "line": 7,
                "text": "A good prefix up to j, followed by a dictionary word, gives a good prefix up to i."
              },
              {
                "line": 9,
                "text": "One valid split is enough. Stop early."
              }
            ]
          },
          {
            "label": "Python",
            "lang": "python",
            "code": "def word_break(s, word_dict):\n    words = set(word_dict)\n    dp = [False] * (len(s) + 1)\n    dp[0] = True\n    for i in range(1, len(s) + 1):\n        for j in range(i):\n            if dp[j] and s[j:i] in words:\n                dp[i] = True\n                break\n    return dp[len(s)]\n\nprint(word_break('leetcode', ['leet', 'code']), word_break('catsandog', ['cats', 'dog', 'sand', 'and', 'cat']))"
          },
          {
            "label": "Java",
            "lang": "java",
            "code": "import java.util.*;\n\nclass Solution {\n    static boolean wordBreak(String s, List<String> wordDict) {\n        Set<String> words = new HashSet<>(wordDict);\n        boolean[] dp = new boolean[s.length() + 1];\n        dp[0] = true;\n        for (int i = 1; i <= s.length(); i++) {\n            for (int j = 0; j < i; j++) {\n                if (dp[j] && words.contains(s.substring(j, i))) {\n                    dp[i] = true;\n                    break;\n                }\n            }\n        }\n        return dp[s.length()];\n    }\n\n    public static void main(String[] args) {\n        System.out.println(wordBreak(\"leetcode\", Arrays.asList(\"leet\", \"code\")) + \" \" + wordBreak(\"catsandog\", Arrays.asList(\"cats\", \"dog\", \"sand\", \"and\", \"cat\")));\n    }\n}"
          }
        ]
      },
      {
        "t": "callout",
        "kind": "tip",
        "title": "Optimise and extend",
        "text": "Limit j to the maximum word length, because a word longer than that can never match. This turns the inner loop into O(maxLen). Word Break II asks for all sentences: use backtracking with memoization on the start index, and only after dp says a solution exists, to avoid exponential blowup on failing inputs."
      }
    ],
    "followups": [
      "Return all possible sentences (Word Break II).",
      "Use a trie to speed up the dictionary check.",
      "How do you cut the inner loop using the longest word length?"
    ],
    "complexity": {
      "time": "O(n^2)",
      "space": "O(n)"
    },
    "tags": [
      "dp",
      "strings",
      "hashing"
    ]
  },
  {
    "id": "dsa-jump-game",
    "topic": "dsa-essentials",
    "lecture": "sorting-greedy-intervals",
    "q": "Each array element is the maximum jump length from that position. Starting at index 0, can you reach the last index?",
    "level": "medium",
    "kind": "coding",
    "round": "online-test",
    "companies": [
      "amazon",
      "google",
      "microsoft",
      "meta",
      "adobe",
      "flipkart",
      "tcs",
      "infosys",
      "growth-startup"
    ],
    "mins": 8,
    "short": "Be greedy: scan left to right and track the farthest index you can reach so far. If you ever stand on an index beyond that farthest reach, you are stuck and the answer is false. If the farthest reach covers the last index, return true. It is O(n) time and O(1) space.",
    "answer": [
      {
        "t": "p",
        "text": "A DP over every position works in O(n squared), and plain recursion is exponential. The greedy insight: you do not care **how** you reach a cell, only whether it is reachable. Reachable cells always form one continuous block from index 0, so a single number, the farthest reach, summarises everything."
      },
      {
        "t": "diagram",
        "kind": "cells",
        "title": "nums = [3, 2, 1, 0, 4]: reach grows to 3 and stops, index 4 is unreachable",
        "rows": [
          {
            "label": "nums",
            "cells": [
              3,
              2,
              1,
              0,
              4
            ]
          },
          {
            "label": "farthest",
            "cells": [
              3,
              3,
              3,
              3,
              "-"
            ],
            "highlight": [
              3
            ],
            "pointers": [
              {
                "index": 3,
                "label": "stuck at the 0"
              }
            ]
          }
        ]
      },
      {
        "t": "codetabs",
        "tabs": [
          {
            "label": "JavaScript",
            "lang": "js",
            "code": "function canJump(nums) {\n  let farthest = 0;\n  for (let i = 0; i < nums.length; i++) {\n    if (i > farthest) return false;               // cannot even stand here\n    farthest = Math.max(farthest, i + nums[i]);   // best jump from this index\n    if (farthest >= nums.length - 1) return true;\n  }\n  return true;\n}\n\nconsole.log(canJump([2, 3, 1, 1, 4]), canJump([3, 2, 1, 0, 4]), canJump([0]));",
            "notes": [
              {
                "line": 2,
                "text": "Furthest index reachable using the positions seen so far."
              },
              {
                "line": 4,
                "text": "A gap that no earlier jump can cross. The answer is false."
              },
              {
                "line": 5,
                "text": "From index i you can reach up to i + nums[i]."
              }
            ]
          },
          {
            "label": "Python",
            "lang": "python",
            "code": "def can_jump(nums):\n    farthest = 0\n    for i, jump in enumerate(nums):\n        if i > farthest:\n            return False\n        farthest = max(farthest, i + jump)\n        if farthest >= len(nums) - 1:\n            return True\n    return True\n\nprint(can_jump([2, 3, 1, 1, 4]), can_jump([3, 2, 1, 0, 4]), can_jump([0]))"
          },
          {
            "label": "Java",
            "lang": "java",
            "code": "class Solution {\n    static boolean canJump(int[] nums) {\n        int farthest = 0;\n        for (int i = 0; i < nums.length; i++) {\n            if (i > farthest) return false;\n            farthest = Math.max(farthest, i + nums[i]);\n            if (farthest >= nums.length - 1) return true;\n        }\n        return true;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(canJump(new int[] { 2, 3, 1, 1, 4 }) + \" \" + canJump(new int[] { 3, 2, 1, 0, 4 }) + \" \" + canJump(new int[] { 0 }));\n    }\n}"
          }
        ]
      },
      {
        "t": "callout",
        "kind": "interview",
        "title": "Why greedy is correct, and the follow-up",
        "text": "Say the invariant out loud: all indices up to farthest are reachable. The classic follow-up, Jump Game II, asks for the minimum number of jumps: do a BFS-style sweep, where each \"level\" is the range reachable with one more jump, and count the levels. A single-element array is already at the end, so it returns true even if the value is 0."
      }
    ],
    "followups": [
      "Find the minimum number of jumps to reach the end (Jump Game II).",
      "Why is the greedy choice safe here, when it fails for Coin Change?",
      "What if you can also jump backwards (Jump Game III)?"
    ],
    "complexity": {
      "time": "O(n)",
      "space": "O(1)"
    },
    "tags": [
      "greedy",
      "arrays"
    ]
  },
  {
    "id": "dsa-meeting-rooms-minimum-platforms",
    "topic": "dsa-essentials",
    "lecture": "sorting-greedy-intervals",
    "q": "Given meeting time intervals, find the minimum number of rooms required. (The same idea gives the minimum number of railway platforms.)",
    "level": "medium",
    "kind": "coding",
    "round": "online-test",
    "companies": [
      "amazon",
      "google",
      "meta",
      "microsoft",
      "uber",
      "atlassian",
      "flipkart",
      "swiggy",
      "tcs"
    ],
    "mins": 12,
    "short": "Sort the start times and the end times separately. Walk through the starts with two pointers: if the next meeting starts before the earliest unfinished one ends, you need another room; otherwise a room frees up and you reuse it. The answer is the largest number of overlapping meetings. It is O(n log n) for sorting.",
    "answer": [
      {
        "t": "p",
        "text": "You never need to know **which** meeting uses which room. You only need the peak number of meetings happening at the same moment. Sorting starts and ends independently gives a timeline of \"someone arrives\" and \"someone leaves\" events."
      },
      {
        "t": "steps",
        "items": [
          {
            "title": "Meetings [0,30], [5,10], [15,20]",
            "text": "starts = [0, 5, 15], ends = [10, 20, 30]. Rooms = 0, end pointer at 10."
          },
          {
            "title": "Start 0",
            "text": "0 < 10, so a new room is needed. Rooms = 1."
          },
          {
            "title": "Start 5",
            "text": "5 < 10, so another room. Rooms = 2."
          },
          {
            "title": "Start 15",
            "text": "15 >= 10: the meeting ending at 10 has left, so reuse its room. Rooms stay 2. The answer is 2."
          }
        ]
      },
      {
        "t": "codetabs",
        "tabs": [
          {
            "label": "JavaScript",
            "lang": "js",
            "code": "function minMeetingRooms(intervals) {\n  const starts = intervals.map((x) => x[0]).sort((a, b) => a - b);\n  const ends = intervals.map((x) => x[1]).sort((a, b) => a - b);\n  let rooms = 0, e = 0;\n  for (let s = 0; s < starts.length; s++) {\n    if (starts[s] < ends[e]) rooms++;   // nobody has left yet: new room\n    else e++;                           // a meeting ended: reuse its room\n  }\n  return rooms;\n}\n\nconsole.log(minMeetingRooms([[0, 30], [5, 10], [15, 20]]), minMeetingRooms([[7, 10], [2, 4]]));",
            "notes": [
              {
                "line": 2,
                "text": "Always pass a numeric comparator. The default sort compares as strings."
              },
              {
                "line": 6,
                "text": "If the next meeting begins before the earliest end, rooms must grow. Use <= for platforms (see below)."
              },
              {
                "line": 7,
                "text": "Reusing a room means moving to the next earliest end time."
              }
            ]
          },
          {
            "label": "Python",
            "lang": "python",
            "code": "def min_meeting_rooms(intervals):\n    starts = sorted(x[0] for x in intervals)\n    ends = sorted(x[1] for x in intervals)\n    rooms = e = 0\n    for s in range(len(starts)):\n        if starts[s] < ends[e]:\n            rooms += 1\n        else:\n            e += 1\n    return rooms\n\nprint(min_meeting_rooms([[0, 30], [5, 10], [15, 20]]), min_meeting_rooms([[7, 10], [2, 4]]))"
          },
          {
            "label": "Java",
            "lang": "java",
            "code": "import java.util.*;\n\nclass Solution {\n    static int minMeetingRooms(int[][] intervals) {\n        int n = intervals.length;\n        int[] starts = new int[n], ends = new int[n];\n        for (int i = 0; i < n; i++) { starts[i] = intervals[i][0]; ends[i] = intervals[i][1]; }\n        Arrays.sort(starts);\n        Arrays.sort(ends);\n        int rooms = 0, e = 0;\n        for (int s = 0; s < n; s++) {\n            if (starts[s] < ends[e]) rooms++;\n            else e++;\n        }\n        return rooms;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(minMeetingRooms(new int[][] { {0, 30}, {5, 10}, {15, 20} }) + \" \" + minMeetingRooms(new int[][] { {7, 10}, {2, 4} }));\n    }\n}"
          }
        ]
      },
      {
        "t": "callout",
        "kind": "tip",
        "title": "Minimum platforms is the same problem",
        "text": "For trains, an arrival at the same minute as a departure still needs a separate platform, so compare with <= instead of <. With the two-pointer code that means arrival <= departure adds a platform. An equivalent solution sorts intervals by start and keeps a min-heap of end times: pop if the earliest end is <= the new start, push the new end, and the heap size at the end is the answer."
      }
    ],
    "followups": [
      "Solve it with a min-heap of end times.",
      "Can a person attend all meetings (Meeting Rooms I)?",
      "Return the actual room assignment for each meeting."
    ],
    "complexity": {
      "time": "O(n log n)",
      "space": "O(n)"
    },
    "tags": [
      "greedy",
      "intervals",
      "sorting"
    ]
  },
  {
    "id": "dsa-implement-trie",
    "topic": "dsa-essentials",
    "lecture": "tries",
    "q": "Implement a trie (prefix tree) with insert, search and startsWith.",
    "level": "medium",
    "kind": "coding",
    "round": "technical",
    "companies": [
      "google",
      "amazon",
      "microsoft",
      "meta",
      "uber",
      "flipkart",
      "swiggy",
      "adobe"
    ],
    "mins": 15,
    "short": "A trie stores words character by character: each node has a map of children and a flag that marks the end of a word. Insert and search walk one node per character, so each costs O(L) for a word of length L, independent of how many words are stored. startsWith is the same walk without checking the end flag.",
    "answer": [
      {
        "t": "p",
        "text": "A hash set can answer \"is this exact word stored?\" but not \"does any word start with this prefix?\" without scanning everything. A trie shares prefixes between words, so prefix questions become a **single walk down the tree**. This powers autocomplete, spell checkers and IP routing."
      },
      {
        "t": "diagram",
        "kind": "tree",
        "title": "Trie holding \"app\" and \"apple\" (green = a word ends here)",
        "root": {
          "label": "root",
          "children": [
            {
              "label": "a",
              "children": [
                {
                  "label": "p",
                  "children": [
                    {
                      "label": "p (end: app)",
                      "tone": "green",
                      "children": [
                        {
                          "label": "l",
                          "children": [
                            {
                              "label": "e (end: apple)",
                              "tone": "green"
                            }
                          ]
                        }
                      ]
                    }
                  ]
                }
              ]
            }
          ]
        }
      },
      {
        "t": "codetabs",
        "tabs": [
          {
            "label": "JavaScript",
            "lang": "js",
            "code": "class TrieNode {\n  constructor() { this.children = new Map(); this.isEnd = false; }\n}\n\nclass Trie {\n  constructor() { this.root = new TrieNode(); }\n\n  insert(word) {\n    let node = this.root;\n    for (const ch of word) {\n      if (!node.children.has(ch)) node.children.set(ch, new TrieNode());\n      node = node.children.get(ch);\n    }\n    node.isEnd = true;                       // marks a complete word\n  }\n\n  #walk(text) {\n    let node = this.root;\n    for (const ch of text) {\n      node = node.children.get(ch);\n      if (!node) return null;\n    }\n    return node;\n  }\n\n  search(word) { const n = this.#walk(word); return n !== null && n.isEnd; }\n  startsWith(prefix) { return this.#walk(prefix) !== null; }\n}\n\nconst t = new Trie();\nt.insert('apple');\nconsole.log(t.search('apple'), t.search('app'), t.startsWith('app'));\nt.insert('app');\nconsole.log(t.search('app'));",
            "notes": [
              {
                "line": 2,
                "text": "Each node maps a character to its child. For lowercase-only input, an array of 26 is faster."
              },
              {
                "line": 14,
                "text": "\"app\" is a prefix of \"apple\" but only a word if this flag is set."
              },
              {
                "line": 21,
                "text": "Missing child means no stored word has this prefix."
              },
              {
                "line": 26,
                "text": "search needs the end flag, startsWith does not."
              }
            ]
          },
          {
            "label": "Python",
            "lang": "python",
            "code": "class TrieNode:\n    def __init__(self):\n        self.children = {}\n        self.is_end = False\n\nclass Trie:\n    def __init__(self):\n        self.root = TrieNode()\n\n    def insert(self, word):\n        node = self.root\n        for ch in word:\n            node = node.children.setdefault(ch, TrieNode())\n        node.is_end = True\n\n    def _walk(self, text):\n        node = self.root\n        for ch in text:\n            node = node.children.get(ch)\n            if node is None:\n                return None\n        return node\n\n    def search(self, word):\n        node = self._walk(word)\n        return node is not None and node.is_end\n\n    def starts_with(self, prefix):\n        return self._walk(prefix) is not None\n\nt = Trie()\nt.insert('apple')\nprint(t.search('apple'), t.search('app'), t.starts_with('app'))\nt.insert('app')\nprint(t.search('app'))"
          },
          {
            "label": "Java",
            "lang": "java",
            "code": "import java.util.*;\n\nclass Solution {\n    static class TrieNode {\n        Map<Character, TrieNode> children = new HashMap<>();\n        boolean isEnd;\n    }\n\n    static class Trie {\n        private final TrieNode root = new TrieNode();\n\n        void insert(String word) {\n            TrieNode node = root;\n            for (char ch : word.toCharArray()) {\n                node = node.children.computeIfAbsent(ch, k -> new TrieNode());\n            }\n            node.isEnd = true;\n        }\n\n        private TrieNode walk(String text) {\n            TrieNode node = root;\n            for (char ch : text.toCharArray()) {\n                node = node.children.get(ch);\n                if (node == null) return null;\n            }\n            return node;\n        }\n\n        boolean search(String word) { TrieNode n = walk(word); return n != null && n.isEnd; }\n        boolean startsWith(String prefix) { return walk(prefix) != null; }\n    }\n\n    public static void main(String[] args) {\n        Trie t = new Trie();\n        t.insert(\"apple\");\n        System.out.println(t.search(\"apple\") + \" \" + t.search(\"app\") + \" \" + t.startsWith(\"app\"));\n        t.insert(\"app\");\n        System.out.println(t.search(\"app\"));\n    }\n}"
          }
        ]
      },
      {
        "t": "callout",
        "kind": "interview",
        "title": "Trade-offs to state",
        "text": "Time is O(L) per operation, but memory can be large: up to O(total characters x alphabet) with arrays. A hash map per node saves space for sparse data. Common follow-ups are returning all words with a prefix (DFS from the prefix node), a wildcard search with \".\" (DFS over children), and Word Search II, where a trie prunes the grid search."
      }
    ],
    "followups": [
      "Return all words that start with a given prefix (autocomplete).",
      "Support a wildcard character \".\" in search.",
      "How would you delete a word from the trie?"
    ],
    "complexity": {
      "time": "O(L) per operation",
      "space": "O(total characters)"
    },
    "tags": [
      "trie",
      "design",
      "strings"
    ]
  },
  {
    "id": "dsa-lru-cache",
    "topic": "dsa-essentials",
    "lecture": "linked-lists-stacks-queues",
    "q": "Design an LRU (Least Recently Used) cache with get and put, both in O(1) time.",
    "level": "hard",
    "kind": "coding",
    "round": "machine-coding",
    "companies": [
      "amazon",
      "google",
      "microsoft",
      "meta",
      "uber",
      "flipkart",
      "swiggy",
      "phonepe",
      "atlassian"
    ],
    "mins": 25,
    "short": "Combine a hash map with a doubly linked list. The map gives O(1) access to any node by key, and the list keeps nodes in usage order: most recent at the front, least recent at the back. On get or put, move the node to the front. When the cache is full, evict the node at the back. Every operation is O(1).",
    "answer": [
      {
        "t": "p",
        "text": "A hash map alone is fast but has no idea about order. A list alone knows the order but needs O(n) to find a key. The two structures cover for each other: the map points **into** the list. A doubly linked list matters because removing a node from the middle needs its previous pointer, and sentinel head and tail nodes remove all the null checks."
      },
      {
        "t": "diagram",
        "kind": "flow",
        "title": "Order of the list, capacity 2, after put(1), put(2), get(1)",
        "direction": "row",
        "steps": [
          {
            "label": "head",
            "sub": "sentinel",
            "tone": "gray"
          },
          {
            "label": "key 1",
            "sub": "most recent",
            "tone": "green"
          },
          {
            "label": "key 2",
            "sub": "least recent: evicted next",
            "tone": "amber"
          },
          {
            "label": "tail",
            "sub": "sentinel",
            "tone": "gray"
          }
        ],
        "edges": [
          "",
          "",
          ""
        ]
      },
      {
        "t": "codetabs",
        "tabs": [
          {
            "label": "JavaScript",
            "lang": "js",
            "code": "class Node {\n  constructor(key, val) { this.key = key; this.val = val; this.prev = null; this.next = null; }\n}\n\nclass LRUCache {\n  constructor(capacity) {\n    this.cap = capacity;\n    this.map = new Map();                        // key -> Node\n    this.head = new Node(0, 0);                  // sentinel: most recent side\n    this.tail = new Node(0, 0);                  // sentinel: least recent side\n    this.head.next = this.tail;\n    this.tail.prev = this.head;\n  }\n  #remove(node) { node.prev.next = node.next; node.next.prev = node.prev; }\n  #addFront(node) {\n    node.next = this.head.next; node.prev = this.head;\n    this.head.next.prev = node; this.head.next = node;\n  }\n  get(key) {\n    const node = this.map.get(key);\n    if (!node) return -1;\n    this.#remove(node); this.#addFront(node);    // now most recently used\n    return node.val;\n  }\n  put(key, val) {\n    if (this.map.has(key)) this.#remove(this.map.get(key));\n    const node = new Node(key, val);\n    this.map.set(key, node);\n    this.#addFront(node);\n    if (this.map.size > this.cap) {\n      const lru = this.tail.prev;                // least recently used\n      this.#remove(lru);\n      this.map.delete(lru.key);\n    }\n  }\n}\n\nconst c = new LRUCache(2);\nc.put(1, 1); c.put(2, 2);\nconst out = [c.get(1)];\nc.put(3, 3);                                      // evicts key 2\nout.push(c.get(2));\nc.put(4, 4);                                      // evicts key 1\nout.push(c.get(1), c.get(3), c.get(4));\nconsole.log(out.join(' '));",
            "notes": [
              {
                "line": 8,
                "text": "Direct access from a key to its list node."
              },
              {
                "line": 9,
                "text": "Sentinels mean insert and remove never need null checks."
              },
              {
                "line": 14,
                "text": "O(1) unlink because the node knows both its neighbours."
              },
              {
                "line": 31,
                "text": "The node just before the tail sentinel is the least recently used."
              },
              {
                "line": 33,
                "text": "The node stores its key so the map entry can be deleted too."
              }
            ]
          },
          {
            "label": "Python",
            "lang": "python",
            "code": "class Node:\n    def __init__(self, key=0, val=0):\n        self.key, self.val = key, val\n        self.prev = self.next = None\n\nclass LRUCache:\n    def __init__(self, capacity):\n        self.cap = capacity\n        self.map = {}\n        self.head, self.tail = Node(), Node()\n        self.head.next, self.tail.prev = self.tail, self.head\n\n    def _remove(self, node):\n        node.prev.next, node.next.prev = node.next, node.prev\n\n    def _add_front(self, node):\n        node.next, node.prev = self.head.next, self.head\n        self.head.next.prev = node\n        self.head.next = node\n\n    def get(self, key):\n        node = self.map.get(key)\n        if not node:\n            return -1\n        self._remove(node)\n        self._add_front(node)\n        return node.val\n\n    def put(self, key, val):\n        if key in self.map:\n            self._remove(self.map[key])\n        node = Node(key, val)\n        self.map[key] = node\n        self._add_front(node)\n        if len(self.map) > self.cap:\n            lru = self.tail.prev\n            self._remove(lru)\n            del self.map[lru.key]\n\nc = LRUCache(2)\nc.put(1, 1); c.put(2, 2)\nout = [c.get(1)]\nc.put(3, 3)\nout.append(c.get(2))\nc.put(4, 4)\nout += [c.get(1), c.get(3), c.get(4)]\nprint(*out)"
          },
          {
            "label": "Java",
            "lang": "java",
            "code": "import java.util.*;\n\nclass Solution {\n    static class Node {\n        int key, val;\n        Node prev, next;\n        Node(int key, int val) { this.key = key; this.val = val; }\n    }\n\n    static class LRUCache {\n        private final int cap;\n        private final Map<Integer, Node> map = new HashMap<>();\n        private final Node head = new Node(0, 0), tail = new Node(0, 0);\n\n        LRUCache(int capacity) {\n            this.cap = capacity;\n            head.next = tail;\n            tail.prev = head;\n        }\n\n        private void remove(Node node) { node.prev.next = node.next; node.next.prev = node.prev; }\n\n        private void addFront(Node node) {\n            node.next = head.next; node.prev = head;\n            head.next.prev = node; head.next = node;\n        }\n\n        int get(int key) {\n            Node node = map.get(key);\n            if (node == null) return -1;\n            remove(node); addFront(node);\n            return node.val;\n        }\n\n        void put(int key, int val) {\n            if (map.containsKey(key)) remove(map.get(key));\n            Node node = new Node(key, val);\n            map.put(key, node);\n            addFront(node);\n            if (map.size() > cap) {\n                Node lru = tail.prev;\n                remove(lru);\n                map.remove(lru.key);\n            }\n        }\n    }\n\n    public static void main(String[] args) {\n        LRUCache c = new LRUCache(2);\n        c.put(1, 1); c.put(2, 2);\n        List<Integer> out = new ArrayList<>();\n        out.add(c.get(1));\n        c.put(3, 3);\n        out.add(c.get(2));\n        c.put(4, 4);\n        out.add(c.get(1)); out.add(c.get(3)); out.add(c.get(4));\n        StringBuilder sb = new StringBuilder();\n        for (int v : out) sb.append(v).append(' ');\n        System.out.println(sb.toString().trim());\n    }\n}"
          }
        ]
      },
      {
        "t": "callout",
        "kind": "interview",
        "title": "Shortcuts and follow-ups",
        "text": "Java has LinkedHashMap with accessOrder = true and removeEldestEntry, and Python has OrderedDict with move_to_end. Interviewers often allow them only after you show the manual version, so know both. Likely follow-ups: make it thread-safe (a lock, or striped locks), add a TTL, or switch to LFU (least frequently used), which needs frequency buckets."
      }
    ],
    "followups": [
      "Implement it with LinkedHashMap or OrderedDict. When is that acceptable?",
      "How would you make it thread-safe without a single global lock?",
      "How does an LFU cache differ, and how do you get O(1) for it?"
    ],
    "complexity": {
      "time": "O(1) per operation",
      "space": "O(capacity)"
    },
    "tags": [
      "design",
      "hash-map",
      "linked-list",
      "cache"
    ]
  },
  {
    "id": "dsa-n-queens",
    "topic": "dsa-essentials",
    "lecture": "recursion-backtracking",
    "q": "Place n queens on an n x n chessboard so that no two queens attack each other. Return all distinct solutions.",
    "level": "hard",
    "kind": "coding",
    "round": "technical",
    "companies": [
      "google",
      "amazon",
      "microsoft",
      "meta",
      "apple",
      "adobe",
      "uber",
      "atlassian"
    ],
    "mins": 25,
    "short": "Place queens one row at a time with backtracking. For each row try every column, and skip a column if it is already under attack. Track used columns and both diagonals in sets (row - col and row + col are constant along a diagonal) so each safety check is O(1). Recurse to the next row, and undo the placement after returning.",
    "answer": [
      {
        "t": "p",
        "text": "Trying all n^n placements is hopeless. Two facts cut the search: exactly one queen goes in each row, and a partial placement that already has a conflict can be abandoned immediately. That pruning is the heart of **backtracking**: choose, explore, un-choose."
      },
      {
        "t": "table",
        "title": "How to detect an attack in O(1)",
        "head": [
          "Attack line",
          "Constant value",
          "Track with"
        ],
        "rows": [
          [
            "Same column",
            "col",
            "set of used columns"
          ],
          [
            "Diagonal going down-right",
            "row - col",
            "set of used values"
          ],
          [
            "Diagonal going down-left",
            "row + col",
            "set of used values"
          ]
        ]
      },
      {
        "t": "diagram",
        "kind": "cells",
        "title": "One solution for n = 4 (the queen column for each row)",
        "rows": [
          {
            "label": "row 0",
            "cells": [
              ".",
              "Q",
              ".",
              "."
            ],
            "highlight": [
              1
            ]
          },
          {
            "label": "row 1",
            "cells": [
              ".",
              ".",
              ".",
              "Q"
            ],
            "highlight": [
              3
            ]
          },
          {
            "label": "row 2",
            "cells": [
              "Q",
              ".",
              ".",
              "."
            ],
            "highlight": [
              0
            ]
          },
          {
            "label": "row 3",
            "cells": [
              ".",
              ".",
              "Q",
              "."
            ],
            "highlight": [
              2
            ]
          }
        ]
      },
      {
        "t": "codetabs",
        "tabs": [
          {
            "label": "JavaScript",
            "lang": "js",
            "code": "function solveNQueens(n) {\n  const cols = new Set(), diag1 = new Set(), diag2 = new Set();\n  const placement = [];                      // placement[row] = column of the queen\n  const solutions = [];\n\n  function place(row) {\n    if (row === n) {\n      solutions.push(placement.map((c) => '.'.repeat(c) + 'Q' + '.'.repeat(n - c - 1)));\n      return;\n    }\n    for (let c = 0; c < n; c++) {\n      if (cols.has(c) || diag1.has(row - c) || diag2.has(row + c)) continue;   // attacked\n      cols.add(c); diag1.add(row - c); diag2.add(row + c);\n      placement.push(c);\n      place(row + 1);\n      placement.pop();                                                         // backtrack\n      cols.delete(c); diag1.delete(row - c); diag2.delete(row + c);\n    }\n  }\n\n  place(0);\n  return solutions;\n}\n\nconsole.log(solveNQueens(4).length, solveNQueens(6).length, solveNQueens(8).length);\nconsole.log(solveNQueens(4)[0].join('/'));",
            "notes": [
              {
                "line": 7,
                "text": "All rows filled without a conflict: record a solution."
              },
              {
                "line": 12,
                "text": "Three O(1) checks: column, down-right diagonal, down-left diagonal."
              },
              {
                "line": 13,
                "text": "Choose: place the queen and mark its lines as attacked."
              },
              {
                "line": 16,
                "text": "Un-choose: undo exactly what was added, so the next column starts clean."
              }
            ]
          },
          {
            "label": "Python",
            "lang": "python",
            "code": "def solve_n_queens(n):\n    cols, diag1, diag2 = set(), set(), set()\n    placement, solutions = [], []\n\n    def place(row):\n        if row == n:\n            solutions.append(['.' * c + 'Q' + '.' * (n - c - 1) for c in placement])\n            return\n        for c in range(n):\n            if c in cols or (row - c) in diag1 or (row + c) in diag2:\n                continue\n            cols.add(c); diag1.add(row - c); diag2.add(row + c)\n            placement.append(c)\n            place(row + 1)\n            placement.pop()\n            cols.remove(c); diag1.remove(row - c); diag2.remove(row + c)\n\n    place(0)\n    return solutions\n\nprint(len(solve_n_queens(4)), len(solve_n_queens(6)), len(solve_n_queens(8)))\nprint('/'.join(solve_n_queens(4)[0]))"
          },
          {
            "label": "Java",
            "lang": "java",
            "code": "import java.util.*;\n\nclass Solution {\n    static List<List<String>> solutions;\n    static Set<Integer> cols, diag1, diag2;\n    static int[] placement;\n    static int n;\n\n    static List<List<String>> solveNQueens(int size) {\n        n = size;\n        solutions = new ArrayList<>();\n        cols = new HashSet<>(); diag1 = new HashSet<>(); diag2 = new HashSet<>();\n        placement = new int[n];\n        place(0);\n        return solutions;\n    }\n\n    static void place(int row) {\n        if (row == n) {\n            List<String> board = new ArrayList<>();\n            for (int c : placement) {\n                char[] line = new char[n];\n                Arrays.fill(line, '.');\n                line[c] = 'Q';\n                board.add(new String(line));\n            }\n            solutions.add(board);\n            return;\n        }\n        for (int c = 0; c < n; c++) {\n            if (cols.contains(c) || diag1.contains(row - c) || diag2.contains(row + c)) continue;\n            cols.add(c); diag1.add(row - c); diag2.add(row + c);\n            placement[row] = c;\n            place(row + 1);\n            cols.remove(c); diag1.remove(row - c); diag2.remove(row + c);\n        }\n    }\n\n    public static void main(String[] args) {\n        System.out.println(solveNQueens(4).size() + \" \" + solveNQueens(6).size() + \" \" + solveNQueens(8).size());\n        System.out.println(String.join(\"/\", solveNQueens(4).get(0)));\n    }\n}"
          }
        ]
      },
      {
        "t": "callout",
        "kind": "interview",
        "title": "Complexity and variations",
        "text": "The worst case is bounded by O(n!) because each row has fewer free columns than the last, and pruning makes it much faster in practice. If only the count is needed (N-Queens II), keep a counter instead of building boards, or use bitmasks for columns and diagonals, which is the fastest form. Known counts are 2 for n = 4, 92 for n = 8, and none for n = 2 or 3."
      }
    ],
    "followups": [
      "Return only the count of solutions (N-Queens II), using bitmasks.",
      "How would you solve Sudoku with the same backtracking template?",
      "Why does using one queen per row make the search so much smaller?"
    ],
    "complexity": {
      "time": "O(n!)",
      "space": "O(n)"
    },
    "tags": [
      "backtracking",
      "recursion",
      "sets"
    ]
  }
];
