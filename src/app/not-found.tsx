import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { homePath } from "@/lib/paths";

export default function NotFound() {
  return (
    <div className="page-wrapper">
      <Header />
      <main className="main-content">
        <div className="not-found fade-in">
          <h1>404</h1>
          <p>
            Nothing here. <Link href={homePath()}>Go back</Link>.
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
