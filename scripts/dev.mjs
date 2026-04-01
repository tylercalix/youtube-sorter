import { spawn } from 'node:child_process';

function run(name, color, cwd) {
  const child = spawn('npm', ['run', 'dev'], {
    cwd,
    stdio: ['inherit', 'pipe', 'pipe'],
    shell: true,
  });

  const prefix = `\x1b[${color}m[${name}]\x1b[0m`;

  child.stdout.on('data', (chunk) => {
    process.stdout.write(`${prefix} ${chunk}`);
  });

  child.stderr.on('data', (chunk) => {
    process.stderr.write(`${prefix} ${chunk}`);
  });

  return child;
}

const backend = run('backend', '36', 'backend');
const frontend = run('frontend', '35', 'frontend');

function shutdown(signal) {
  backend.kill(signal);
  frontend.kill(signal);
}

process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));

backend.on('exit', (code) => {
  if (code && code !== 0) {
    frontend.kill('SIGTERM');
    process.exit(code);
  }
});

frontend.on('exit', (code) => {
  if (code && code !== 0) {
    backend.kill('SIGTERM');
    process.exit(code);
  }
});
