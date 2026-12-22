import { useState } from 'react';
import { Search, X } from 'lucide-react';
import type { TopicSummary } from '../types';
import { TopicCard } from '../components/TopicCard';
import { BookStack } from '../components/Brand';
import { categories, type CategoryId } from '../data/library';

export function TopicSelectPage({
  topics,
  categoryId,
}: {
  topics: TopicSummary[];
  categoryId?: CategoryId;
}) {
  const [query, setQuery] = useState('');
  const selectedCategory = categories.find((category) => category.id === categoryId);
  const groups = categories
    .filter((category) => !categoryId || category.id === categoryId)
    .map((category) => ({
      ...category,
      items: category.topics
        .map((id) => topics.find((topic) => topic.id === id))
        .filter((topic): topic is TopicSummary => !!topic)
        .filter((topic) =>
          `${topic.title} ${topic.description}`.toLowerCase().includes(query.trim().toLowerCase()),
        ),
    }));
  const count = groups.reduce((total, group) => total + group.items.length, 0);

  return (
    <div className="page library-page">
      <header className="library-hero">
        <div>
          <p className="section-label">Your study library</p>
          <h1 tabIndex={-1}>{selectedCategory?.title ?? 'Build your dev foundations.'}</h1>
          <p className="subtitle">
            {selectedCategory
              ? 'Review key concepts and put your knowledge to the test.'
              : 'Review the concepts that matter in your first developer role.'}
          </p>
        </div>
        <BookStack />
      </header>
      <div className="search-field">
        <Search aria-hidden="true" />
        <label className="sr-only" htmlFor="topic-search">
          Search topics
        </label>
        <input
          id="topic-search"
          type="search"
          placeholder="Search topics"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
        {query && (
          <button
            className="icon-button"
            type="button"
            aria-label="Clear search"
            onClick={() => {
              setQuery('');
              document.getElementById('topic-search')?.focus();
            }}
          >
            <X aria-hidden="true" />
          </button>
        )}
      </div>
      <p className="sr-only" role="status">
        {count} {count === 1 ? 'topic' : 'topics'} found
      </p>
      {groups
        .filter((group) => group.items.length > 0)
        .map((group) => (
          <section
            className="topic-section"
            key={group.id}
            aria-labelledby={`category-${group.id}`}
          >
            <h2 className="section-heading" id={`category-${group.id}`}>
              {group.title}
            </h2>
            <div className="topics-grid">
              {group.items.map((topic) => (
                <TopicCard key={topic.id} topic={topic} />
              ))}
            </div>
          </section>
        ))}
      {count === 0 && (
        <div className="empty-state">
          <h2>No topics found</h2>
          <p>Try a different search term.</p>
          <button className="button button-secondary" onClick={() => setQuery('')}>
            Clear search
          </button>
        </div>
      )}
    </div>
  );
}
