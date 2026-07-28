export const getPlayerHtml = (url: string, title: string) => `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>VidCore Premium Player - ${title}</title>
    <link href="https://cdnjs.cloudflare.com/ajax/libs/video.js/8.10.0/video-js.min.css" rel="stylesheet" />
    <style>
        :root { --primary: #e50914; --bg: #000; --text: #fff; }
        body { margin: 0; background: var(--bg); color: var(--text); font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; }
        .header { padding: 20px 40px; background: linear-gradient(to bottom, rgba(0,0,0,0.7) 0%, transparent 100%); position: absolute; width: 100%; z-index: 10; }
        .logo { color: var(--primary); font-size: 24px; font-weight: bold; text-transform: uppercase; letter-spacing: 2px; }
        .player-wrapper { height: 100vh; width: 100vw; display: flex; align-items: center; justify-content: center; background: #000; }
        .video-js { width: 100% !important; height: 100% !important; }
        .vjs-big-play-centered .vjs-big-play-button { background-color: var(--primary); border-color: var(--primary); border-radius: 50%; width: 80px; height: 80px; line-height: 80px; margin-top: -40px; margin-left: -40px; }
        .info-overlay { position: absolute; bottom: 40px; left: 40px; z-index: 10; pointer-events: none; text-shadow: 0 2px 4px rgba(0,0,0,0.5); }
        .info-overlay h1 { font-size: 32px; margin: 0; }
        .info-overlay p { color: #aaa; margin: 5px 0; }
    </style>
</head>
<body>
    <div class="header">
        <div class="logo">VidCore</div>
    </div>
    <div class="player-wrapper">
        <video id="vidcore-player" class="video-js vjs-default-skin vjs-big-play-centered" controls preload="auto">
            <source src="${url}" type="application/x-mpegURL">
        </video>
    </div>
    <div class="info-overlay">
        <h1>${title}</h1>
        <p>Streaming in High Definition | Powered by VidCore Titan</p>
    </div>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/video.js/8.10.0/video.min.js"></script>
    <script>
        const player = videojs('vidcore-player', {
            fluid: true,
            playbackRates: [0.5, 1, 1.5, 2],
            controlBar: { children: [ 'playToggle', 'volumePanel', 'currentTimeDisplay', 'timeDivider', 'durationDisplay', 'progressControl', 'liveDisplay', 'remainingTimeDisplay', 'customControlSpacer', 'playbackRateMenuButton', 'chaptersButton', 'descriptionsButton', 'subsCapsButton', 'audioTrackButton', 'fullscreenToggle' ] }
        });
        player.on('error', function() {
            console.log('Player Error: Attempting to repair stream...');
        });
    </script>
</body>
</html>
`;
