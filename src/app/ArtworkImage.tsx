import { useState } from "react";
import { placeholderArtwork, publicAssetUrl } from "./assets/artwork";

type ArtworkImageProps = {
  path: string;
  alt: string;
  className?: string;
  width?: number;
  height?: number;
};

export function ArtworkImage(props: ArtworkImageProps) {
  return <ImageWithFallback key={props.path} {...props} />;
}

function ImageWithFallback({ path, alt, ...imageProps }: ArtworkImageProps) {
  const [failed, setFailed] = useState(false);
  const resolvedPath = failed || !path ? placeholderArtwork : path;
  return (
    <img
      {...imageProps}
      src={publicAssetUrl(resolvedPath)}
      alt={alt}
      onError={resolvedPath === placeholderArtwork ? undefined : () => setFailed(true)}
    />
  );
}
