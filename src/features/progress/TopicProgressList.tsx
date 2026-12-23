import { ArrowRight } from 'lucide-react';
import { Accordion } from '../../components/Accordion';
import { InfoTooltip } from '../../components/InfoTooltip';
import { categories } from '../../data/library';
import { topics } from '../../data/topics';
import { topicHref } from '../../utils/navigation';
import { emptyProgress, getCoverage, isTopicComplete } from './model';
import { useProgress } from './ProgressProvider';
import { COVERAGE_HELP, TopicProgress } from './TopicProgress';

export function TopicProgressList() {
  const { progress } = useProgress();
  return (
    <section className="mode-section topic-progress-section" aria-labelledby="your-topics">
      <h2 id="your-topics" className="section-heading">
        Your topics
      </h2>
      <p className="muted inline-help">
        Choose a category to see your progress.
        <InfoTooltip label="About topic progress">{COVERAGE_HELP}</InfoTooltip>
      </p>
      <div className="progress-topic-list">
        {categories.map(({ id, title, icon: Icon, topics: ids }) => {
          const complete = ids.filter((topicId) =>
            isTopicComplete(progress[topicId] ?? emptyProgress),
          ).length;
          return (
            <Accordion
              key={id}
              className="category-accordion"
              title={
                <span className="category-summary">
                  <span className="category-summary-icon">
                    <Icon aria-hidden="true" />
                  </span>
                  <span className="category-summary-copy">
                    <strong>{title}</strong>
                    <span className="muted">
                      {complete} of {ids.length} topics completed
                    </span>
                  </span>
                </span>
              }
            >
              {ids.map((topicId) => {
                const topic = topics.find((item) => item.id === topicId);
                if (!topic) return null;
                const activity = progress[topicId] ?? emptyProgress;
                const { percent } = getCoverage(topic, activity);
                const state = isTopicComplete(activity)
                  ? 'Completed'
                  : percent > 0
                    ? 'In progress'
                    : 'Not started';
                return (
                  <article key={topicId} className="progress-topic-row" aria-label={topic.title}>
                    <Accordion
                      className="topic-accordion"
                      title={
                        <span className="topic-row-summary">
                          <strong>{topic.title}</strong>
                          <span className="muted">
                            {state} · {percent}% studied
                          </span>
                        </span>
                      }
                    >
                      <TopicProgress topic={topic} variant="detail" />
                      <a href={topicHref(topicId)} className="topic-action">
                        Study topic <ArrowRight aria-hidden="true" />
                      </a>
                    </Accordion>
                  </article>
                );
              })}
            </Accordion>
          );
        })}
      </div>
    </section>
  );
}
