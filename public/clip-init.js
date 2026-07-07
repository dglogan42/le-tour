const CLIP_TTS = window.location.port === '8790' ? '/api/tts' : 'http://localhost:8790/api/tts';
const CLIP_API = window.location.port === '8790' ? '/api/clips' : 'http://localhost:8790/api/clips';
const CLIP_RSS = window.location.port === '8790' ? '/api/podcast/feed.rss' : 'http://localhost:8790/api/podcast/feed.rss';

ClipStudio.init({
  appId: 'le-tour',
  appName: 'Le Tour de France 2026',
  shareTitle: 'Le Tour — French Meme Clip',
  hashtags: '🚴 #TDF2026 #LeTour #Cycling',
  defaultAnnouncer: 'fr',
  defaultAnnouncerName: 'Le Tour',
  ttsUrl: CLIP_TTS,
  clipsApiUrl: CLIP_API,
  podcastFeedUrl: CLIP_RSS,
  filePrefix: 'le-tour',
  librarySelector: '#clip-library',
  ttsLocale: 'fr-fr',
});