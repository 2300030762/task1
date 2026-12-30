const institute: string = 'WTN FullStack';
let activeBatch: number = 2026;
let isOpen: boolean = true;
const departments: string[] = ['CSE', 'ECE', 'IT', 'MECH'];

function average(scores: number[]): number {
  let total = 0;
  for (const score of scores) {
    total += score;
  }
  return scores.length === 0 ? 0 : total / scores.length;
}

function gradeFor(score: number): string {
  if (score >= 90) return 'A';
  if (score >= 75) return 'B';
  if (score >= 50) return 'C';
  return 'F';
}

const sampleMarks = [88, 92, 74, 81];
const avg = average(sampleMarks);
console.log(`${institute} (${activeBatch}) open=${isOpen}`);
console.log('Departments:', departments.join(', '));
console.log(`Average: ${avg.toFixed(2)}, Grade: ${gradeFor(avg)}`);
