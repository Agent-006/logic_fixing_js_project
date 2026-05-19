
# Logic Fix Projects — JavaScript_Project_1 & JavaScript_Project_2

This repository contains two small, focused JavaScript logical exercise projects designed for practice, interview prep, and algorithmic thinking.

**Purpose:** Provide clear problem descriptions, minimal setups, and testable solutions for logical challenges.

---

## Project Summaries

- **JavaScript_Project_1**: A set of logic puzzles and algorithm problems (array manipulation, string processing, simple math/logic). Each problem includes a description, expected inputs/outputs, and a small test harness.

- **JavaScript_Project_2**: Focused on more advanced logical reasoning tasks (graph/traversal basics, boolean logic simulations, optimization puzzles). Problems are modular and often build on patterns from Project 1.

---

## Features

- Small, self-contained JavaScript problems that are easy to run locally.
- Clear examples and expected outputs for each task.
- Simple test runner (node scripts) to validate solutions.
- Encourages incremental development and unit testing.

---

## Getting Started

Prerequisites:

- Node.js (LTS) installed

Quick setup:

```bash
# from project root
npm install
```

Running the example/test for a given project (example assumes a script in package.json):

```bash
npm run test:project1
npm run test:project2
```

If no npm scripts exist yet, run a specific file directly:

```bash
node JavaScript_Project_1/example.js
node JavaScript_Project_2/example.js
```

---

## Project Structure

- JavaScript_Project_1/
	- README.md — problem list and instructions for Project 1
	- problems/ — individual problem files (e.g. problem1.js)
	- tests/ — simple test harnesses

- JavaScript_Project_2/
	- README.md — problem list and instructions for Project 2
	- problems/ — individual problem files
	- tests/ — simple test harnesses

- package.json — optional scripts for running tests and examples

---

## Contributing

- Add problems under the appropriate `problems/` folder.
- Include a short description and at least one example input/output.
- Add tests in the `tests/` folder demonstrating expected behavior.
- Open a pull request with a focused change and a brief explanation.

---

## Testing

Keep tests lightweight and deterministic. Prefer examples that can run with `node` and avoid long-running computations.

```bash
# run specific test file
node JavaScript_Project_1/tests/problem1.test.js
```

---

## License

This repository is provided as-is for learning and practice. Use freely for educational purposes.

---

## Next Steps

- Add starter problems and example solutions to both projects.
- Add `package.json` scripts for running all tests and linting.

Thank you — run the example scripts to get started.
