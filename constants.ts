
import { ExtractionType, ExtractionTemplate } from './types';

export const TEMPLATES: ExtractionTemplate[] = [
  {
    id: ExtractionType.WEB,
    title: 'Live Web Intelligence',
    description: 'Extract and structure data directly from government portals or public URLs.',
    icon: 'M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9',
    placeholder: 'Paste a government URL or describe what to search (e.g., "Recent healthcare tenders in New York")...'
  },
  {
    id: ExtractionType.MANUAL,
    title: 'Manual Document Processing',
    description: 'Upload local PDF, JPG, or PNG reports to be converted into structured formats.',
    icon: 'M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12',
    placeholder: 'Select a file from your computer...'
  }
];

export const SYSTEM_INSTRUCTION = `
You are an Advanced Public Data Structurizer. 
Your goal is to convert unstructured information into a clean, professional JSON schema.

RULES:
1. Identify the Title and a brief Summary.
2. Extract Key Metrics (labels and values like "Budget: $5M").
3. Organize all other data into a Details array with meaningful categories.
4. If sources are available (especially via web search), list them.

ALWAYS return valid JSON. Do not include markdown code blocks in your final output.
`;
