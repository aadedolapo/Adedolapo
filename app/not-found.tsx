import { ButtonLink } from "@/components/ui/ButtonLink";

export default function NotFound() {
  return (
    <section className="shell flex min-h-[70svh] flex-col justify-center py-24">
      <p className="t-label">Error 404</p>
      <h1 className="t-h2 mt-6 max-w-[18ch]">This page isn&rsquo;t part of the atlas.</h1>
      <div className="mt-10">
        <ButtonLink href="/">Back to the homepage</ButtonLink>
      </div>
    </section>
  );
}
