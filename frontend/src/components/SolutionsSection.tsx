import { useMemo, useState } from 'react';
import { SOLUTIONS, type SolutionItem } from '../data/siteData';
import { Icon } from './Icon';

interface SolutionsSectionProps {
  onSelectSolution: (solution: SolutionItem) => void;
}

export function SolutionsSection({ onSelectSolution }: SolutionsSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = useMemo(() => {
    const unique = Array.from(new Set(SOLUTIONS.map((s) => s.cat)));
    return ['All', ...unique];
  }, []);

  const filteredSolutions = useMemo(() => {
    if (selectedCategory === 'All') return SOLUTIONS;
    return SOLUTIONS.filter((s) => s.cat === selectedCategory);
  }, [selectedCategory]);

  return (
    <section className="sec" id="portfolio" aria-labelledby="pfT">
      <div className="wrap">
        <div className="sec-h" data-reveal>
          <span className="eyebrow">Solutions</span>
          <h2 id="pfT">What you can buy from us</h2>
          <p>
            Packaged deliverables with a defined scope. These are service packages, not past client
            projects. Select one to see what it includes.
          </p>
        </div>

        <div className="filters" role="group" aria-label="Filter solutions" data-reveal="fade">
          {categories.map((cat) => {
            const count =
              cat === 'All'
                ? SOLUTIONS.length
                : SOLUTIONS.filter((w) => w.cat === cat).length;
            return (
              <button
                key={cat}
                type="button"
                className="fbtn"
                aria-pressed={cat === selectedCategory}
                onClick={() => setSelectedCategory(cat)}
              >
                {cat} <span className="sr">({count} solutions)</span>
              </button>
            );
          })}
        </div>

        <div className="works" id="works" aria-live="polite">
          {filteredSolutions.length === 0 ? (
            <p className="empty-p">No solutions in this category yet.</p>
          ) : (
            filteredSolutions.map((work) => (
              <a
                key={`${selectedCategory}-${work.id}`}
                className="work"
                data-reveal="zoom"
                href={`#work-${work.id}`}
                onClick={(e) => {
                  if (e.metaKey || e.ctrlKey || e.shiftKey || e.button === 1) return;
                  e.preventDefault();
                  onSelectSolution(work);
                }}
              >
                <div className="wi">
                  <img
                    src={work.img}
                    alt={`Illustration for ${work.title}`}
                    width={820}
                    height={512}
                    loading="lazy"
                  />
                </div>
                <div className="wb">
                  <span className="tag">
                    {work.cat} · {work.type}
                  </span>
                  <h3>{work.title}</h3>
                  <span className="cl">For: {work.client}</span>
                  <p>{work.desc}</p>
                  <span className="go">
                    See what it includes <Icon name="arrow" size={18} />
                  </span>
                </div>
              </a>
            ))
          )}
        </div>
      </div>
    </section>
  );
}
