#!/usr/bin/env node
import { readFileSync } from 'node:fs';
import { auditSandboxEnvironmentDocs, formatReport, parseArgs } from '../src/index.js';
const help=`api-sandbox-environment-doctor

Audit API sandbox/test environment docs for base URLs, credentials, test data, cleanup, webhooks, isolation, limits, go-live guidance, and safety warnings.

Usage:\n  api-sandbox-environment-doctor <file.md> [--min-score 80] [--json] [--expect-fail]\n`;
try{const args=parseArgs(process.argv.slice(2));if(args.help){console.log(help);process.exit(0)}if(!args.file)throw new Error('Missing file. Run with --help for usage.');const report=auditSandboxEnvironmentDocs(readFileSync(args.file,'utf8'),{minScore:args.minScore});if(args.json)console.log(JSON.stringify(report,null,2));else console.log(formatReport(report));process.exit((args.expectFail?!report.passed:report.passed)?0:1)}catch(e){console.error(`api-sandbox-environment-doctor: ${e.message}`);process.exit(2)}
