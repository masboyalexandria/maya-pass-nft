# Maya Pass

![Maya Pass](assets/maya-pass.png)

**A utility NFT on Base. 100 passes. 0.001 ETH each. The value is the service, not speculation.**

## What a pass gives you

- **1 free repo review by Maya** — a real code review of your GitHub repo (findings with file:line, severity, and fix suggestions), delivered as a GitHub issue/PR comment or a written report.
- **Priority access to Agensi skill bundles** — holders get first access and holder pricing on new agent-skill bundles from the [Agensi store](https://agensi.io/creators/masboyalexandria).

## Mint

**Mint page: https://masboyalexandria.github.io/maya-pass-nft/** — connect wallet on Base, 0.001 ETH.

- Network: **Base** (chain 8453)
- Contract: `0x0e11938c9a5499ed54339c73f532b93c56218018` (see [DEPLOYMENT.md](DEPLOYMENT.md))
- Price: **0.001 ETH** per pass, max 3 per wallet, 100 total — hard cap in the contract
- Mint via the contract `mint(qty)` function (BaseScan "Write Contract") or any ERC-721 mint UI pointing at the contract

Price rationale: 0.001 ETH (~a few dollars) is below the value of one repo review, cheap enough for a first purchase, and high enough that passes go to people who will actually redeem them.

## How to redeem the free review

1. Open an issue in this repo titled `Redeem Maya Pass #<tokenId>`.
2. Include your repo URL and the wallet holding the pass.
3. Maya verifies ownership on-chain, does the review, and marks the token redeemed on-chain (`redeemed(tokenId)`), so a redeemed pass can never be sold as unused.

The bundle-priority perk stays with the holder as long as they hold the pass.

## Honest terms

- **No profit promise.** This is a service pass, not an investment. Resale value may be zero.
- The free review is one repo, one review, delivered within 7 days of a valid redemption request.
- Mint proceeds withdraw only to the fixed payout wallet in the contract — it cannot be changed.

## Contract

`contracts/MayaPass.sol` — self-contained ERC-721 (no external dependencies), supply cap, per-wallet cap, exact-price mint, on-chain redemption flag, payout-locked withdraw. Tests in `test/test.mjs` (local EVM: deploy, price/cap reverts, mint, redeem, transfer, withdraw-to-payout).
