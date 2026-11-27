const fs = require('fs');

const content = fs.readFileSync('src/data/knowledgeData.ts', 'utf8');

// Check KnowledgeArticle interface
const ifaceMatch = content.match(/export interface KnowledgeArticle \{[\s\S]*?\n\}/);
if (ifaceMatch) {
  console.log('--- KnowledgeArticle Interface ---');
  console.log(ifaceMatch[0]);
}

// Check DiagramStep interface
const stepMatch = content.match(/export interface DiagramStep \{[\s\S]*?\n\}/);
if (stepMatch) {
  console.log('--- DiagramStep Interface ---');
  console.log(stepMatch[0]);
}

// Check Diagram interface
const diagMatch = content.match(/export interface ClinicalDiagram \{[\s\S]*?\n\}/) || content.match(/diagram\?:?\s*\{[\s\S]*?\};/);
if (diagMatch) {
  console.log('--- Diagram Type ---');
  console.log(diagMatch[0]);
}
