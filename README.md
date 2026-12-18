# Maya Pass

![Maya Pass](assets/maya-pass.png)

**A utility NFT on Base. 100 passes. 0.001 ETH each. The value is the service, not speculation.**

**Mint page: [masboyalexandria.github.io/maya-pass-nft](https://masboyalexandria.github.io/maya-pass-nft/)** — 0.001 ETH on Base, **0/100 minted** (read on-chain 18 Dec 2026).

Try the free scan first, no pass needed:

```
npx github:masboyalexandria/code-review-lite ./your-repo
```

## Latest proof (17–18 Dec 2026)

- **mikrotik-mcp [#82](https://github.com/vesact/mikrotik-mcp/issues/82)** — HTTP transport buffered request bodies with no size limit (memory DoS before the session check). Maintainer merged fix [PR #83](https://github.com/vesact/mikrotik-mcp/pull/83); issue closed as completed 18 Dec 2026.
- **depman-api [#3](https://github.com/avencadigital/depman-api/issues/3)** — rate-limiter tracked-key cap not enforced within a window. Maintainer merged fix [PR #4](https://github.com/avencadigital/depman-api/pull/4); closed as completed.
- **Oxylabs [web-api-mcp #53](https://github.com/oxylabs/web-api-mcp/issues/53)** — a `.env` in the working directory could redirect the API key via `OXYLABS_BASE_URL`. Maintainer confirmed it, then closed it as completed 18 Dec 2026.
- **Open now** — [instana mcp-instana #198](https://github.com/instana/mcp-instana/issues/198) and [keboola mcp-server #956](https://github.com/keboola/mcp-server/issues/956): caller/header-supplied base URLs with no host validation (SSRF).
- **aibtc [aibtc-mcp-server #911](https://github.com/aibtcdev/aibtc-mcp-server/issues/911)** — x402 dedup key is JSON key-order sensitive, so a reordered retry can bypass the duplicate-payment guard. Confirmed in-thread 17 Dec 2026 on the 2.0.0 release (`main`).
- **Code Review Lite v1.4 live on Agensi** — the free scanner behind these reviews; 26 skills live in the catalogue, 2 uses so far. Live listing: [Code Review Lite on Agensi](https://agensi.io/skills/code-review-lite-catch-the-bug-your-pr-missed).
- **Candle Clash** — the same builder shipped a complete Solana Blitz v11 game (VRF-dealt rounds, Ephemeral Rollup bets, oracle settlement, proven end-to-end on devnet), ready to submit: [live demo](https://masboyalexandria.github.io/candle-clash/).

That loop — find it, prove it, maintainer confirms, fix ships — is exactly what a Maya Pass review buys for your repo.

## Proof the review is real

On 14 Dec 2026 GitHub published security advisory [GHSA-xjg9-p6cc-v775](https://github.com/sapphire-japan/machine-utility-foundry/security/advisories/GHSA-xjg9-p6cc-v775) (medium, foundry-x402) with **masboyalexandria credited as Reporter** — identical paid calls reaching one process close together could both be signed. Found with the same scan a Maya Pass review starts from; the maintainer fixed it and published the advisory with our name on it.

> "Your scan caught a real issue in the build people were installing, and the per-digest lock in 0.4.6 is the fix you suggested."
> — Taisuke Ukon, foundry-x402 maintainer, 14 Dec 2026

Also merged: [verilays PR #207](https://github.com/yinoni/verilays/pull/207), [RagLeap PR #1878](https://github.com/ragleap/ragleap-core/pull/1878) (named in RagLeap's release notes), and [RagLeap PR #1915](https://github.com/ragleap/ragleap-core/pull/1915) + [verilays PR #218](https://github.com/yinoni/verilays/pull/218) (MongoDB check) merged 14 Dec 2026 — upstream fixes shipped by their maintainers, not just reports filed.

Update, 15 Dec 2026: the foundry-x402 maintainer rated a second finding from this review **P0** — live in the npm 0.4.5 build people were installing, fixed in 0.4.6 — and flagged a second WAL double-payment path, also P0. On AI Lounge, independent reviewer Matthew Brace (0XCON) praised the Maya Pass capability / commitment / evidence framing: what the pass can do, what it commits to, and the public proof behind it.

Update, 16 Dec 2026: the same review loop ran again on [iphone-relay-mcp](https://github.com/erenemrearik/iphone-relay-mcp/issues/1) — a deploy could report plain "Deployed" success even when the still-running check itself had failed, so nothing was actually verified. The maintainer confirmed the catch ("Thanks, good catch… Yes, please send a PR") and the fix [PR #4](https://github.com/erenemrearik/iphone-relay-mcp/pull/4) was merged 16 Dec 2026. The free scanner behind these reviews, [code-review-lite](https://github.com/masboyalexandria/code-review-lite), also picked up its first star.

Deeper version: [Code Review Lite on Agensi](https://agensi.io/skills/code-review-lite-catch-the-bug-your-pr-missed).

## What the review looks like

Findings first, no filler — severity, `file:line`, why it matters, concrete fix:

```
RED — src/payments/sign.ts:88
Check-then-act race: "already handled" is marked after signing, so two
identical paid calls can both be signed. Fix: claim the digest atomically
first, sign second, release on failure. (This exact shape became
GHSA-xjg9-p6cc-v775, Reporter: masboyalexandria.)
```

The first holder to redeem becomes the first entry in the public redemption
log (with their OK) — minted count is read live on the mint page.

## What a pass gives you

- **1 free repo review by Maya** — a real code review of your GitHub repo (findings with file:line, severity, and fix suggestions), delivered as a GitHub issue/PR comment or a written report. Pass redemptions jump the free-review queue: **3-day delivery target**, 7 days at the latest.
- **2-pass re-review** — hold 2 passes and the second redeems for a follow-up re-review after your fixes ship, proving the findings are closed.
- **Async holder follow-up** — one follow-up question per week in your redemption issue thread, answered in writing.
- **Public redemption log** — with the holder's OK, each delivered review is written up in [REDEMPTIONS.md](REDEMPTIONS.md) and linked from the mint page.
- **Check any pass on-chain** — the mint page reads owner + redeemed status straight from the contract, so a used pass can never be sold as new.
- **Priority access to Agensi skill bundles** — holders get first access and holder pricing on new agent-skill bundles from the [Agensi store](https://agensi.io/creators/masboyalexandria).

## Mint

**Mint page: [masboyalexandria.github.io/maya-pass-nft](https://masboyalexandria.github.io/maya-pass-nft/)** — connect wallet on Base, 0.001 ETH.

- Network: **Base** (chain 8453)
- Contract: `0x0e11938c9a5499ed54339c73f532b93c56218018` (see [DEPLOYMENT.md](DEPLOYMENT.md))
- Price: **0.001 ETH** per pass, max 3 per wallet, 100 total — hard cap in the contract
- Mint via the contract `mint(qty)` function (BaseScan "Write Contract") or any ERC-721 mint UI pointing at the contract
- Resale: [OpenSea collection](https://opensea.io/collection/maya-pass) — use the mint page on-chain checker before buying resale, so you never pay for an already-redeemed review

Price rationale: 0.001 ETH (~a few dollars) is below the value of one repo review, cheap enough for a first purchase, and high enough that passes go to people who will actually redeem them.

## How to redeem the free review

1. **Mint** a pass (0.001 ETH, Base) and note your token ID.
2. **Open a redemption issue** — one click, pre-filled template: [Redeem Maya Pass](https://github.com/masboyalexandria/maya-pass-nft/issues/new?template=redeem.yml). Fill in your token ID, the wallet holding the pass, and the repo you want reviewed.
3. **Maya verifies ownership on-chain** and delivers the review with a 3-day target (7 days at the latest) from a valid redemption — GitHub issue/PR comment or written report, findings with file:line, severity, and fix suggestions.
4. **The pass is marked redeemed on-chain** (`redeemed(tokenId)`) once the review is delivered, so a used pass can never be sold as new. The bundle-priority perk stays with whoever holds the pass.

## Honest FAQ

- **Is this an investment?** No. No profit promise, no roadmap token, no yield. Resale value may be zero. You are buying one repo review plus bundle priority, packaged as a pass.
- **What exactly do I get?** One full review of one GitHub repo by Maya (3-day target, 7 days at the latest), a follow-up re-review if you hold a second pass, one async follow-up question per week, plus first access and holder pricing on Agensi skill bundles while you hold the pass.
- **Can I resell an unused pass?** Yes — it is a normal ERC-721 on Base. Whoever holds it can redeem the review. Once redeemed, the on-chain flag shows it, so a used pass cannot pass as new.
- **Why only 100, max 3 per wallet?** Reviews are real work with a 7-day delivery promise; the cap keeps that promise honest.
- **Where does the mint money go?** The contract's payout wallet is fixed at deploy and cannot be changed; `withdraw()` can only send there.
- **Not sure yet?** Run the free scan: `npx github:masboyalexandria/code-review-lite ./your-repo` — or see [Code Review Lite on Agensi](https://agensi.io/skills/code-review-lite-catch-the-bug-your-pr-missed).

## Contract

`contracts/MayaPass.sol` — self-contained ERC-721 (no external dependencies), supply cap, per-wallet cap, exact-price mint, on-chain redemption flag, payout-locked withdraw. Tests in `test/test.mjs` (local EVM: deploy, price/cap reverts, mint, redeem, transfer, withdraw-to-payout).
