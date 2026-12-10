"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { homePath } from "@/lib/paths";

type Props = {
  className?: string;
};

export default function BackLink({
  className = "project-detail-back",
}: Props) {
  const router = useRouter();
  const home = homePath();

  return (
    <Link
      href={home}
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