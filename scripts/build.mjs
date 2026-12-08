import { spawnSync } from 'node:child_process';

const rawArgs = process.argv.slice(2);
const mappedArgs = [];
let hasConfig = false;

for (let i = 0; i < rawArgs.length; i++) {
  const arg = rawArgs[i];
  if (arg === '--prod') {
    mappedArgs.push('--configuration', 'prod');
    hasConfig = true;
  } else if (arg === '--dev') {
    mappedArgs.push('--configuration', 'dev');
    hasConfig = true;
  } else if (arg === '--configuration' || arg === '-c' || arg.startsWith('--configuration=')) {
    mappedArgs.push(arg);
    hasConfig = true;
  } else {
    mappedArgs.push(arg);
  }
}

if (!hasConfig) {
  console.error(
    '\n❌ Build blocked: bare "ng build" / "npm run build" is disabled.\n' +
    '   Please specify a target environment:\n' +
    '     • Production: npm run build -- --prod   (or npm run build:prod)\n' +
    '     • Development: npm run build -- --dev   (or npm run build:dev)\n'
  );
  process.exit(1);
}

const result = spawnSync('npx', ['ng', 'build', ...mappedArgs], {
  stdio: 'inherit',
  shell: process.platform === 'win32'
});

process.exit(result.status ?? 1);
