export class M3U8Generator {
  // Beast Mode: Generate a master playlist that combines multiple sources
  // This allows the player to automatically switch between servers if one fails
  static generateMasterPlaylist(sources: any[]): string {
    let m3u8 = "#EXTM3U\n#EXT-X-VERSION:3\n";
    
    sources.forEach((source, index) => {
      const bestPlaylist = source.data.playlists[0];
      if (bestPlaylist) {
        m3u8 += `#EXT-X-STREAM-INF:BANDWIDTH=5000000,RESOLUTION=1920x1080,NAME="${source.name}"\n`;
        m3u8 += `${bestPlaylist.url}\n`;
      }
    });
    
    return m3u8;
  }
}
