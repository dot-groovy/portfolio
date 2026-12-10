"use client";

import { Link, useRouter } from "waku";

type Props = {
  className?: string;
};

export default function BackLink({
  className = "project-detail-back",
}: Props) {
  const router = useRouter();
  return (
    <Link
      to="/"
      className={className}
      onClick={(e) => {
        if (
          e.button !== 0 ||
          e.metaKey ||
          e.ctrlKey ||
          e.shiftKey ||
          e.altKey
        ) {
          return;
        }
        if (window.history.length > 1) {
          e.preventDefault();
          router.back();
        }
      }}
    >
      &larr; back
    </Link>
  );
}