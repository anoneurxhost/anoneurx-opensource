import { ArrowRight, ExternalLink } from "lucide-react";
import { Link } from "react-router-dom";
import PageTransition from "@/components/PageTransition";

/** GitHub keeps the real list of who contributed, so this page points there instead of naming people. */
const ContributorsPage = () => (
  <PageTransition>
    <section className="px-4 py-24 sm:py-32">
      <div className="container mx-auto max-w-2xl text-center">
        <h1 className="mb-4 text-4xl font-bold text-white md:text-5xl">Contributors</h1>
        <p className="text-lg text-white/60">
          Our code is on GitHub, where each repository lists the people who have contributed to it.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <a
            href="https://github.com/anoneurx"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-950 transition-colors hover:bg-white/90"
          >
            View our repositories <ExternalLink className="h-4 w-4" />
          </a>
          <Link
            to="/opensource/contribute"
            className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
          >
            Start contributing <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  </PageTransition>
);

export default ContributorsPage;
