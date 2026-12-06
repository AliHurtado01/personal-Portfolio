// Convierte caracteres especiales en entidades HTML.
// IMPRESCINDIBLE antes de meter en innerHTML cualquier texto que venga del usuario
// (por ejemplo, lo que se escribe en la terminal). Si no, alguien podría escribir
// <img src=x onerror=alert(1)> y ejecutar código: eso es un ataque XSS.
export function escaparHtml(texto) {
  return String(texto)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

// Resaltador de sintaxis Java mínimo, hecho a mano.
// Una sola expresión regular con "grupos con nombre" reconoce cada tipo de token.
// Recorremos el código ORIGINAL token a token y escapamos cada trozo por separado:
// si escapáramos antes, las comillas ya serían &quot; y la regla de cadenas no encajaría.
const TOKENS = new RegExp(
  [
    '(?<comentario>//.*)',
    '(?<cadena>"(?:[^"\\\\]|\\\\.)*")',
    '(?<numero>\\b\\d+\\b)',
    '(?<clave>\\b(?:public|private|protected|final|static|class|extends|implements|return|while|for|if|else|new|void)\\b)',
    '(?<metodo>\\b[a-z]\\w*(?=\\())',
    '(?<tipo>\\b[A-Z]\\w*\\b)',
  ].join('|'),
  'g',
);

export function resaltarJava(codigo) {
  let html = '';
  let ultimo = 0;
  for (const m of codigo.matchAll(TOKENS)) {
    html += escaparHtml(codigo.slice(ultimo, m.index)); // texto normal entre tokens
    const tipo = Object.keys(m.groups).find((k) => m.groups[k] !== undefined);
    html += `<span class="tk-${tipo}">${escaparHtml(m[0])}</span>`;
    ultimo = m.index + m[0].length;
  }
  return html + escaparHtml(codigo.slice(ultimo));
}
