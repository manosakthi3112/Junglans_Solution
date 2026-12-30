import React from 'react';

export default function WorkShot({ image, alt, sizes, eager = false }) {
  return (
    <img
      src={`/work/${image}-720.webp`}
      srcSet={`/work/${image}-720.webp 720w, /work/${image}-1280.webp 1280w`}
      sizes={sizes}
      width="1280"
      height="800"
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      fetchPriority={eager ? 'high' : undefined}
      decoding="async"
      className="block w-full h-auto"
    />
  );
}
