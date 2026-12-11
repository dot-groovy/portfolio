import { Link } from "waku";
import Footer from "@/components/Footer";
import Header from "@/components/Header";

export default async function NotFoundPage() {
  return (
    <div className="page-wrapper">
      <Header />
      <main className="main-content">
        <div className="not-found fade-in">
          <h1>404</h1>
          <p>
            Nothing here. <Link to="/">Go back</Link>.
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
}

export const getConfig = async () =>
  ({
    render: "static",
  }) as const;
