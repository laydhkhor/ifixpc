import { useState, type ImgHTMLAttributes } from "react";

type LazyImageProps = ImgHTMLAttributes<HTMLImageElement> & {
  wrapperClassName?: string;
  skeletonClassName?: string;
};

export default function LazyImage({
  alt,
  className = "",
  wrapperClassName = "",
  skeletonClassName = "",
  loading = "lazy",
  decoding = "async",
  onLoad,
  ...props
}: LazyImageProps) {
  const [loaded, setLoaded] = useState(false);

  return (
    <span className={`relative block ${wrapperClassName}`}>
      {!loaded && (
        <span
          aria-hidden="true"
          className={`image-skeleton absolute inset-0 ${skeletonClassName}`}
        />
      )}
      <img
        {...props}
        alt={alt}
        className={`${className} transition-opacity duration-500 ${
          loaded ? "opacity-100" : "opacity-0"
        }`}
        decoding={decoding}
        loading={loading}
        onLoad={(event) => {
          setLoaded(true);
          onLoad?.(event);
        }}
      />
    </span>
  );
}
