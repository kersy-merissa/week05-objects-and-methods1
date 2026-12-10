// =============================================
// Week 5 · Day 2 — Student Records: objects in practice
// =============================================

// ---------- PART 1 — Single object ----------
console.log("===== PART 1 — Single object =====")

// Step 1: Create a profile object
const profile = {
  name: "Merissa",
  age: 22,
  city: "Kigali",
  skills: ["HTML", "CSS", "Tailwind", "JavaScript"],
  social: {
    github: "github.com/kersy-merissa",
    linkedin: "linkedin.com/in/kersy-merissa",
  },
  introduce() {
    return `Hi, I'm ${this.name}, ${this.age} years old from ${this.city}. I know ${this.skills.join(", ")}.`
  },
}

console.log(profile.introduce())

// Step 2: Add, update, delete
profile.phone = "0788000000" // add
profile.age = 23 // update
delete profile.social.linkedin // delete

console.log("After changes:", profile)
console.log("Has phone?", Object.hasOwn(profile, "phone"))
console.log("Has linkedin?", "linkedin" in profile.social)

// Step 3: Print every key and value with Object.entries
console.log("--- All keys and values ---")
for (const [key, value] of Object.entries(profile)) {
  console.log(`${key}:`, value)
}

// Step 4: Read a property using a variable key
const field = "city"
console.log(`profile[field] →`, profile[field])
console.log(`profile.field →`, profile.field) // undefined: looks for a key literally named "field"

// ---------- PART 2 — Array of objects ----------
console.log("\n===== PART 2 — Array of objects =====")

const cohort = [
  { id: 1, name: "Aline", scores: { html: 90, css: 85, js: 70 }, city: "Kigali" },
  { id: 2, name: "Eric", scores: { html: 70, css: 60, js: 88 }, city: "Huye" },
  { id: 3, name: "Grace", scores: { html: 95, css: 92, js: 94 }, city: "Kigali" },
  { id: 4, name: "Jean", scores: { html: 55, css: 65, js: 50 }, city: "Musanze" },
]

// Step 5: getAverage(student) using Object.values
function getAverage(student) {
  const values = Object.values(student.scores)
  const total = values.reduce((sum, score) => sum + score, 0)
  return Number((total / values.length).toFixed(1))
}

console.log("Aline's average:", getAverage(cohort[0]))

// Step 6: New array with an average property — no mutation
const withAverages = cohort.map((student) => ({
  ...student,
  average: getAverage(student),
}))

console.log("With averages:", withAverages)
console.log("Original still has no average?", cohort[0].average === undefined)

// Step 7: Find the top student
const topStudent = withAverages.reduce((best, student) =>
  student.average > best.average ? student : best
)
console.log(`Top student: ${topStudent.name} (${topStudent.average})`)

// Step 8a: Group by city with reduce
const byCity = cohort.reduce((groups, student) => {
  const city = student.city
  if (!groups[city]) groups[city] = []
  groups[city].push(student.name)
  return groups
}, {})
console.log("Grouped by city (reduce):", byCity)

// Step 8b: Group by city with Object.groupBy (Node 21+ / modern browsers)
if (typeof Object.groupBy === "function") {
  const byCity2 = Object.groupBy(cohort, (student) => student.city)
  console.log("Grouped by city (Object.groupBy):", Object.keys(byCity2))
}

// Step 9: Lookup object { 1: "Aline", ... }
const nameById = Object.fromEntries(cohort.map((s) => [s.id, s.name]))
console.log("Lookup:", nameById)
console.log("Student with id 3:", nameById[3])

// ---------- PART 3 — References ----------
console.log("\n===== PART 3 — References =====")

// Step 10: The reference bug
const sameStudent = cohort[0] // copies the ADDRESS
sameStudent.city = "Musanze"
console.log("Bug → original city:", cohort[0].city) // Musanze 😱
cohort[0].city = "Kigali" // put it back

// Step 11: Fix with spread — but scores is still shared
const shallow = { ...cohort[0] }
shallow.city = "Huye"
console.log("Spread → original city:", cohort[0].city) // Kigali ✅
shallow.scores.html = 10
console.log("Spread → original html score:", cohort[0].scores.html) // 10 😱
cohort[0].scores.html = 90 // put it back

// Step 12: Fix with structuredClone
const deep = structuredClone(cohort[0])
deep.city = "Rubavu"
deep.scores.html = 10
console.log("structuredClone → original city:", cohort[0].city) // Kigali ✅
console.log("structuredClone → original html:", cohort[0].scores.html) // 90 ✅

// Step 13: updateScore without mutation
function updateScore(student, subject, value) {
  return {
    ...student,
    scores: { ...student.scores, [subject]: value },
  }
}

const updatedEric = updateScore(cohort[1], "css", 95)
console.log("Updated Eric:", updatedEric.scores)
console.log("Original Eric:", cohort[1].scores)
console.log("Same object?", updatedEric === cohort[1])