import { Link } from "wouter";
import type { ReactNode } from "react";

export type ExampleData = {
  title: string;
  rows: string[][];
  note: string;
  links: string[][];
};

export function Example({ data, label = "Worked example", children }: { data: ExampleData; label?: string; children?: ReactNode }) {
  const {title, rows, note, links} = data;
  return <section className="my-8 p-4 sm:p-6 bg-muted/30 rounded-2xl border border-border min-w-0" aria-label={title}>
    <p className="uppercase text-xs font-bold tracking-wider text-primary mb-2">{label}</p>
    <h2 className="font-serif text-2xl font-bold mb-4">{title}</h2>
    {rows.length > 0 && <div className="overflow-x-auto mb-5">
      <table className="w-full text-sm text-left">
        <thead><tr>{rows[0].map(x=><th className="py-2 pr-3" scope="col" key={x}>{x}</th>)}</tr></thead>
        <tbody>{rows.slice(1).map(([k,...cells])=><tr className="border-t align-top" key={k}>
          <th scope="row" className="py-3 pr-3 font-medium">{k}</th>
          {cells.map((x,j)=><td key={j} className="py-3 pr-3 leading-relaxed">{x}</td>)}
        </tr>)}</tbody>
      </table>
    </div>}
    <p className="leading-7">{note}</p>
    {children}
    <div className="flex flex-wrap gap-x-5 gap-y-3 mt-5 text-sm font-semibold text-primary">
      {links.map(([name,url])=>url.startsWith("/downloads/") ?
        <a key={url} className="underline" download href={url}>{name} ↓</a> :
        <Link key={url} href={url} className="hover:underline">{name} →</Link>)}
    </div>
  </section>;
}
