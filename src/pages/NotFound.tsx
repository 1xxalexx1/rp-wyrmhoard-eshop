import { Link } from "react-router";

function NotFound() {
  return (
    <section className="mx-auto max-w-3xl px-6 py-14">
      <div className="border-yellow bg-surface frame-active relative flex flex-col gap-5 border px-8 py-10">
        <span className="text-yellow font-vt bg-ink absolute top-0 left-3 z-10 -translate-y-1/2 px-1.5 text-sm leading-none">
          error 404
        </span>
        <h1 className="text-cream font-jac text-3xl leading-none">404</h1>
        <h2 className="text-cream font-jac text-2xl leading-none">
          This page has wandered off.
        </h2>
        <p className="text-cream-muted font-vt max-w-prose text-base leading-snug">
          We searched the hoard, the lair and the room nobody discusses. The
          page you wanted is not here. It may have been eaten by a mimic. Or the
          wyrm. It happens more than the guild admits.
        </p>
        <div className="mt-2 flex flex-wrap gap-4">
          <Link
            to="/products"
            className="text-ink bg-yellow border-yellow hover:bg-ink hover:text-yellow font-vt border px-5 py-1.5 text-base leading-none"
          >
            Back to the hoard
          </Link>
          <Link
            to="/"
            className="text-cream bg-ink border-yellow-dim hover:bg-yellow hover:text-ink hover:border-yellow font-vt border px-5 py-1.5 text-base leading-none"
          >
            Return home
          </Link>
        </div>
      </div>
    </section>
  );
}

export default NotFound;
