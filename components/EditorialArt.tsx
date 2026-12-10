/* eslint-disable @next/next/no-img-element */
import { sitePath } from '@/lib/utils';
import EditorialArtMotion from './EditorialArtMotion';

type EditorialArtProps = {
  src: string;
  alt: string;
  caption: string;
  kind?: string;
  priority?: boolean;
  width?: number;
  height?: number;
  animationSrc?: string;
};

export default function EditorialArt({
  src,
  alt,
  caption,
  kind = 'MACHINE FOLKLORE',
  priority = false,
  width = 1536,
  height = 1024,
  animationSrc,
}: EditorialArtProps) {
  const illustration = (
      <img
        src={sitePath(src)}
        alt={alt}
        width={width}
        height={height}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : 'auto'}
      />
  );
  return (
    <figure className="editorial-art">
      {animationSrc ? <EditorialArtMotion src={sitePath(animationSrc)}>{illustration}</EditorialArtMotion> : illustration}
      <figcaption>
        <span>{kind}</span>
        <span>{caption}</span>
      </figcaption>
    </figure>
  );
}
