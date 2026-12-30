# Day 19 - Higher Order Components and Render Props

Compares normal components, HOC (`withLogger` wrapping `StudentList` and `CourseList`), and Render Props (`DataProvider`).

## Comparison
| Pattern | Strength | Tradeoff |
|---|---|---|
| Normal component | Simple and direct | Logic gets duplicated across components |
| Higher Order Component | Reuses cross-cutting logic (logging, auth) | Can nest awkwardly if chained |
| Render Props | Flexible rendering control for callers | Can look verbose inside JSX |

## How to Run
```bash
npm install
npm run dev
```
