// Keep the guest-visible catalog and database seed consistent.
import { URL } from 'node:url';
import { readFileSync } from 'node:fs';
import { stdout } from 'node:process';
const catalog = JSON.parse(
  readFileSync(new URL('../src/features/achievements/catalog.json', import.meta.url), 'utf8'),
);
const quote = (value) => "'" + value.replaceAll("'", "''") + "'";
stdout.write(
  'insert into public.badges(id, name, description, sort_order) values\n' +
    catalog
      .map(
        (badge, index) =>
          '  (' +
          [quote(badge.id), quote(badge.name), quote(badge.description), index + 1].join(', ') +
          ')',
      )
      .join(',\n') +
    ';\n',
);
