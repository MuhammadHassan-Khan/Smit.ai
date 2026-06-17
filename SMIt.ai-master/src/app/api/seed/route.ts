import { NextResponse } from 'next/server';
import { ensureCollections, upsertPoint } from '@/services/qdrant';
import { v4 as uuid } from 'uuid';

export async function POST() {
  try {
    await ensureCollections();

    const seedData = [
      {
        collection: 'notes',
        points: [
          { content: 'JavaScript variables: let, const, var. Use let for mutable variables, const for constants. Var is function-scoped, let/const are block-scoped.', metadata: { topic: 'variables' } },
          { content: 'Functions in JavaScript: function declarations, function expressions, arrow functions. Functions are first-class citizens.', metadata: { topic: 'functions' } },
          { content: 'Loops: for, while, do-while. For arrays use for-of. For objects use for-in or Object.keys().', metadata: { topic: 'loops' } },
          { content: 'Arrays: ordered collections. Methods: push, pop, map, filter, reduce. Index starts at 0.', metadata: { topic: 'arrays' } },
          { content: 'Objects: key-value pairs. Access with dot notation or bracket notation. JSON format.', metadata: { topic: 'objects' } },
        ],
      },
      {
        collection: 'assignments',
        points: [
          { content: 'Assignment 1: Build a calculator that adds, subtracts, multiplies, and divides two numbers.', metadata: { assignment: 'Calculator' } },
          { content: 'Assignment 2: Create a student grading system that calculates average marks and assigns grades.', metadata: { assignment: 'Grading System' } },
          { content: 'Assignment 3: Build a to-do list app with add, delete, and mark-complete features.', metadata: { assignment: 'Todo List' } },
        ],
      },
      {
        collection: 'rubrics',
        points: [
          { content: 'Logic (40%): Program works correctly for all inputs. Edge cases handled. Algorithm is efficient.', metadata: { criteria: 'logic' } },
          { content: 'Code Quality (20%): Clean, readable code. Proper indentation. No redundant code. Functions modular.', metadata: { criteria: 'quality' } },
          { content: 'Best Practices (10%): Uses strict mode. let/const instead of var. === instead of ==. Descriptive names.', metadata: { criteria: 'best-practices' } },
        ],
      },
      {
        collection: 'feedback',
        points: [
          { content: 'Good work on the calculator! Your logic is correct. Next time, try handling division by zero.', metadata: { type: 'positive' } },
          { content: 'Your code works but could be more organized. Consider breaking it into smaller functions.', metadata: { type: 'improvement' } },
        ],
      },
      {
        collection: 'mistakes',
        points: [
          { content: 'Common mistake: Using var instead of let/const. var causes hoisting issues and is function-scoped.', metadata: { type: 'var-usage' } },
          { content: 'Common mistake: Using == instead of ===. == does type coercion which leads to unexpected results.', metadata: { type: 'equality' } },
          { content: 'Common mistake: Forgetting semicolons. While JS has ASI, it can cause bugs in some cases.', metadata: { type: 'semicolons' } },
          { content: 'Common mistake: Not handling edge cases like empty arrays, null values, or division by zero.', metadata: { type: 'edge-cases' } },
          { content: 'Common mistake: Using global variables. Always declare variables with let or const.', metadata: { type: 'globals' } },
        ],
      },
    ];

    for (const { collection, points } of seedData) {
      for (const point of points) {
        await upsertPoint(collection, uuid(), point.content, point.metadata);
      }
    }

    return NextResponse.json({ success: true, message: 'Qdrant seeded successfully' });
  } catch (error) {
    console.error('Seed error:', error);
    return NextResponse.json({ error: 'Failed to seed Qdrant' }, { status: 500 });
  }
}
