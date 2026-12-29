import { useState } from "react";

type FrameProps = {
  src: string;
  alt: string;
  label: string;
  width: number;
  height: number;
  priority?: boolean;
};

function initials(label: string) {
  const words = label
    .split(/[\s—–-]+/)
    .map((word) => word.replace(/[^A-Za-zÀ-ÖØ-öø-ÿ0-9]/g, ""))
    .filter(Boolean);
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  const letters = words.slice(0, 2).map((word) => word[0]?.toUpperCase() ?? "");
  return letters.join("") || "·";
}

export function Frame({ src, alt, label, width, height, priority = false }: FrameProps) {
  const [failed, setFailed] = useState(!src);

  if (failed) {
    return (
      <div className="placeholder" role="img" aria-label={alt}>
        <span className="placeholder-initials" aria-hidden="true">
          {initials(label)}
        </span>
        <span className="placeholder-caption">
          <span>Image indisponible</span>
          <span>{label}</span>
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      width={width}
      height={height}
      decoding="async"
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      onError={() => setFailed(true)}
    />
  );
}
