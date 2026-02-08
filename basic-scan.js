#!/usr/bin/env node

/**
 * 🐝 Buzz Token Scanner — Example Usage
 * 
 * Run: node examples/basic-scan.js
 */

const scanner = require('../index');

async function main() {
  console.log('🐝 Buzz Token Scanner — Example Scan\n');

  // ─── Scan latest Solana tokens ───
  console.log('━━━ Scanning Latest Solana Tokens ━━━\n');
  const latest = await scanner.scanLatest({
    chain: 'solana',
    limit: 5,
    minLiquidity: 100000,
    minScore: 50,
  });

  for (const token of latest) {
    console.log(`${token.emoji} ${token.symbol} ${token.chainTag} — Score: ${token.score}/100 — ${token.action}`);
    console.log(`   MCap: $${token.metrics.marketCap.toLocaleString()} | Liq: $${token.metrics.liquidity.toLocaleString()} | Vol: $${token.metrics.volume24h.toLocaleString()}`);
    console.log(`   Address: ${token.address}`);
    console.log('');
  }

  // ─── Scan trending tokens ───
  console.log('━━━ Scanning Trending Tokens (All Chains) ━━━\n');
  const trending = await scanner.scanTrending({ limit: 5 });

  for (const token of trending) {
    console.log(`${token.emoji} ${token.symbol} ${token.chainTag} — Score: ${token.score}/100`);
    console.log(`   ${token.dexScreenerUrl}`);
    console.log('');
  }

  // ─── Search for a specific token ───
  console.log('━━━ Search: "jupiter" ━━━\n');
  const search = await scanner.searchAndScore('jupiter', { limit: 3 });

  for (const token of search) {
    console.log(`${token.emoji} ${token.symbol} ${token.chainTag} — Score: ${token.score}/100`);
    console.log(`   Breakdown: MCap ${token.scoreBreakdown.marketCap}/20 | Liq ${token.scoreBreakdown.liquidity}/25 | Vol ${token.scoreBreakdown.volume24h}/20 | Social ${token.scoreBreakdown.social}/15 | Age ${token.scoreBreakdown.tokenAge}/10 | Team ${token.scoreBreakdown.team}/10`);
    console.log('');
  }

  // ─── Generate full report ───
  console.log('━━━ Full Report ━━━\n');
  const allResults = [...latest, ...trending];
  const report = scanner.formatReport(allResults, 'Combined Scan Report');
  console.log(report);
}

main().catch(console.error);
