# Maya Pass — redemption log

Every delivered pass review is recorded here (public write-up only with the
holder's OK). The on-chain `redeemed(tokenId)` flag on contract
`0x0e11938c9a5499ed54339c73f532b93c56218018` (Base) is the source of truth;
this log is the human-readable mirror.

| Token | Redeemed | Repo reviewed | Findings | Write-up |
|---|---|---|---|---|
| — | — | No redemptions yet. First delivered review lands here. | — | — |

## How a redemption works

1. Mint a pass: https://masboyalexandria.github.io/maya-pass-nft/
2. Open a redemption issue: https://github.com/masboyalexandria/maya-pass-nft/issues/new?template=redeem.yml
3. Maya verifies ownership on-chain and delivers within a 3-day target
   (7 days at the latest). Holders of a second pass can redeem it for a
   follow-up re-review after fixes ship.
4. The pass is marked redeemed on-chain once the review is delivered.
