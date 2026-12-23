import { stdout } from 'node:process';
// Generate the SQL seed from the curriculum without importing it into the app bundle.
import { readdirSync, readFileSync } from 'node:fs';
const quote = (value) => "'" + value.replaceAll("'", "''") + "'";
const rows = [];
for (const name of readdirSync('src/data/topics').filter(
  (n) => n.endsWith('.ts') && n !== 'index.ts',
)) {
  const source = readFileSync('src/data/topics/' + name, 'utf8');
  const content = JSON.parse(
    source.slice(
      source.indexOf('export default ') + 15,
      source.lastIndexOf(' satisfies TopicContent;'),
    ),
  );
  for (const q of content.questions) {
    const exact = Boolean(q.options?.length);
    rows.push(
      '  (' +
        [
          quote(name.slice(0, -3)),
          quote(q.id),
          exact,
          Boolean(q.caseInsensitive),
          'array[' +
            [q.correctAnswer, ...(exact ? [] : (q.acceptedAnswers ?? []))].map(quote).join(', ') +
            ']',
        ].join(', ') +
        ')',
    );
  }
}
stdout.write(
  'insert into gradtodev_private.answer_keys(topic_id, item_id, exact_match, case_insensitive, answers) values\n' +
    rows.join(',\n') +
    ';\n',
);
