cat > README.md <<'EOF'
# Week 5 · Day 2 — Student Records: Objects in Practice

Classwork for **Advanced Frontend Web Development**, Week 5 (Modern JavaScript & Asynchronous Programming), Day 2: Objects & Object Methods.

- **Student:** Merissa
- **Instructor:** Derrick Mugisha

## How to run

Requires **Node.js 21 or newer** (needed for `Object.groupBy`). Check with `node -v`.

```bash
git clone https://github.com/YOUR-USERNAME/week05-objects-and-methods1.git
cd week05-objects-and-methods1
npm start
```

`npm start` runs `node day2.js`. No `npm install` is needed: the project has no dependencies.

## Where each task is in `day2.js`

Every task is marked in the code with a `// Step N` comment.

| Task | What it does |
|---|---|
| **Part 1 — Single object** | |
| Step 1 | `profile` object with name, age, city, skills, nested `social`, and `introduce()` using `this` |
| Step 2 | Add `phone`, update `age`, delete `linkedin`; check with `Object.hasOwn` and `in` |
| Step 3 | Print every key and value with `Object.entries` |
| Step 4 | Read a property with a variable key (`profile[field]` vs `profile.field`) |
| **Part 2 — Array of objects** | |
| Step 5 | `getAverage(student)` using `Object.values` |
| Step 6 | New array with an `average` property, without mutating `cohort` |
| Step 7 | Find the top student with `reduce` |
| Step 8 | Group students by city, with `reduce` and with `Object.groupBy` |
| Step 9 | Lookup object `{ 1: "Aline", ... }` with `Object.fromEntries` |
| **Part 3 — References** | |
| Step 10 | The reference bug: copying with `=` changes the original |
| Step 11 | Fix with spread, then show `scores` is still shared (shallow copy) |
| Step 12 | Fix with `structuredClone` and prove the original is unchanged |
| Step 13 | `updateScore(student, subject, value)` returns a new student, original untouched |

## Expected results (key lines)

```
Hi, I'm Merissa, ...                                 ← Step 1
Has phone? true / Has linkedin? false                ← Step 2
profile[field] → Kigali / profile.field → undefined  ← Step 4
Aline's average: 81.7                                ← Step 5
Original still has no average? true                  ← Step 6
Top student: Grace (93.7)                            ← Step 7
{ Kigali: [ 'Aline', 'Grace' ], Huye: [ 'Eric' ], Musanze: [ 'Jean' ] }  ← Step 8
Student with id 3: Grace                             ← Step 9
Bug → original city: Musanze                         ← Step 10
Spread → original html score: 10                     ← Step 11
structuredClone → original html: 90                  ← Step 12
Original Eric: { html: 70, css: 60, js: 88 } / Same object? false  ← Step 13
```

## Project structure

```
week05-objects-and-methods1/
├── day2.js        ← all classwork (Parts 1–3)
├── package.json   ← project info + "npm start" script
├── README.md      ← this file
└── .gitignore     ← files Git should not upload
```
EOF