interface VideoProps {
  src: string;
  poster?: string;
  className?: string;
  autoPlay?: boolean;
  muted?: boolean;
  controls?: boolean;
  aspectRatio?: string | 'auto' | '16:9' | '4:3';
}

function getAspectRatioClass(aspectRatio: VideoProps['aspectRatio']) {
  switch (aspectRatio) {
    case '16:9':
      return 'aspect-video';
    case '4:3':
      return 'aspect-[4/3]';
    case 'auto':
    default:
      return '';
  }
}

export default function Video({
  className = '',
  src,
  poster,
  autoPlay = false,
  muted = false,
  controls = true,
  aspectRatio = 'auto',
}: VideoProps) {
  const ratioClass = getAspectRatioClass(aspectRatio);

  return (
    <div className={`${ratioClass} overflow-hidden rounded-lg bg-black ${className}`.trim()}>
      <video
        className="h-full w-full"
        src={src}
        poster={poster}
        autoPlay={autoPlay}
        muted={muted}
        controls={controls}
        playsInline
      />
    </div>
  );
}
