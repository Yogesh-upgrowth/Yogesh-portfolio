import type { ReactNode } from "react";
import { Link } from "wouter";

export type Reading = {
  heading: string;
  body: string;
  links: [string, string][];
  review?: {
    question: string;
    answer: string;
    steps: [string, string, string];
    link: [string, string];
    area?: string;
  };
  source?: [string, string];
  label?: string;
  application?: { heading: string; example: string; action: string; link: [string, string] };
};

export function ReadingNote({ note, children }: { note: Reading; children?: ReactNode }) {
  return <section data-reading-note="" className="my-9 min-w-0 border-y border-border py-6 text-left">
    {note.label && <p className="text-primary text-xs font-semibold uppercase tracking-wider mb-2">{note.label}</p>}
    <h2 className="font-serif text-2xl font-bold mb-3">{note.heading}</h2>
    <p className="leading-7">{note.body}</p>
    {children}
    {note.application && <div data-application="" className="mt-6 rounded-xl bg-muted/50 p-5">
      <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Illustrative example</p>
      <h3 className="mt-2 font-serif text-xl font-bold">{note.application.heading}</h3>
      <p className="mt-3 leading-7">{note.application.example}</p>
      <p className="mt-3 leading-7">{note.application.action}</p>
      <Link href={note.application.link[0]} className="mt-4 inline-block text-sm font-semibold text-primary underline underline-offset-4">{note.application.link[1]}</Link>
    </div>}
    {note.review && <div data-review="" className="mt-7 min-w-0 [overflow-wrap:anywhere]">
      <h3 className="font-serif text-xl font-bold">{note.review.question}</h3>
      <p className="mt-3 leading-7">{note.review.answer}</p>
      <ol className="list-decimal pl-5 space-y-2 my-4 leading-7 marker:font-semibold marker:text-primary">
        {note.review.steps.map(step => <li key={step} className="pl-1">{step}</li>)}
      </ol>
      <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm font-semibold">
        <Link className="text-primary underline underline-offset-4" href={note.review.link[0]}>{note.review.link[1]}</Link>
        {note.review.area && <Link href={"/contact#brief-" + note.review.area.toLowerCase().replaceAll(" ", "-")}
          className="rounded-lg border border-primary px-4 py-2 text-primary hover:bg-primary/10">
          Discuss {note.review.area} →
        </Link>}
      </div>
    </div>}
    {note.source && <p className="text-sm text-muted-foreground mt-4">{note.label === "Measurement notes" || note.label === "How to read the case" ? "Method reference only" : "Further reading"} · <a className="underline underline-offset-4" href={note.source[0]} rel="noopener noreferrer" target="_blank">{note.source[1]}</a></p>}
    <ul className="flex flex-wrap gap-x-5 gap-y-3 mt-5 text-sm font-semibold text-primary">
      {note.links.map(([url, name]) => <li key={url}><Link href={url} className="underline underline-offset-4">{name}</Link></li>)}
    </ul>
  </section>;
}
