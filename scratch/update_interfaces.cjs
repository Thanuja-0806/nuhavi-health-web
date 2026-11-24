const fs = require('fs');

const p = 'src/data/knowledgeData.ts';
let code = fs.readFileSync(p, 'utf8');

const oldInterfaces = `export interface DiagramStep {
  number: string;
  title: string;
  description: string;
}

export interface ArticleDiagram {
  title: string;
  steps: DiagramStep[];
}`;

const newInterfaces = `export interface DiagramStep {
  number: string;
  title: string;
  description: string;
  status?: string;
  statusType?: 'info' | 'success' | 'warning' | 'alert' | 'danger';
  illustrationKey?: string;
  imageUrl?: string;
}

export interface ArticleDiagram {
  title: string;
  takeaway?: string;
  steps: DiagramStep[];
}`;

if (code.includes(oldInterfaces)) {
  code = code.replace(oldInterfaces, newInterfaces);
  fs.writeFileSync(p, code, 'utf8');
  console.log('Successfully updated DiagramStep and ArticleDiagram interfaces!');
} else {
  // Try CRLF replacement
  const oldCRLF = oldInterfaces.replace(/\n/g, '\r\n');
  const newCRLF = newInterfaces.replace(/\n/g, '\r\n');
  if (code.includes(oldCRLF)) {
    code = code.replace(oldCRLF, newCRLF);
    fs.writeFileSync(p, code, 'utf8');
    console.log('Successfully updated DiagramStep and ArticleDiagram interfaces (CRLF)!');
  } else {
    console.log('Could not find old interfaces string!');
  }
}
