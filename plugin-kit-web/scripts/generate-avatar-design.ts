import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { avatarColors, avatarSizes, avatarStyles, defaultAvatarSize } from '../src/components/avatar/avatar-design.ts';

const outputPath = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../avatars/avatar.json');

// The avatar's design for hosts that render it on the server, such as Verbb Base.
const contents = `${JSON.stringify({ colors: avatarColors, styles: avatarStyles, sizes: avatarSizes, defaultSize: defaultAvatarSize }, null, 4)}\n`;

// `--check` confirms the published file matches the source without rewriting it.
if (process.argv.includes('--check')) {
    const current = await fs.readFile(outputPath, 'utf8').catch(() => '');

    if (current !== contents) {
        console.error(`${path.relative(process.cwd(), outputPath)} is out of date. Run \`npm run gen:avatar-design\`.`);
        process.exit(1);
    }

    console.log(`${path.relative(process.cwd(), outputPath)} is up to date.`);
} else {
    await fs.mkdir(path.dirname(outputPath), { recursive: true });
    await fs.writeFile(outputPath, contents, 'utf8');
    console.log(`Generated ${outputPath}`);
}
