export class M3U8Rewriter {
  static rewrite(content: string, baseUrl: string, proxyBase: string): string {
    return content.split('\n').map(line => {
      line = line.trim();
      if (!line) return line;
      
      // If it's a link (doesn't start with #)
      if (!line.startsWith('#')) {
        const absoluteUrl = line.startsWith('http') ? line : new URL(line, baseUrl).href;
        return `${proxyBase}?url=${encodeURIComponent(absoluteUrl)}`;
      }
      
      // Handle URI tags like #EXT-X-KEY, #EXT-X-MAP, etc.
      if (line.includes('URI=')) {
        return line.replace(/URI="([^"]+)"/, (match, uri) => {
          const absoluteUrl = uri.startsWith('http') ? uri : new URL(uri, baseUrl).href;
          return `URI="${proxyBase}?url=${encodeURIComponent(absoluteUrl)}"`;
        });
      }
      
      return line;
    }).join('\n');
  }
}
