import { useState } from 'react';
import { Play, ExternalLink } from 'lucide-react';
import { coverImageUrl } from '@/lib/coverImageUrl';

export default function YouTubeVideo({ videoId, title, poster }) {
    const [loaded, setLoaded] = useState(false);
    if (!videoId || !/^[A-Za-z0-9_-]{11}$/.test(videoId)) return null;
    const image = coverImageUrl(poster);
    const watchUrl = `https://www.youtube.com/watch?v=${videoId}`;

    return <div className="youtube-video">
        <div className="youtube-video-screen">
            {loaded ? <iframe src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0&playsinline=1`} title={`YouTube video: ${title}`} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen /> :
                <button type="button" className="event-promo-play" onClick={() => { window.dispatchEvent(new Event('slfa:pause-background-music')); setLoaded(true); }} aria-label={`Play YouTube video for ${title}`}>
                    {image && <img src={image} alt="" loading="lazy" />}
                    <span><Play size={18} fill="currentColor" aria-hidden="true" /> Play YouTube video</span>
                </button>}
        </div>
        <a href={watchUrl} target="_blank" rel="noopener noreferrer" className="youtube-watch-link">Watch on YouTube <ExternalLink size={13} aria-hidden="true" /></a>
    </div>;
}
