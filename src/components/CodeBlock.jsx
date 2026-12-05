// Bloco de código com números de linha e um realce de sintaxe simples,
// só com as cores do tema: palavras-chave apagadas, strings em violeta.

const KEYWORDS = new Set([
  "async",
  "await",
  "const",
  "else",
  "export",
  "false",
  "from",
  "function",
  "if",
  "import",
  "let",
  "new",
  "null",
  "require",
  "return",
  "throw",
  "true",
  "try",
  "catch",
  "typeof",
]);

const TOKEN =
  /(\/\/.*$|\/\*.*$|^\s*\*.*$)|('(?:[^'\\]|\\.)*'|"(?:[^"\\]|\\.)*")|(\b\d+(?:\.\d+)?\b)|([A-Za-z_$][\w$]*)|(\s+)|(.)/g;

const colorFor = (match) => {
  const [, comment, string, number, word] = match;
  if (comment) return "text-iron";
  if (string) return "text-iris";
  if (number) return "text-iris-glow";
  if (word) return KEYWORDS.has(word) ? "text-iron" : "text-bone";
  return "text-ash";
};

const highlight = (line) =>
  [...line.matchAll(TOKEN)].map((match, index) => (
    <span key={index} className={colorFor(match)}>
      {match[0]}
    </span>
  ));

function CodeBlock({ code, className = "" }) {
  const lines = code.split("\n");

  return (
    <pre className={`font-mono text-xs sm:text-sm ${className}`}>
      <code className="grid">
        {lines.map((line, index) => (
          <span key={index} className="flex gap-5">
            <span className="w-5 shrink-0 text-right text-charcoal select-none">
              {index + 1}
            </span>
            <span className="whitespace-pre">{highlight(line)}</span>
          </span>
        ))}
      </code>
    </pre>
  );
}

export default CodeBlock;
