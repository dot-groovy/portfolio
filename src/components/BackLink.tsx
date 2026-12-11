import { Link } from "waku";

type Props = {
  className?: string;
};

export default function BackLink({
  className = "project-detail-back",
}: Props) {
  return (
    <Link to="/" className={className}>
      &larr; back
    </Link>
  );
}
