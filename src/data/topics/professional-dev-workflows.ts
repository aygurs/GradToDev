import type { TopicContent } from '../../types';

export default {
  "flashcards": [
    {
      "id": "professional-dev-workflows-card-01",
      "front": "What should a Git commit represent?",
      "back": "A Git commit saves a snapshot of changes with a message explaining why.",
      "example": "git commit -m"
    },
    {
      "id": "professional-dev-workflows-card-02",
      "front": "Why work on a branch?",
      "back": "A branch lets you work on changes without touching the main line directly.",
      "example": "feature/add-quiz"
    },
    {
      "id": "professional-dev-workflows-card-03",
      "front": "What does git merge do?",
      "back": "A merge combines changes from one branch into another.",
      "example": "git merge main"
    },
    {
      "id": "professional-dev-workflows-card-04",
      "front": "What does git rebase do, and why be careful with shared history?",
      "back": "Rebase replays commits on a new base and creates new commit identities. Avoid rewriting shared history without agreement.",
      "example": "git rebase main"
    },
    {
      "id": "professional-dev-workflows-card-05",
      "front": "What should a pull request communicate?",
      "back": "A pull request proposes changes and invites review before merging.",
      "example": "open PR"
    },
    {
      "id": "professional-dev-workflows-card-06",
      "front": "What makes code review useful?",
      "back": "Code review improves quality through feedback before code reaches users.",
      "example": "request changes"
    },
    {
      "id": "professional-dev-workflows-card-07",
      "front": "What is continuous integration?",
      "back": "CI automatically checks code with tests, linting or builds on each change.",
      "example": "GitHub Actions"
    },
    {
      "id": "professional-dev-workflows-card-08",
      "front": "What is continuous delivery or deployment?",
      "back": "CD automatically prepares or deploys code after checks pass.",
      "example": "deploy pipeline"
    },
    {
      "id": "professional-dev-workflows-card-09",
      "front": "What are environment variables used for?",
      "back": "Environment variables supply configuration outside source code. Server-side secrets need protection; variables exposed in client bundles are public.",
      "example": "VITE_API_URL"
    },
    {
      "id": "professional-dev-workflows-card-10",
      "front": "How do feature flags reduce rollout risk?",
      "back": "A feature flag turns functionality on or off without redeploying code.",
      "example": "enableNewSearch"
    },
    {
      "id": "professional-dev-workflows-card-11",
      "front": "How do major, minor and patch releases differ?",
      "back": "Semantic versioning communicates breaking, feature and patch changes.",
      "example": "1.4.2"
    },
    {
      "id": "professional-dev-workflows-card-12",
      "front": "What belongs in a changelog?",
      "back": "A changelog records meaningful changes between versions.",
      "example": "Added quiz results"
    },
    {
      "id": "professional-dev-workflows-card-13",
      "front": "What should an actionable work ticket contain?",
      "back": "An issue ticket describes work, context, acceptance criteria and discussion.",
      "example": "Jira ticket"
    },
    {
      "id": "professional-dev-workflows-card-14",
      "front": "What are acceptance criteria?",
      "back": "Acceptance criteria define what must be true for work to be considered done.",
      "example": "Given/When/Then"
    },
    {
      "id": "professional-dev-workflows-card-15",
      "front": "How does a definition of done differ from acceptance criteria?",
      "back": "Definition of done is the team’s shared quality bar before work is complete.",
      "example": "tests pass, reviewed"
    },
    {
      "id": "professional-dev-workflows-card-16",
      "front": "What is a sprint intended to achieve?",
      "back": "A sprint is a short planned period of work, often one or two weeks.",
      "example": "2-week sprint"
    },
    {
      "id": "professional-dev-workflows-card-17",
      "front": "What should a daily standup accomplish?",
      "back": "A standup is a short team sync on progress, blockers and plans.",
      "example": "daily standup"
    },
    {
      "id": "professional-dev-workflows-card-18",
      "front": "How can a retrospective improve team processes?",
      "back": "A retrospective helps the team improve its process after a sprint.",
      "example": "what went well"
    },
    {
      "id": "professional-dev-workflows-card-19",
      "front": "What makes documentation useful?",
      "back": "Documentation explains how code, systems or decisions work for future readers.",
      "example": "README"
    },
    {
      "id": "professional-dev-workflows-card-20",
      "front": "What should a project README explain?",
      "back": "A README explains what the project is and how to run or use it.",
      "example": "npm install"
    },
    {
      "id": "professional-dev-workflows-card-21",
      "front": "What is an architecture decision record?",
      "back": "An ADR records an important architecture decision and why it was made.",
      "example": "ADR-001"
    },
    {
      "id": "professional-dev-workflows-card-22",
      "front": "How should dependency updates be approached?",
      "back": "Dependency updates bring fixes and features but need testing for breaking changes.",
      "example": "npm update"
    },
    {
      "id": "professional-dev-workflows-card-23",
      "front": "What can a dependency security audit tell you?",
      "back": "A security audit checks dependencies or code for known vulnerabilities.",
      "example": "npm audit"
    },
    {
      "id": "professional-dev-workflows-card-24",
      "front": "What is a release branch?",
      "back": "A release branch stabilises code before shipping a version.",
      "example": "release/1.2"
    },
    {
      "id": "professional-dev-workflows-card-25",
      "front": "What makes a rollback plan reliable?",
      "back": "A rollback plan identifies known-good versions, recovery steps and compatibility risks such as database migrations. Test it before an emergency.",
      "example": "rollback deployment"
    },
    {
      "id": "professional-dev-workflows-extra-card-conventional-commits",
      "front": "What are Conventional Commits?",
      "back": "Conventional Commits use prefixes like feat:, fix: and chore: to make commit intent clear and support automated changelogs.",
      "example": "feat: add quiz results summary"
    },
    {
      "id": "professional-dev-workflows-extra-card-trunk-based",
      "front": "What is trunk-based development?",
      "back": "Trunk-based development means developers integrate small changes into the main branch frequently, often using feature flags for unfinished work.",
      "example": "Small PRs merged daily into main."
    },
    {
      "id": "professional-dev-workflows-extra-card-codeowners",
      "front": "What is CODEOWNERS?",
      "back": "CODEOWNERS maps files or folders to people/teams who should review changes. It helps route PR reviews to the right experts.",
      "example": "/src/design-system/ @team/design-system"
    }
  ],
  "questions": [
    {
      "id": "professional-dev-workflows-practice-01",
      "type": "scenario",
      "prompt": "You need to work on a new feature without disrupting main. What is the usual first step?",
      "correctAnswer": "Create a feature branch from the agreed up-to-date base",
      "options": [
        "Create a feature branch from the agreed up-to-date base",
        "Create the branch from an old local commit without checking its base",
        "Keep all changes unstaged on main until finished",
        "Create a separate copy without shared history"
      ],
      "explanation": "A branch isolates changes and supports review and integration."
    },
    {
      "id": "professional-dev-workflows-practice-02",
      "type": "multiple-choice",
      "prompt": "What does git status help you inspect?",
      "correctAnswer": "Working-tree and staging-area changes",
      "options": [
        "Working-tree and staging-area changes",
        "Differences between any two selected commits",
        "The author and message of each previous commit",
        "The files included in the last GitHub release"
      ],
      "explanation": "It reports tracked modifications, staged changes and untracked files."
    },
    {
      "id": "professional-dev-workflows-practice-03",
      "type": "type-answer",
      "prompt": "Which Git command stages a file named app.ts?",
      "correctAnswer": "git add app.ts",
      "explanation": "git add records the selected changes in the index for the next commit."
    },
    {
      "id": "professional-dev-workflows-practice-04",
      "type": "multiple-choice",
      "prompt": "Why prefer small meaningful commits?",
      "correctAnswer": "They make review, history and targeted reverts easier",
      "options": [
        "They make review, history and targeted reverts easier",
        "They reduce the number of files needing lint checks",
        "They ensure every branch has the same history",
        "They guarantee integration will never need conflict resolution"
      ],
      "explanation": "Cohesive commits provide understandable changes and safer recovery."
    },
    {
      "id": "professional-dev-workflows-practice-05",
      "type": "scenario",
      "prompt": "A commit on your local feature branch caused a bug. You want a new commit that undoes it without rewriting shared history. What command fits?",
      "correctAnswer": "git revert <commit>",
      "options": [
        "git revert <commit>",
        "git reset --hard <commit>",
        "git clean -fd",
        "git branch -D main"
      ],
      "explanation": "revert creates a new inverse commit, preserving public history."
    },
    {
      "id": "professional-dev-workflows-practice-06",
      "type": "multiple-choice",
      "prompt": "How does merging differ from rebasing?",
      "correctAnswer": "Merge combines histories; rebase replays commits onto a new base",
      "options": [
        "Merge combines histories; rebase replays commits onto a new base",
        "Merge copies commits to a new base; rebase creates a merge commit",
        "Merge always fast-forwards; rebase always preserves commit IDs",
        "Both preserve the exact commit graph and differ only in naming"
      ],
      "explanation": "Rebase changes commit identities. Avoid rebasing shared branches unless coordinated."
    },
    {
      "id": "professional-dev-workflows-practice-07",
      "type": "scenario",
      "prompt": "Two branches modify the same lines and Git cannot combine them. What is the appropriate response?",
      "correctAnswer": "Inspect both intended changes, resolve the conflict and test",
      "options": [
        "Inspect both intended changes, resolve the conflict and test",
        "Always accept your own version blindly",
        "Delete the conflicted file",
        "Force-push immediately"
      ],
      "explanation": "Conflict resolution requires understanding both changes and verifying the combined behaviour."
    },
    {
      "id": "professional-dev-workflows-practice-08",
      "type": "multiple-choice",
      "prompt": "What makes a good pull request description?",
      "correctAnswer": "Context, intended changes, testing evidence and relevant limitations",
      "options": [
        "Context, intended changes, testing evidence and relevant limitations",
        "A complete list of changed filenames without the reason for changes",
        "A summary of the desired feature without implementation or checks",
        "Only the linked ticket, leaving the reviewer to infer risks"
      ],
      "explanation": "Reviewers need to understand why the change exists and how it was validated."
    },
    {
      "id": "professional-dev-workflows-practice-09",
      "type": "true-false",
      "prompt": "True or false: A green CI pipeline only verifies the checks that were configured to run.",
      "correctAnswer": "True",
      "options": [
        "True",
        "False"
      ],
      "explanation": "CI verifies configured checks. Acceptance criteria, review and appropriate testing still matter."
    },
    {
      "id": "professional-dev-workflows-practice-10",
      "type": "multiple-choice",
      "prompt": "What is continuous integration designed to provide?",
      "correctAnswer": "Frequent integration with automated feedback on changes",
      "options": [
        "Frequent integration with automated feedback on changes",
        "Deploy every completed feature immediately to customers",
        "Combine development branches only at the end of a release",
        "Run a nightly build without integrating contributors’ changes"
      ],
      "explanation": "CI helps detect integration failures early through consistent automated checks."
    },
    {
      "id": "professional-dev-workflows-practice-11",
      "type": "scenario",
      "prompt": "A deployment pipeline should prevent known lint or test failures reaching production. Where should the checks run?",
      "correctAnswer": "Before the deployment step, failing the pipeline if they fail",
      "options": [
        "Before the deployment step, failing the pipeline if they fail",
        "Only on the production server after it is serving traffic",
        "In a separate optional workflow that can fail without blocking deployment",
        "Only on the feature author’s workstation"
      ],
      "explanation": "Quality gates provide repeatable evidence before publishing artefacts."
    },
    {
      "id": "professional-dev-workflows-practice-12",
      "type": "multiple-choice",
      "prompt": "A bug fix is backward compatible and uses semantic versioning. Which segment ordinarily increases?",
      "correctAnswer": "Patch",
      "options": [
        "Patch",
        "Major",
        "Minor only",
        "All three simultaneously"
      ],
      "explanation": "Semantic versioning reserves patch increases for backward-compatible bug fixes, minor for compatible features and major for incompatible API changes."
    },
    {
      "id": "professional-dev-workflows-practice-13",
      "type": "type-answer",
      "prompt": "Which Conventional Commits prefix commonly denotes a bug fix?",
      "correctAnswer": "fix:",
      "explanation": "A fix commit indicates a bug correction; exact team conventions may differ.",
      "acceptedAnswers": [
        "fix"
      ]
    },
    {
      "id": "professional-dev-workflows-practice-14",
      "type": "scenario",
      "prompt": "A story asks for a working search feature but has vague expectations. What should you clarify before implementation?",
      "correctAnswer": "Acceptance criteria, search behaviour and edge cases",
      "options": [
        "Acceptance criteria, search behaviour and edge cases",
        "The detailed implementation before agreeing on expected behaviour",
        "The test framework before knowing what should happen",
        "Only the planned delivery date and estimate"
      ],
      "explanation": "Clear acceptance criteria create shared understanding and support targeted testing."
    },
    {
      "id": "professional-dev-workflows-practice-15",
      "type": "multiple-choice",
      "prompt": "Why keep a README with install commands and configuration notes?",
      "correctAnswer": "New contributors can reproduce setup without guessing",
      "options": [
        "New contributors can reproduce setup without guessing",
        "It records every installed dependency version",
        "It guarantees all contributors use identical operating systems",
        "It replaces API documentation and inline explanations"
      ],
      "explanation": "A reproducible setup reduces onboarding friction and documents how the project operates."
    },
    {
      "id": "professional-dev-workflows-practice-16",
      "type": "scenario",
      "prompt": "A teammate commits a real API secret to a public repository. What should happen first?",
      "correctAnswer": "Treat the secret as exposed and revoke or rotate it promptly",
      "options": [
        "Treat the secret as exposed and revoke or rotate it promptly",
        "Only delete it from the current file",
        "Rename the secret without rotation",
        "Ignore it if the repository was public briefly"
      ],
      "explanation": "Removing a commit does not make an exposed credential safe. Rotate it and coordinate repository cleanup."
    },
    {
      "id": "professional-dev-workflows-practice-17",
      "type": "multiple-choice",
      "prompt": "What benefit does a lockfile provide?",
      "correctAnswer": "Records resolved dependency versions for reproducible installs",
      "options": [
        "Records resolved dependency versions for reproducible installs",
        "Guarantees dependencies are free of vulnerabilities",
        "Prevents every transitive dependency from changing forever",
        "Stores API credentials"
      ],
      "explanation": "Commit the lockfile and use consistent package-manager commands to reproduce the dependency tree."
    },
    {
      "id": "professional-dev-workflows-practice-18",
      "type": "true-false",
      "prompt": "True or false: A feature flag should replace all tests for a new feature because it can be disabled.",
      "correctAnswer": "False",
      "options": [
        "True",
        "False"
      ],
      "explanation": "Flags reduce rollout risk but do not establish correctness or eliminate the need for tests."
    },
    {
      "id": "professional-dev-workflows-practice-19",
      "type": "scenario",
      "prompt": "A team is repeatedly missing sprint goals because of unplanned support work. What should the retrospective investigate?",
      "correctAnswer": "Capacity, interruptions and process improvements",
      "options": [
        "Capacity, interruptions and process improvements",
        "Keep support capacity unchanged and shorten estimates",
        "Measure only the number of completed tickets, regardless of effort",
        "Move all unplanned support tasks into the next sprint without reviewing them"
      ],
      "explanation": "A retrospective helps the team adapt based on observed constraints."
    },
    {
      "id": "professional-dev-workflows-practice-20",
      "type": "multiple-choice",
      "prompt": "A release must be rolled back after an incident. What helps?",
      "correctAnswer": "Known deployable versions and a tested rollback procedure",
      "options": [
        "Known deployable versions and a tested rollback procedure",
        "A recent source branch without reproducible build artifacts",
        "Versioned releases but no tested data migration recovery",
        "A documented release checklist that only describes roll-forward"
      ],
      "explanation": "Reproducible releases and recovery procedures reduce uncertainty when restoring service."
    },
    {
      "id": "professional-dev-workflows-practice-21",
      "type": "multiple-choice",
      "prompt": "Why write an architecture decision record for a significant technical choice?",
      "correctAnswer": "Capture context, considered alternatives and why a decision was made",
      "options": [
        "Capture context, considered alternatives and why a decision was made",
        "Record the final architecture but omit alternatives and constraints",
        "Replace user acceptance criteria with implementation details",
        "Record every implementation commit regardless of decision significance"
      ],
      "explanation": "An ADR documents reasoning so future maintainers understand trade-offs and can revisit decisions."
    },
    {
      "id": "professional-dev-workflows-practice-22",
      "type": "multiple-choice",
      "prompt": "A security update changes a transitive dependency. What is a prudent approach?",
      "correctAnswer": "Review the change, update the lockfile and run relevant checks",
      "options": [
        "Review the change, update the lockfile and run relevant checks",
        "Upgrade every package to the latest major version and only check installation",
        "Change the manifest without regenerating its lockfile",
        "Check the advisory severity but leave the vulnerable version indefinitely"
      ],
      "explanation": "Plan and validate dependency changes, especially changes with breaking or broad effects."
    },
    {
      "id": "professional-dev-workflows-practice-23",
      "type": "scenario",
      "prompt": "A teammate wants to integrate small changes frequently to reduce long-running branch conflicts. Which workflow is aligned with that approach?",
      "correctAnswer": "Short-lived branches and frequent tested integration",
      "options": [
        "Short-lived branches and frequent tested integration",
        "Keep each feature branch until every sprint goal is complete",
        "Stabilise all changes in one integration branch for a month",
        "Integrate only at major release boundaries"
      ],
      "explanation": "Trunk-based practices favour frequent, small integration, often with short-lived branches and quality gates."
    },
    {
      "id": "professional-dev-workflows-practice-24",
      "type": "multiple-choice",
      "prompt": "How does a CODEOWNERS file help a project on a compatible hosting platform?",
      "correctAnswer": "Requests review from designated owners for affected paths",
      "options": [
        "Requests review from designated owners for affected paths",
        "Automatically grants merge approval whenever an owner commits",
        "Assigns issue ownership based on the date a file changed",
        "Controls which users can read individual source files"
      ],
      "explanation": "Ownership rules guide review responsibility; repository protection settings determine enforcement."
    },
    {
      "id": "professional-dev-workflows-practice-25",
      "type": "true-false",
      "prompt": "True or false: A changelog should include only implementation details even when changes affect users.",
      "correctAnswer": "False",
      "options": [
        "True",
        "False"
      ],
      "explanation": "A useful changelog describes meaningful changes and incompatibilities in terms relevant to its intended readers."
    }
  ]
} satisfies TopicContent;
