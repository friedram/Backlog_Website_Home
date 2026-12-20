// Runs automatically before every "npm run build" (see "prebuild" in package.json),
// including the GitHub deploy. If this fails, the build stops and NOTHING is deployed.
//
// Why: the deploy deletes from the server whatever disappeared from the build, and it
// deletes folders recursively. Once public/wp-content/ has been deployed, removing it
// from git would make the next deploy erase the live WordPress wp-content folder
// (plugins, themes, uploads). To turn the ID@Xbox style off, change the switch inside the
// plugin file instead of deleting it. See README, "WordPress bridge".
import { existsSync, statSync } from 'node:fs';

const keep = 'public/wp-content/mu-plugins/dbb-idatxbox-style.php';

if (!existsSync(keep) || statSync(keep).size === 0) {
  console.error(`
STOP: ${keep} is missing.

Do NOT deploy without it. Deploying a build that lacks it would delete the live
WordPress wp-content folder. Restore the file (git restore ${keep})
or, to turn the style off, set DBB_IDATXBOX_STYLE_ENABLED to false inside it.
`);
  process.exit(1);
}
console.log('check-wp-bridge: ok');
