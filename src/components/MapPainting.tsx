'use client';
import {useEffect,useRef,useState} from 'react';

// The map painting is 500 to 750 KB. The swap to a new map is already held until that
// painting has decoded (see useMapSwap), so by the time this mounts the image is normally
// in cache. Two things still matter here: a warm ink base so a first paint is never an
// empty navy rectangle, and a short fade so the painting does not pop. An image served
// from cache can be complete before the effect runs and then no load event ever fires,
// so the state is read instead of only listened for.
let firstPaintDone = false;

export default function MapPainting({desktop, portrait, alt, cover=false}:{desktop:string;portrait?:string;alt:string;cover?:boolean}) {
  const img = useRef<HTMLImageElement>(null);
  // Later maps were held until they decoded, so they paint at once instead of fading in
  // over an empty base. Only the first painting of a session fades.
  const [ready, setReady] = useState(() => firstPaintDone);
  useEffect(() => {
    setReady(firstPaintDone);
    const el = img.current;
    if (el && el.complete && el.naturalWidth > 0) {firstPaintDone = true; setReady(true)}
  }, [desktop]);
  return (
    <div className="map-painting-base">
      <picture>
        {portrait ? <source media="(max-width:1023px)" srcSet={portrait}/> : null}
        <img ref={img} className={'identity-map-image' + (ready ? ' is-painted' : '') + (cover ? ' map-painting-cover' : '')} src={desktop} alt={alt} onLoad={() => {firstPaintDone = true; setReady(true)}} decoding="async"/>
      </picture>
    </div>
  );
}
