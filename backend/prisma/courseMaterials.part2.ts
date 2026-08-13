import type { CourseCatalogEntry } from "./courseMaterials";

function L(
  overview: string,
  objectives: string[],
  reading: string,
  exercises: string[],
  keyTerms?: string[],
) {
  return { overview, objectives, reading, exercises, keyTerms };
}

export const COURSE_CATALOG_PART2: CourseCatalogEntry[] = [
  // ── 3. Python for Beginners ───────────────────────────────────────────────
  {
    title: "Python for Beginners",
    description:
      "A gentle, hands-on introduction to programming with Python — from syntax to small projects.",
    price: 0,
    references: [
      { label: "Programming with Python — full course primer", url: "https://www.youtube.com/watch?v=_uQrJ0TkZlc" },
      { label: "Python tutorials playlist (general reference)", url: "https://www.youtube.com/watch?v=YYXdXT2l-Gg" },
    ],
    weeks: [
      {
        topic: "Getting Started",
        lessons: [
          {
            title: "Installing Python & running scripts",
            material: L(
              "Install Python 3, use the REPL, and run your first .py script from the terminal.",
              [
                "Verify Python 3 with python3 --version",
                "Use the interactive REPL for quick experiments",
                "Run a script: python3 hello.py",
              ],
              `Download Python from python.org or use pyenv/homebrew. Always use Python 3 — Python 2 is deprecated.

The REPL (>>> prompt) is great for trying expressions: \`2 + 2\`, \`len("hi")\`.

Save code in \`hello.py\` and run \`python3 hello.py\`. Use a virtual environment (\`python3 -m venv .venv\`) per project to isolate dependencies.`,
              [
                "Create a virtual environment and activate it",
                "Write hello.py that prints your name and run it",
              ],
              ["REPL: read-eval-print loop for interactive Python", "venv: isolated Python environment per project"],
            ),
          },
          {
            title: "Your first program",
            material: L(
              "Write a simple program using print, input, and basic string formatting.",
              [
                "Use print() and input() for console I/O",
                "Format strings with f-strings",
                "Structure code with a main block",
              ],
              `print("Hello") outputs text. name = input("Your name? ") reads a line from the user.

f-strings: \`f"Hello, {name}!"\` embed variables cleanly.

Idiom: \`if __name__ == "__main__":\` runs code only when the file is executed directly, not imported.`,
              [
                "Build a greeter: ask name and favorite color, print a personalized message",
                "Add a main guard and call a greet() function from it",
              ],
              ["f-string: formatted string literal", "__name__ == '__main__': script entry point"],
            ),
          },
        ],
      },
      {
        topic: "Core Syntax",
        lessons: [
          {
            title: "Variables, numbers & strings",
            material: L(
              "Store data in variables and work with numeric and text types.",
              [
                "Assign variables and inspect types with type()",
                "Perform arithmetic and string operations",
                "Convert between str, int, and float",
              ],
              `Python is dynamically typed: x = 42 then x = "hi" is legal but often a smell.

Numbers: int, float. Division \`/\` is float; \`//\` is floor division. Strings are immutable.

Convert: \`int("42")\`, \`str(3.14)\`. Concatenate with \`+\` or use f-strings for mixed types.`,
              [
                "Calculate area of a circle from radius input (use math.pi)",
                "Split a full name string into first and last",
              ],
              ["Immutable: value cannot change in place (strings)", "Dynamic typing: types checked at runtime"],
            ),
          },
          {
            title: "Conditionals & loops",
            material: L(
              "Control program flow with if/elif/else, for, and while loops.",
              [
                "Write branching logic with comparison and boolean operators",
                "Iterate with for over ranges and collections",
                "Use while loops with clear exit conditions",
              ],
              `if/elif/else use indentation (4 spaces) for blocks — no braces.

for i in range(5): loops 0–4. for item in items: iterates collections.

while condition: repeats until false — beware infinite loops. break exits; continue skips iteration.`,
              [
                "Print FizzBuzz for 1–20 (classic interview warm-up)",
                "Sum numbers 1–100 using a for loop",
              ],
              ["Indentation: defines code blocks in Python", "range(): generates sequence of integers"],
            ),
          },
        ],
      },
      {
        topic: "Data Structures",
        lessons: [
          {
            title: "Lists & tuples",
            material: L(
              "Use ordered sequences: mutable lists and immutable tuples.",
              [
                "Create, index, slice, and append to lists",
                "Understand when to use tuples vs lists",
                "Use list comprehensions for concise transforms",
              ],
              `Lists: \`nums = [1, 2, 3]\`, \`nums.append(4)\`, \`nums[0]\`, \`nums[-1]\` (last).

Tuples: \`point = (10, 20)\` — fixed size, hashable, good for records.

Comprehension: \`squares = [x*x for x in range(10)]\`. Filter: \`[x for x in nums if x % 2 == 0]\`.`,
              [
                "Store 5 test scores in a list; print min, max, and average",
                "Use a comprehension to build a list of even squares under 100",
              ],
              ["Mutable: can change after creation (lists)", "Comprehension: compact list-building syntax"],
            ),
          },
          {
            title: "Dictionaries & sets",
            material: L(
              "Map keys to values with dicts and store unique items with sets.",
              [
                "Create and update dictionaries",
                "Iterate keys, values, and items",
                "Use sets for membership and deduplication",
              ],
              `Dict: \`user = {"name": "Sam", "grade": 10}\`, access \`user["name"]\` or \`user.get("email")\`.

Sets: \`{1, 2, 3}\` — unique, fast membership test. Union/intersection for comparisons.

JSON-like data is naturally represented as nested dicts and lists.`,
              [
                "Build a phonebook dict and look up 3 names",
                "Given two lists, find unique values appearing in both using sets",
              ],
              ["Key-value pair: dict entry", "Hashable: can be used in sets/dict keys"],
            ),
          },
        ],
      },
      {
        topic: "Functions & Modules",
        lessons: [
          {
            title: "Defining functions",
            material: L(
              "Encapsulate logic in reusable functions with parameters and return values.",
              [
                "Define functions with def",
                "Use default parameters and return multiple values via tuples",
                "Document functions with docstrings",
              ],
              `def area(radius): return 3.14159 * radius ** 2

Default args: \`def greet(name, greeting="Hello")\`. Avoid mutable defaults (\`def f(x=[])\` is a bug).

Docstrings: triple-quoted string right after def — documents purpose for help().`,
              [
                "Write is_palindrome(s) returning True/False",
                "Write a function returning min, max, and average of a number list",
              ],
              ["Parameter: input to a function", "Docstring: inline documentation string"],
            ),
          },
          {
            title: "Importing & using modules",
            material: L(
              "Organize code across files and leverage Python's standard library.",
              [
                "Import modules with import and from ... import",
                "Use math, random, and datetime from stdlib",
                "Structure a small multi-file project",
              ],
              `import math → math.sqrt(9). from datetime import date → date.today().

Your module \`utils.py\` can be imported: \`from utils import helper\` if on PYTHONPATH or same package.

pip installs third-party packages: \`pip install requests\` into active venv.`,
              [
                "Use random.choice to simulate rolling a die 100 times; count sixes",
                "Split code into main.py and helpers.py with one shared function",
              ],
              ["stdlib: Python's built-in module library", "pip: package installer for Python"],
            ),
          },
        ],
      },
      {
        topic: "Files & Errors",
        lessons: [
          {
            title: "Reading & writing files",
            material: L(
              "Persist data by reading and writing text files safely.",
              [
                "Open files with with open(...) as f",
                "Read full file, line by line, and write output",
                "Handle CSV-style simple data",
              ],
              `with open("data.txt", "r") as f: content = f.read() — with ensures file closes.

Modes: "r" read, "w" write (truncates), "a" append. Text vs binary: "rb", "wb".

Loop lines: for line in f: process(line.strip()).`,
              [
                "Read a text file and count lines, words, and characters",
                "Write a program that appends a timestamped log entry to log.txt",
              ],
              ["Context manager: with block auto-closes resources", "strip(): removes surrounding whitespace"],
            ),
          },
          {
            title: "Exceptions & debugging",
            material: L(
              "Handle errors with try/except and debug programs systematically.",
              [
                "Catch specific exceptions (ValueError, FileNotFoundError)",
                "Use try/except/else/finally appropriately",
                "Read tracebacks and use print debugging vs debugger",
              ],
              `try:
    n = int(input("Number: "))
except ValueError:
    print("Not a number")

Don't use bare except: — catch specific errors. finally runs cleanup always.

Traceback bottom = error type and message; read upward for call stack.`,
              [
                "Wrap file read in try/except for missing file with friendly message",
                "Intentionally cause an error and explain the traceback lines",
              ],
              ["Exception: runtime error disrupting normal flow", "Traceback: stack trace of where error occurred"],
            ),
          },
        ],
      },
      {
        topic: "Mini Projects",
        lessons: [
          {
            title: "A command-line to-do app",
            material: L(
              "Build a CLI to-do list with add, list, and complete commands.",
              [
                "Parse simple commands from input loop",
                "Persist tasks to a JSON file",
                "Structure code into small functions",
              ],
              `Loop: while True: cmd = input("> ").split(). Command pattern: add Buy milk, list, done 1.

Store tasks as list of dicts: \`[{"id": 1, "text": "...", "done": false}]\`. Save with json.dump on each change.

Separate: load_tasks(), save_tasks(), add_task(), list_tasks(), complete_task().`,
              [
                "Implement add and list for your to-do CLI",
                "Persist tasks to todos.json and reload on startup",
              ],
              ["CLI: command-line interface", "json module: serialize Python data to JSON"],
            ),
          },
          {
            title: "A simple number game",
            material: L(
              "Create a guess-the-number game with random targets and score tracking.",
              [
                "Generate random secret number in a range",
                "Give higher/lower hints until correct",
                "Track number of guesses",
              ],
              `import random; secret = random.randint(1, 100)

Loop guesses until correct. Validate input with try/except. Optional: limit attempts, difficulty levels.

Extend: play again prompt, high score file, two-player mode.`,
              [
                "Build guess-the-number with 7-attempt limit",
                "Add a replay loop and print best (lowest) guess count",
              ],
              ["random.randint(a,b): inclusive random integer", "Game loop: repeat until win/quit condition"],
            ),
          },
        ],
      },
    ],
  },

  // ── 4. Data Science Fundamentals ──────────────────────────────────────────
  {
    title: "Data Science Fundamentals",
    description:
      "Wrangle, analyze, and visualize data using NumPy, pandas, and Matplotlib.",
    price: 5900,
    references: [
      { label: "Data science explained — overview", url: "https://www.youtube.com/watch?v=ua-CiDNNj30" },
      { label: "pandas library introduction", url: "https://www.youtube.com/watch?v=vmEHCJofslg" },
    ],
    weeks: [
      {
        topic: "The Data Science Workflow",
        lessons: [
          {
            title: "What is data science?",
            material: L(
              "Understand the data science lifecycle from question to insight to communication.",
              [
                "Define data science and its relationship to statistics and engineering",
                "Outline steps: ask → acquire → clean → explore → model → communicate",
                "Identify roles: analyst, scientist, engineer",
              ],
              `Data science combines domain knowledge, statistics, and programming to extract insight from data.

Workflow: start with a business/scientific question, gather relevant data, clean inconsistencies, explore patterns (EDA), optionally build predictive models, and present findings stakeholders can act on.

Good data science is as much about asking the right question and communicating results as it is about algorithms.`,
              [
                "Pick a domain (sports, health, retail) and write one question data could answer",
                "Map that question to the six workflow steps with one sentence each",
              ],
              ["EDA: exploratory data analysis", "Stakeholder: person who uses your analysis"],
            ),
          },
          {
            title: "Setting up Jupyter & libraries",
            material: L(
              "Install JupyterLab and core libraries: NumPy, pandas, Matplotlib.",
              [
                "Launch JupyterLab or VS Code notebooks",
                "Import numpy as np, pandas as pd, matplotlib.pyplot as plt",
                "Run cells and save notebooks reproducibly",
              ],
              `Install: pip install jupyterlab numpy pandas matplotlib (in a venv).

Notebooks mix code, output, and markdown — great for exploration. Keep notebooks tidy: restart kernel & run all before sharing.

%matplotlib inline shows plots in notebook. Use requirements.txt for reproducibility.`,
              [
                "Create a notebook with imports and a one-line print confirming versions",
                "Add a markdown cell explaining your project goal",
              ],
              ["Kernel: engine that executes notebook cells", "Notebook: interactive document mixing code and prose"],
            ),
          },
        ],
      },
      {
        topic: "NumPy",
        lessons: [
          {
            title: "Arrays & vectorized operations",
            material: L(
              "Work with NumPy ndarrays for fast numerical computation.",
              [
                "Create arrays from lists and with np.arange, np.zeros",
                "Perform element-wise math without Python loops",
                "Understand shape and dtype",
              ],
              `np.array([1,2,3]) — homogeneous type, contiguous memory, C-speed operations.

Vectorized: a + b adds element-wise. a * 2 scales all elements. Faster than looping in pure Python.

Shape (rows, cols): arr.shape. Reshape: arr.reshape(3, 4) — total elements must match.`,
              [
                "Create a 5×5 array of zeros and set the diagonal to 1",
                "Compare time: Python loop sum vs np.sum on 1M elements (conceptually)",
              ],
              ["ndarray: n-dimensional NumPy array", "Vectorization: operations on whole arrays at once"],
            ),
          },
          {
            title: "Broadcasting & aggregation",
            material: L(
              "Apply broadcasting rules and aggregate data along axes.",
              [
                "Explain broadcasting when shapes differ",
                "Use np.mean, np.sum, axis=0 vs axis=1",
                "Index and slice arrays",
              ],
              `Broadcasting stretches smaller arrays to match larger without copying full data — e.g. subtract mean per column.

Aggregation: np.mean(arr, axis=0) averages down columns; axis=1 across rows.

Boolean indexing: arr[arr > 0] filters positives.`,
              [
                "Normalize each column of a 2D array to zero mean, unit variance",
                "Select all rows where column 2 > 10",
              ],
              ["Broadcasting: aligning array shapes for operations", "axis: dimension along which aggregation runs"],
            ),
          },
        ],
      },
      {
        topic: "pandas I",
        lessons: [
          {
            title: "Series & DataFrames",
            material: L(
              "Introduce pandas' core structures for labeled tabular data.",
              [
                "Create Series and DataFrame from dicts and CSV",
                "Inspect with head, info, describe",
                "Select columns and rows by label and position",
              ],
              `Series: 1D labeled array. DataFrame: 2D table — columns can differ in dtype.

pd.read_csv("data.csv") loads files. df.head(), df.info(), df.describe() for quick overview.

Selection: df["col"], df[["a","b"]], df.loc[row_label], df.iloc[0] (position).`,
              [
                "Load a CSV (or create a small DataFrame) and run describe()",
                "Select two columns and the first 10 rows",
              ],
              ["DataFrame: 2D labeled table in pandas", "loc/iloc: label-based vs integer-position indexing"],
            ),
          },
          {
            title: "Selecting & filtering data",
            material: L(
              "Filter rows with boolean masks and query-like conditions.",
              [
                "Build boolean filters with comparisons and & | ~",
                "Use isin, between, and str.contains for text",
                "Avoid chained indexing pitfalls",
              ],
              `Filter: df[df["age"] > 18]. Combine: (df["a"] > 0) & (df["b"] == "x") — use parentheses!

df[df["city"].isin(["Sydney", "Melbourne"])]

Prefer df.loc[mask, columns] for assignment to avoid SettingWithCopyWarning.`,
              [
                "Filter a dataset to one category and sort by a numeric column descending",
                "Count rows matching two combined conditions",
              ],
              ["Boolean mask: True/False array selecting rows", "SettingWithCopyWarning: pandas copy vs view caution"],
            ),
          },
        ],
      },
      {
        topic: "pandas II",
        lessons: [
          {
            title: "GroupBy & joins",
            material: L(
              "Summarize data by groups and combine tables with merge.",
              [
                "Use groupby().agg() for split-apply-combine",
                "Perform inner, left, and outer merges",
                "Handle duplicate keys thoughtfully",
              ],
              `df.groupby("department")["salary"].mean() — one metric per group.

agg: .agg({"salary": "mean", "id": "count"}). Multiple functions per column.

pd.merge(df1, df2, on="key", how="left") — how: inner, left, right, outer.`,
              [
                "Compute average score per student from a grades table",
                "Merge customers with orders on customer_id (left join)",
              ],
              ["GroupBy: split data by key, apply function, combine results", "merge: SQL-like join of DataFrames"],
            ),
          },
          {
            title: "Cleaning messy data",
            material: L(
              "Handle missing values, duplicates, inconsistent types, and bad strings.",
              [
                "Use fillna, dropna, and interpolate strategies",
                "Parse dates with pd.to_datetime",
                "Strip whitespace and standardize categories",
              ],
              `Missing: df.isna().sum() audit. dropna() removes rows; fillna(median) imputes.

Duplicates: df.duplicated().sum(), df.drop_duplicates().

astype, pd.to_numeric(errors="coerce") fixes bad strings. str.strip().str.lower() normalizes text.`,
              [
                "Clean a messy CSV: fix dates, drop duplicates, fill missing numeric with median",
                "Document every cleaning step in markdown cells",
              ],
              ["Imputation: filling missing values", "coerce: turn invalid parses into NaN"],
            ),
          },
        ],
      },
      {
        topic: "Visualization",
        lessons: [
          {
            title: "Plotting with Matplotlib",
            material: L(
              "Create line, bar, scatter, and histogram plots with labeled axes.",
              [
                "Plot with plt.plot, bar, scatter, hist",
                "Add titles, labels, legends, and tight_layout",
                "Save figures to PNG/PDF",
              ],
              `Basic: plt.plot(x, y); plt.xlabel("Time"); plt.ylabel("Value"); plt.title("Trend"); plt.show().

Subplots: fig, axes = plt.subplots(2, 1) for stacked charts.

Save: plt.savefig("chart.png", dpi=150, bbox_inches="tight").`,
              [
                "Plot monthly sales as a line chart with labeled axes",
                "Create a histogram of exam scores with 20 bins",
              ],
              ["Figure: top-level container for plots", "Axes: individual plot area within a figure"],
            ),
          },
          {
            title: "Telling stories with charts",
            material: L(
              "Choose chart types that match your message and avoid misleading visuals.",
              [
                "Match chart type to data type (trend, comparison, distribution, part-to-whole)",
                "Avoid chart junk and distorted axes",
                "Use color intentionally and accessibly",
              ],
              `Trends → line. Comparisons → bar. Relationship → scatter. Distribution → histogram/box.

Start y-axis at zero for bar charts unless there's a strong reason. Label directly when possible.

Colorblind-safe palettes. One main message per chart — supporting detail in appendix.`,
              [
                "Take one dataset and create two charts answering different questions",
                "Critique a misleading chart example and fix one issue",
              ],
              ["Chart junk: decorative elements that distract", "Data-ink ratio: proportion of ink showing data"],
            ),
          },
        ],
      },
      {
        topic: "Mini Analysis",
        lessons: [
          {
            title: "Exploratory data analysis",
            material: L(
              "Run a structured EDA on a real dataset: distributions, correlations, outliers.",
              [
                "Profile numeric and categorical columns",
                "Compute correlations and spot outliers",
                "Formulate hypotheses from patterns",
              ],
              `EDA checklist: shape, dtypes, missing %, univariate distributions, bivariate relationships.

corr() heatmap for numeric cols. Boxplots for outliers by group.

Write observations as you go — "sales spike in Q4", "missing age correlates with incomplete signups".`,
              [
                "Complete an EDA template notebook on a public dataset (e.g. tips, iris)",
                "List 3 hypotheses worth testing further",
              ],
              ["Univariate: one variable at a time", "Outlier: value far from the bulk of data"],
            ),
          },
          {
            title: "Presenting your findings",
            material: L(
              "Communicate results in a short report or slide deck for a non-technical audience.",
              [
                "Lead with the answer, then supporting evidence",
                "Use plain language and one chart per key point",
                "State limitations and next steps",
              ],
              `Structure: Executive summary (3 bullets) → Key charts → Method (brief) → Limitations → Recommendations.

Avoid jargon. "Customers who bought X also..." beats "correlation coefficient 0.72".

Include data source, date range, and sample size for trust.`,
              [
                "Write a 1-page summary of your EDA with 2 embedded charts",
                "Practice a 3-minute verbal walkthrough of your main finding",
              ],
              ["Executive summary: top-level takeaway for decision makers", "Limitation: what the data cannot prove"],
            ),
          },
        ],
      },
    ],
  },

  // ── 5. Machine Learning Basics ────────────────────────────────────────────
  {
    title: "Machine Learning Basics",
    description:
      "Understand the core ideas behind supervised learning and build your first models with scikit-learn.",
    price: 6900,
    references: [
      { label: "Machine learning crash course overview", url: "https://www.youtube.com/watch?v=NWONeJKn6NE" },
      { label: "Neural networks primer (conceptual reference)", url: "https://www.youtube.com/watch?v=aircAruvnKk" },
    ],
    weeks: [
      {
        topic: "ML Foundations",
        lessons: [
          {
            title: "Supervised vs unsupervised",
            material: L(
              "Distinguish learning paradigms and when each applies.",
              [
                "Define supervised, unsupervised, and reinforcement learning",
                "Give examples: classification, regression, clustering",
                "Identify labels vs features in a dataset",
              ],
              `Supervised: learn from (features, label) pairs — predict labels for new data. Examples: spam detection, house prices.

Unsupervised: no labels — find structure (clusters, anomalies). Example: customer segmentation.

Features (X) are inputs; label (y) is what you predict. Training teaches parameters that map X → y.`,
              [
                "Classify 5 real-world problems as supervised or unsupervised",
                "For a student grades dataset, name features and a possible label",
              ],
              ["Feature: input variable", "Label/target: output variable to predict"],
            ),
          },
          {
            title: "The train/test split",
            material: L(
              "Evaluate models on unseen data using train/test and validation splits.",
              [
                "Split data with train_test_split and set random_state",
                "Explain why testing on training data misleads",
                "Describe validation set purpose for hyperparameter tuning",
              ],
              `Fit only on training data. Evaluate on held-out test data to estimate real-world performance.

Typical split: 80% train, 20% test. Validation set used while developing model; test set touched once at end.

Stratified split preserves class proportions for classification.`,
              [
                "Split a dataset and report sizes of train and test sets",
                "Train a dummy classifier on train only; score on test vs train — compare",
              ],
              ["Generalization: performance on new data", "Data leakage: test info influencing training"],
            ),
          },
        ],
      },
      {
        topic: "Regression",
        lessons: [
          {
            title: "Linear regression intuition",
            material: L(
              "Understand fitting a line (or hyperplane) to minimize prediction error.",
              [
                "Explain y = wx + b in multiple dimensions",
                "Interpret coefficients qualitatively",
                "Fit LinearRegression with scikit-learn",
              ],
              `Goal: choose weights minimizing sum of squared errors between predictions and true y.

One feature: line through scatter. Many features: hyperplane in high-D.

sklearn: model = LinearRegression(); model.fit(X_train, y_train); model.predict(X_test)`,
              [
                "Fit linear regression on one numeric feature; plot line over scatter",
                "Interpret sign of coefficient for one feature",
              ],
              ["Coefficient: weight multiplying a feature", "Intercept: predicted y when features are zero"],
            ),
          },
          {
            title: "Evaluating regression models",
            material: L(
              "Measure regression quality with MSE, RMSE, MAE, and R².",
              [
                "Compute metrics with sklearn.metrics",
                "Compare models on same test set",
                "Recognize when linear model is inappropriate",
              ],
              `MSE: average squared error — penalizes large errors. RMSE: sqrt(MSE), same units as y.

MAE: average absolute error — robust to outliers. R²: fraction of variance explained (1.0 = perfect).

Always report metrics on test data, not training.`,
              [
                "Calculate RMSE and R² for your linear model on test set",
                "Compare to a baseline that always predicts mean(y_train)",
              ],
              ["RMSE: root mean squared error", "R²: coefficient of determination"],
            ),
          },
        ],
      },
      {
        topic: "Classification",
        lessons: [
          {
            title: "Logistic regression",
            material: L(
              "Model class probabilities with logistic regression for binary outcomes.",
              [
                "Explain sigmoid output as probability",
                "Train LogisticRegression in sklearn",
                "Set decision threshold (default 0.5)",
              ],
              `Despite the name, logistic regression is a classification algorithm. Output passes through sigmoid → (0,1) probability.

decision_function or predict_proba gives scores; predict applies threshold.

Works well as a linear baseline for binary problems.`,
              [
                "Train logistic regression on a binary dataset (e.g. pass/fail)",
                "Print precision and recall at default threshold",
              ],
              ["Sigmoid: maps scores to probabilities", "Threshold: cutoff for positive class"],
            ),
          },
          {
            title: "Decision trees & kNN",
            material: L(
              "Explore non-linear classifiers: tree-based rules and distance-based kNN.",
              [
                "Describe how a decision tree splits features",
                "Explain kNN voting from nearest neighbors",
                "Compare interpretability vs flexibility",
              ],
              `Decision tree: recursive splits on features (if age > 30 and income < 50k → ...). Easy to visualize, prone to overfitting without limits.

kNN: classify by majority vote of k nearest training points. Sensitive to feature scale — normalize first.

max_depth, min_samples_leaf control tree complexity.`,
              [
                "Train a DecisionTreeClassifier with max_depth=3 and visualize rules",
                "Train kNN with k=5 on scaled features; compare accuracy to logistic regression",
              ],
              ["Overfitting: model memorizes training noise", "k: number of neighbors in kNN"],
            ),
          },
        ],
      },
      {
        topic: "Model Quality",
        lessons: [
          {
            title: "Overfitting & regularization",
            material: L(
              "Balance bias and variance; use regularization to reduce overfitting.",
              [
                "Define overfitting vs underfitting",
                "Apply L1/L2 regularization in linear models",
                "Use learning curves to diagnose fit",
              ],
              `Overfitting: great train score, poor test score. Underfitting: poor on both.

Ridge (L2) and Lasso (L1) penalize large weights. C in LogisticRegression controls inverse regularization strength.

Learning curve: train vs validation score as training size grows.`,
              [
                "Plot train vs test accuracy for a deep tree vs shallow tree",
                "Tune C in logistic regression and observe test metric change",
              ],
              ["Bias-variance tradeoff: simplicity vs flexibility", "Regularization: penalty on model complexity"],
            ),
          },
          {
            title: "Cross-validation",
            material: L(
              "Estimate performance more reliably with k-fold cross-validation.",
              [
                "Run cross_val_score with k=5 folds",
                "Explain why CV reduces variance of metric estimates",
                "Use CV for hyperparameter search (GridSearchCV intro)",
              ],
              `Split data into k folds; train on k-1, validate on 1; rotate. Average scores.

cross_val_score(model, X, y, cv=5, scoring="accuracy")

GridSearchCV tries parameter grid with CV — pick best params by mean CV score.`,
              [
                "Compare 5-fold CV mean score for two classifiers on same data",
                "Run a small GridSearchCV on max_depth for a decision tree",
              ],
              ["Fold: one partition in cross-validation", "Hyperparameter: setting chosen before training"],
            ),
          },
        ],
      },
      {
        topic: "Feature Engineering",
        lessons: [
          {
            title: "Scaling & encoding",
            material: L(
              "Prepare categorical and numeric features for ML algorithms.",
              [
                "Scale numeric features with StandardScaler",
                "One-hot encode categoricals with OneHotEncoder",
                "Handle missing values in a pipeline-friendly way",
              ],
              `StandardScaler: zero mean, unit variance. MinMaxScaler: bounded range. Trees often don't need scaling; kNN/SVM do.

OneHotEncoder: category → binary columns. Avoid ordinal encoding for nominal categories unless ordered.

Use ColumnTransformer to apply different steps per column type.`,
              [
                "Build a ColumnTransformer for numeric + categorical columns",
                "Show feature names after one-hot encoding",
              ],
              ["One-hot encoding: binary column per category", "StandardScaler: z-score normalization"],
            ),
          },
          {
            title: "Pipelines in scikit-learn",
            material: L(
              "Chain preprocessing and model into one Pipeline to prevent leakage.",
              [
                "Build Pipeline([(\"prep\", ...), (\"model\", ...)])",
                "Fit and predict through the pipeline only",
                "Include preprocessing inside CV",
              ],
              `Pipeline ensures test data is transformed using statistics from training data only — critical for honest evaluation.

from sklearn.pipeline import Pipeline
pipe = Pipeline([("scaler", StandardScaler()), ("clf", LogisticRegression())])
pipe.fit(X_train, y_train)

Nest Pipeline inside GridSearchCV for tuning prep + model together.`,
              [
                "Create a full pipeline with scaler + classifier; evaluate with cross_val_score",
                "Explain what goes wrong if you scale before train_test_split",
              ],
              ["Pipeline: sklearn object chaining steps", "Leakage: test statistics influencing training"],
            ),
          },
        ],
      },
      {
        topic: "Capstone",
        lessons: [
          {
            title: "Building an end-to-end model",
            material: L(
              "Execute a full ML project: data → features → train → evaluate → save model.",
              [
                "Follow a reproducible notebook or script structure",
                "Save model with joblib.dump",
                "Document assumptions and data provenance",
              ],
              `Template: load data → EDA → split → pipeline fit → evaluate metrics → error analysis → save artifact.

joblib.dump(pipe, "model.joblib") for deployment. Load with joblib.load.

Version your data snapshot and random seeds for reproducibility.`,
              [
                "Complete an end-to-end notebook on a tabular classification dataset",
                "Save trained pipeline and reload to score a single sample",
              ],
              ["Artifact: saved model file for deployment", "Reproducibility: same inputs yield same results"],
            ),
          },
          {
            title: "Interpreting results",
            material: L(
              "Explain predictions to stakeholders with feature importance and error analysis.",
              [
                "Use feature_importances_ or coefficients for global insight",
                "Inspect misclassified examples",
                "Communicate uncertainty and model limits",
              ],
              `Trees: feature_importances_. Linear models: signed coefficients. SHAP (advanced) for local explanations.

Confusion matrix shows which classes confuse the model. Examine false positives/negatives — often reveals data issues.

Never claim causation from correlation-only models.`,
              [
                "Plot top 5 features by importance for your capstone model",
                "List 3 misclassified examples and hypothesize why",
              ],
              ["Confusion matrix: TP/FP/TN/FN counts", "Feature importance: relative contribution to predictions"],
            ),
          },
        ],
      },
    ],
  },

  // ── 6–10 continued in part 3 ──────────────────────────────────────────────
];

import { COURSE_CATALOG_PART3 } from "./courseMaterials.part3";
COURSE_CATALOG_PART2.push(...COURSE_CATALOG_PART3);
