import { InfoTooltip } from '../../components/InfoTooltip';
import { MAX_STAGE } from './model';

export const MASTERY_HELP =
  'Learning means you have started but not finished your first qualifying review. Finish a flashcard round and score at least 80% on the quiz. Return on the recommended dates: Reviewing (1–2), Confident (3–4), then Mastered (5). A lower score may move you back a stage.';

export function MasteryIndicator({
  stage,
  label,
  topicTitle,
}: {
  stage: number;
  label: string;
  topicTitle: string;
}) {
  return (
    <div className="mastery-indicator">
      <div className="progress-caption">
        <span className="inline-help">
          Mastery: {label}
          <InfoTooltip label="About mastery">{MASTERY_HELP}</InfoTooltip>
        </span>
        <span>
          {stage} / {MAX_STAGE} stages
        </span>
      </div>
      <div
        className="mastery-segments"
        role="progressbar"
        aria-label={`${topicTitle} mastery review stages`}
        aria-valuemin={0}
        aria-valuemax={MAX_STAGE}
        aria-valuenow={stage}
        aria-valuetext={`${stage} of ${MAX_STAGE} stages, ${label}`}
      >
        {Array.from({ length: MAX_STAGE }, (_, index) => (
          <span key={index} className={index < stage ? 'is-complete' : ''} aria-hidden="true" />
        ))}
      </div>
    </div>
  );
}
