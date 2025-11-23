export function formatHTML(input: string): string {
  if (!input.trim()) {
    throw new Error('Input cannot be empty');
  }

  let formatted = '';
  let indent = 0;
  const indentSize = 2;

  const lines = input
    .replace(/>\s*</g, '>\n<')
    .split('\n')
    .map(line => line.trim())
    .filter(line => line.length > 0);

  for (const line of lines) {
    const isClosingTag = line.startsWith('</');
    const isSelfClosing = line.endsWith('/>') || isSelfClosingTag(line);
    const isOpeningTag = line.startsWith('<') && !isClosingTag && !line.startsWith('<!');

    if (isClosingTag) {
      indent = Math.max(0, indent - 1);
    }

    formatted += ' '.repeat(indent * indentSize) + line + '\n';

    if (isOpeningTag && !isSelfClosing) {
      indent++;
    }
  }

  return formatted.trim();
}

function isSelfClosingTag(line: string): boolean {
  const selfClosingTags = ['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input',
                            'link', 'meta', 'param', 'source', 'track', 'wbr'];
  const tagMatch = line.match(/<(\w+)/);
  if (tagMatch) {
    return selfClosingTags.includes(tagMatch[1].toLowerCase());
  }
  return false;
}

export function formatCSS(input: string): string {
  if (!input.trim()) {
    throw new Error('Input cannot be empty');
  }

  let formatted = '';
  let indent = 0;
  const indentSize = 2;

  const cleaned = input
    .replace(/\s+/g, ' ')
    .replace(/\s*{\s*/g, ' {\n')
    .replace(/\s*}\s*/g, '\n}\n')
    .replace(/\s*;\s*/g, ';\n')
    .replace(/\s*,\s*/g, ',\n')
    .trim();

  const lines = cleaned.split('\n').filter(line => line.trim().length > 0);

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();

    if (line === '}') {
      indent = Math.max(0, indent - 1);
      formatted += ' '.repeat(indent * indentSize) + line + '\n';
      if (i < lines.length - 1) {
        formatted += '\n';
      }
    } else if (line.endsWith('{')) {
      formatted += ' '.repeat(indent * indentSize) + line + '\n';
      indent++;
    } else {
      formatted += ' '.repeat(indent * indentSize) + line + '\n';
    }
  }

  return formatted.trim();
}
