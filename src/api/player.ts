export const getPlayerHtml = (url: string, title: string) => `
<!DOCTYPE html>
<html>
<head>
    <title>VidCore Player - ${title}</title>
    <link href="https://vjs.zencdn.net/8.10.0/video-js.css" rel="stylesheet" />
    <style>
        body { margin: 0; background: #000; color: #fff; font-family: sans-serif; display: flex; flex-direction: column; align-items: center; justify-content: center; height: 100vh; }
        .video-container { width: 80%; max-width: 1000px; aspect-ratio: 16/9; background: #111; border-radius: 8px; overflow: hidden; box-shadow: 0 20px 50px rgba(0,0,0,0.5); }
        h1 { margin-bottom: 20px; font-weight: 300; }
        .back-link { margin-top: 20px; color: #38bdf8; text-decoration: none; }
    </style>
</head>
<body>
    <h1>${title}</h1>
    <div class="video-container">
        <video id="vidcore-player" class="video-js vjs-default-skin vjs-big-play-centered" controls preload="auto" width="auto" height="auto" data-setup='{}'>
            <source src="${url}" type="application/x-mpegURL">
        </video>
    </div>
    <a href="/" class="back-link">← Back to VidCore Home</a>
    <script src="https://vjs.zencdn.net/8.10.0/video.min.js"></script>
</body>
</html>
`;
