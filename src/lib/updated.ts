// Data da última mudança do site (último commit). O site é refeito todo dia; usar a hora da publicação faria
// o Google achar que tudo muda diariamente e passar a ignorar a data. Sem git, cai na hora atual.
import { execSync } from 'node:child_process';

function lastCommit(): Date {
  try {
    const d = new Date(execSync('git log -1 --format=%cI', { stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim());
    return Number.isNaN(d.getTime()) ? new Date() : d;
  } catch {
    return new Date();
  }
}

export const updatedAt = lastCommit();
