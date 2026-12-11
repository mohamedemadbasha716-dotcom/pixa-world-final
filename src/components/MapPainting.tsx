'use client';
import {useEffect,useRef,useState} from 'react';

// A map painting is 500 to 750 KB. The map screen used to draw its pins immediately on
// the dark stage and let the painting appear whenever the bytes arrived, so on a slow
// connection a child saw five pins floating on an empty navy field. This keeps the last
// painting that actually decoded on screen underneath the new one, and fades the new one
// in only once it has decoded. Nothing flashes: the base under both is a fixed warm ink,
// the old painting is never replaced by an empty field, and a painting is never shown at
// partial opacity over the wrong map's pins for longer than the fade itself.
let lastPainted: string | null = null;

export default function MapPainting({desktop, portrait, alt, cover=false}:{desktop:string;portrait?:string;alt:string;cover?:boolean}) {
  const img = useRef<HTMLImageElement>(null);
  const [ready, setReady] = useState(false);
  const [under, setUnder] = useState<string | null>(lastPainted);
  useEffect(() => {
    setReady(false);
    setUnder(lastPainted);
    const el = img.current;
    // An image served from cache can already be complete before this effect runs, and
    // then no load event ever fires. Read the state instead of waiting for it.
    if (el && el.complete && el.naturalWidth > 0) {lastPainted = desktop; setReady(true)}
  }, [desktop]);
  const done = () => {lastPainted = desktop; setReady(true)};
  return (
    <div className="map-painting-base" data-cover={cover ? '1' : undefined}>
      {under && under !== desktop ? <img className="identity-map-image map-painting-under" src={under} alt="" aria-hidden="true"/> : null}
      <picture>
        {portrait ? <source media="(max-width:1023px)" srcSet={portrait}/> : null}
        <img ref={img} className={'identity-map-image' + (ready ? ' is-painted' : '') + (cover ? ' map-painting-cover' : '')} src={desktop} alt={alt} onLoad={done} decoding="async"/>
      </picture>
    </div>
  );
}
