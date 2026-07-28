export const getPlayerHtml = (url: string, title: string) => `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>VidCore Ultra Player - ${title}</title>
    <script src="https://cdn.jsdelivr.net/npm/hls.js@latest"></script>
    <style>
        body { margin: 0; background: #000; color: #fff; font-family: sans-serif; overflow: hidden; }
        .container { width: 100vw; height: 100vh; display: flex; flex-direction: column; align-items: center; justify-content: center; }
        video { width: 100%; height: 100%; max-width: 100%; max-height: 100%; object-fit: contain; }
        .overlay { position: absolute; top: 20px; left: 20px; z-index: 10; background: rgba(0,0,0,0.5); padding: 10px 20px; border-radius: 5px; border-left: 4px solid #e50914; }
        .status { position: absolute; bottom: 20px; right: 20px; font-size: 12px; color: #666; }
    </style>
</head>
<body>
    <div class="overlay">
        <div style="color: #e50914; font-weight: bold; font-size: 20px;">VidCore Titan</div>
        <div style="font-size: 14px; margin-top: 5px;">${title}</div>
    </div>
    <div class="container">
        <video id="video" controls autoplay></video>
    </div>
    <div class="status">Engine: HLS.js | Mode: Titan v2.5</div>
    <script>
        const video = document.getElementById('video');
        const videoSrc = '${url}';
        if (Hls.isSupported()) {
            const hls = new Hls({
                enableWorker: true,
                lowLatencyMode: true,
            });
            hls.loadSource(videoSrc);
            hls.attachMedia(video);
            hls.on(Hls.Events.MANIFEST_PARSED, function() {
                video.play();
            });
            hls.on(Hls.Events.ERROR, function (event, data) {
                if (data.fatal) {
                    switch (data.type) {
                        case Hls.ErrorTypes.NETWORK_ERROR:
                            console.log("Fatal network error encountered, try to recover");
                            hls.startLoad();
                            break;
                        case Hls.ErrorTypes.MEDIA_ERROR:
                            console.log("Fatal media error encountered, try to recover");
                            hls.recoverMediaError();
                            break;
                        default:
                            hls.destroy();
                            break;
                    }
                }
            });
        } else if (video.canPlayType('application/vnd.apple.mpegurl')) {
            video.src = videoSrc;
            video.addEventListener('loadedmetadata', function() {
                video.play();
            });
        }
    </script>
</body>
</html>
`;
