/* eslint-disable jsx-a11y/media-has-caption */
import React, { useRef, useEffect, useState } from 'react';

import { useLazyGetSongDetailsQuery } from '../../redux/services/shazamCore';

const Player = ({ activeSong, isPlaying, volume, seekTime, onEnded, onTimeUpdate, onLoadedData, repeat }) => {
  const ref = useRef(null);
  const songKey = activeSong?.key;
  const previewUrl = activeSong?.hub?.actions[1]?.uri;

  const [getSongDetails] = useLazyGetSongDetailsQuery();
  // The preview fetched again for a song, after its first link stopped working.
  const [renewed, setRenewed] = useState({});
  const src = renewed.key === songKey && renewed.from === previewUrl ? renewed.url : previewUrl;

  useEffect(() => {
    if (isPlaying) {
      // play() rejects when the song changes before the previous one has loaded.
      ref.current.play().catch(() => {});
    } else {
      ref.current.pause();
    }
  }, [isPlaying, src]);

  useEffect(() => {
    ref.current.volume = volume;
  }, [volume]);
  // updates audio element only on seekTime change (and not on each rerender):
  useEffect(() => {
    ref.current.currentTime = seekTime;
  }, [seekTime]);

  // Deezer preview links expire after about 15 minutes, so ask for a new one, once.
  const handleError = async () => {
    if (src !== previewUrl) return;

    const { data } = await getSongDetails({ songid: songKey });
    const url = data?.hub.actions[1].uri;
    if (url) setRenewed({ key: songKey, from: previewUrl, url });
  };

  return (
    <audio
      src={src}
      ref={ref}
      loop={repeat}
      onEnded={onEnded}
      onTimeUpdate={onTimeUpdate}
      onLoadedData={onLoadedData}
      onError={handleError}
    />
  );
};

export default Player;
