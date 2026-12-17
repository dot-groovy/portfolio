import BackLink from "@/components/BackLink";
import Footer from "@/components/Footer";
import Header from "@/components/Header";

export default async function AboutPage() {
  return (
    <div className="page-wrapper">
      <Header />
      <main className="main-content about-page fade-in">
        <BackLink />
        <div className="about-page-content">
        <p className="site-meta about-location">Location: Portugal</p>
        <p className="site-meta about-contact">
          <span>Email: luanmatheusiza@hotmail.com</span>
          <span>Phone: +351 965 575 178</span>
        </p>
        <p className="about-text">
          Since childhood, I have been curious about the world of technology and
          its potential to transform the world and make our daily lives easier.
          Whenever something new emerged, I would seek to understand how it
          worked and how I could use it to solve problems and find better
          solutions. When I started studying programming and developing my own
          projects, that curiosity grew into an even greater passion for
          learning, creating, and exploring new possibilities through
          technology.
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
