import React, { useState, useRef, useEffect } from 'react';

const song = {
    title: 'Simple Song',
    artist: 'Artist Name',
    src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    cover: 'https://via.placeholder.com/200x200.png?text=Album+Cover',
};

const formatTime = (s) => {
    if (isNaN(s)) return '00:00';
    const m = Math.floor(s / 60);
    const sec = Math.floor(s % 60);
    return `${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
};

export default function SimpleMusicPlayer() {
    const audioRef = useRef(new Audio(song.src));
    const [isPlaying, setIsPlaying] = useState(false);
    const [progress, setProgress] = useState(0);
    const [duration, setDuration] = useState(0);
    const [volume, setVolume] = useState(0.5);

    useEffect(() => {
        const audio = audioRef.current;
        audio.volume = volume;
        audio.onloadedmetadata = () => setDuration(audio.duration);
        audio.ontimeupdate = () => setProgress(audio.currentTime);
        audio.onended = () => setIsPlaying(false);
    }, []);

    useEffect(() => {
        audioRef.current.volume = volume;
    }, [volume]);

    const togglePlay = () => {
        if (isPlaying) {
            audioRef.current.pause();
        } else {
            audioRef.current.play();
        }
        setIsPlaying(!isPlaying);
    };

    const handleSeek = (e) => {
        const rect = e.target.getBoundingClientRect();
        const percent = (e.clientX - rect.left) / rect.width;
        const time = percent * duration;
        audioRef.current.currentTime = time;
        setProgress(time);
    };

    return (
        <div style={{ maxWidth: 300, margin: '2rem auto', textAlign: 'center' }}>
            <img src={song.cover} alt="cover" style={{ width: '100%', borderRadius: '10px' }} />
            <h3>{song.title}</h3>
            <p>{song.artist}</p>
            <button onClick={togglePlay} style={{ fontSize: 24 }}>
                {isPlaying ? '⏸️ Pause' : '▶️ Play'}
            </button>
            <div
                onClick={handleSeek}
                style={{ height: 10, background: '#ddd', margin: '1rem 0', position: 'relative', cursor: 'pointer' }}
            >
                <div
                    style={{
                        height: '100%',
                        width: `${(progress / duration) * 100 || 0}%`,
                        background: '#2196f3',
                    }}
                />
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12 }}>
                <span>{formatTime(progress)}</span>
                <span>{formatTime(duration)}</span>
            </div>
            <input
                type="range"
                min={0}
                max={1}
                step={0.01}
                value={volume}
                onChange={(e) => setVolume(parseFloat(e.target.value))}
                style={{ width: '100%', marginTop: 10 }}
            />
        </div>
    );
}
