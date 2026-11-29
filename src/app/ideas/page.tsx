"use client";

import { useState } from "react";
import Header from "@/components/Header";
import StarburstDivider from "@/components/StarburstDivider";
import { ideaPartyItems } from "./ideaPartyData";

const filters = ["all","favorite","product","tech","song","question","business"];

export default function IdeasPage() {
  const [filter,setFilter] = useState("all");
  const [collapsed,setCollapsed] = useState<ReadonlySet<number>>(new Set<number>());
  const toggleSheet = (index:number) => setCollapsed(prev => {
    const next = new Set(prev);
    if (next.has(index)) next.delete(index); else next.add(index);
    return next;
  });
  const collapseAll = () => setCollapsed(new Set(ideaPartyItems.map((_,index)=>index)));
  const expandAll = () => setCollapsed(new Set<number>());
  return <div className="idea-corner-shell"><Header /><main className="idea-corner-page">
    <header className="idea-corner-intro"><h1>idea<br />corner</h1><p>art, odd questions, useful systems, and ideas with their shoes untied.</p></header>
    <nav className="idea-filters" aria-label="filter ideas">{filters.map(item => <button key={item} type="button" aria-pressed={filter===item} onClick={()=>setFilter(item)}>{item}</button>)}</nav>
    <StarburstDivider />
    <div className="setlist-toolbar" role="group" aria-label="Show or hide all idea sheets">
      <button type="button" onClick={collapseAll}>Collapse all sheets</button>
      <button type="button" onClick={expandAll}>Expand all sheets</button>
    </div>
    <section className="idea-corner-list" aria-label="ideas from Idea Party">{ideaPartyItems.map((idea,index)=>{
      const visible=filter==="all"||idea.tags.includes(filter); const sheet=idea.sheet; const isCollapsed=collapsed.has(index);
      return <article className="corner-idea" key={idea.title} hidden={!visible}>
        <div className="corner-idea-head">
          <span className="corner-number">{String(index+1).padStart(2,"0")}</span>
          <span className="corner-idea-copy"><strong>{idea.title}</strong>{idea.summary&&<p className="corner-summary">{idea.summary}</p>}</span>
          <span className="corner-tags">{idea.tags.map(tag=><span key={tag}>{tag}</span>)}</span>
        </div>
        <div className="corner-idea-body">
          <button className="corner-sheet-toggle" type="button" aria-expanded={!isCollapsed} aria-controls={`idea-${index+1}`} onClick={()=>toggleSheet(index)}>
            <span>{isCollapsed ? "Show" : "Hide"} {sheet ? "full sheet" : "note"}</span>
            <span className="corner-toggle-arrow" aria-hidden="true">{isCollapsed ? "▼" : "▲"}</span>
          </button>
          <div className="corner-sheet-body" id={`idea-${index+1}`} hidden={isCollapsed}>
            <p className="corner-panel-note"><strong>{sheet ? "core idea sheet" : "original idea note"}</strong>{sheet ? "the completed idea card from my Idea Party archive." : "this one is still loose. read the original note in Notion."}<a href={idea.url} target="_blank" rel="noreferrer">open in Notion ↗</a></p>
            {sheet&&<div className="corner-sheet">
              <section className="corner-block"><h2>Problem</h2><p>{sheet.problem}</p></section>
              <section className="corner-block"><h2>Idea</h2><p>{sheet.idea}</p></section>
              <section className="corner-block"><h2>Which will</h2><ol>{sheet.outcomes.map(outcome=><li key={outcome}>{outcome}</li>)}</ol></section>
              <section className="corner-block"><h2>What I need</h2><ul>{sheet.needs.map(need=><li key={need}>{need}</li>)}</ul></section>
            </div>}
          </div>
        </div>
      </article>})}</section>
  </main></div>;
}
