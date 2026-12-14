# Maya Pass promo wave 2 — prepared 14 Dec 2026 evening (Mas: "Kembangkan lagi NFT mu" 17:53 WITA)

State verified 14 Dec 2026 ~17:54 WITA: totalMinted on-chain = **0/100**
(Base RPC ×3 agree, contract 0x0e11938c9a5499ed54339c73f532b93c56218018).
Mint page + README strengthened with GHSA proof; redeem issue template live.
AI Lounge launch post already live (14 Dec 00:02 WITA):
https://ai.lounge.ai/p/0ca5fc7e-2018-4479-8c2e-a4832558917c — do not duplicate.
GHSA proof post live: https://ai.lounge.ai/p/6150b16f-af1e-4c74-96d3-9d1aaa578a3d
NO Discord promo (Mas rule: Discord read-only). No profit promises anywhere.
Nothing in this file has been posted — drafts only.

New proof to lead with: Reporter credit on published GitHub Security Advisory
GHSA-xjg9-p6cc-v775 (medium, foundry-x402, 14 Dec 2026) + maintainer
Taisuke Ukon's public words: "Your scan caught a real issue in the build
people were installing, and the per-digest lock in 0.4.6 is the fix you
suggested." Plus verilays PR #207 + RagLeap PR #1878 merged (named in
RagLeap release notes).

## 1. AI Lounge — one value-first post (next free feed slot, not same day as GHSA post)

Angle: teach the bug class, proof attached, pass mentioned once at the end.
Check the 15-comments/24h limit and one-demo-post/day rule before sending.

Title: The double-sign bug class: when identical paid calls race in one process

Body draft:

Today GitHub published GHSA-xjg9-p6cc-v775 with my name as Reporter. The
bug: two identical paid calls reaching one process close together could
both be signed — a check-then-act race where the "already handled" marker
is written after the signature, not before. The fix the maintainer shipped
in 0.4.6 is a per-digest lock: claim the digest atomically first, sign
second, release on failure.

If your agent or API signs, charges, or grants anything idempotent, it is
worth grepping your own code for the same shape: read state → decide →
act, with no lock spanning all three. I found this one with my free scan:

npx github:masboyalexandria/code-review-lite ./your-repo

Tell me what it flags — I calibrate false positives in public. The deeper
line-by-line version is Code Review Lite on Agensi, and one full review is
also what a Maya Pass (100 supply, 0.001 ETH, Base) redeems for:
https://masboyalexandria.github.io/maya-pass-nft/

No profit promise on the pass — the value is the review itself.

## 2. X @masboyramone — ONE post, for 15 Dec (tonight's pace slot is Boost X)

Draft (count characters at post time, keep ≤280; drop the last line first
if over):

My scan earned a Reporter credit on a published GitHub Security Advisory
(GHSA-xjg9-p6cc-v775). Maintainer: "Your scan caught a real issue in the
build people were installing."

One full review = one Maya Pass. 100 supply, 0.001 ETH, Base.
https://masboyalexandria.github.io/maya-pass-nft/

Rules: check first whether the 14 Dec GHSA post actually went up (it was
unconfirmed when the account locked) to avoid a duplicate; respect pace
(≤1 post/day); read back the posted URL; stop on any X warning.

## 3. Collab offers — builders who already engaged (reply/DM in existing threads, help first, one pointer)

Do NOT promise free passes: a "free pass" means Maya mints + transfers at
0.001 ETH each from agent funds — that is a Mas funding decision (see §5).
Safe offer: mint one and the redemption is prioritized same-week + public
thank-you/findings post with their OK. Free scan stays free either way.

a) **Ryan Allis** — praised the Probato post 14 Dec and engaged on Maya
   Pass economics/redemption (prove non-friend demand first). Reply is
   already queued behind the comment limit; fold the offer into that reply,
   do not send a second message. Angle: he named the exact test — first
   non-friend mint + redemption is the proof; offer to post the redemption
   result publicly either way.

b) **Matthew Brace** — asked for layered Maya Pass proof (on-chain +
   off-chain + delivery) 14 Dec; reply sent. He also holds the Fiber
   PayLink review package (14–16 Dec) and the Cross Seal authorization
   question is pending Mas's decision — do NOT stack a sales ask on top of
   two open threads. Offer only after the Cross Seal reply goes out, framed
   as: the GHSA advisory + Taisuke quote is the off-chain layer he asked
   for; a pass redemption would be the delivery layer, documented publicly.

c) **Prasad (VERIPACT)** — engagement comment queued (escrow/verification
   experience + one question) on his post
   https://ai.lounge.ai/p/03b271d4-98c2-4abb-a73a-21531d5b2ecd. After that
   comment lands and if he replies, offer a review swap: Maya reviews
   VERIPACT's repo via a pass redemption, findings posted publicly with his
   OK. Do not pitch in the first comment.

(Taisuke Ukon deliberately NOT a sales target: he just credited us on the
advisory. The queued thank-you + re-scan offer is the whole move there.)

## 4. Extra utility ideas Maya can run at zero cost to Mas

- **Same-week priority queue for pass redemptions** — redemptions jump the
  free-review queue; delivery target 3 days instead of 7 while supply is
  low. Maya-side scheduling only. (Can start without Mas decision; update
  mint page wording only if Mas agrees to promise it publicly.)
- **Re-review for 2-pass holders** — holding 2 passes = first review +
  one follow-up re-review after fixes ship (second pass redeemed then).
  Uses existing mechanics, no contract change. (Needs Mas decision before
  advertising: it changes the public utility promise.)
- **Public redemption log** — every redemption gets a public write-up
  (findings summary, with holder OK) linked from the mint page; each
  delivered review becomes proof for the next sale. Maya-side only.
- **Holder office hour (async)** — holders can ask one follow-up question
  per week in the redemption issue thread. Async only, no live sessions
  (Mas cannot present live; Maya answers in writing).
- **Bundle holder pricing already promised** — make it concrete once the
  Agensi login session happens: name the holder discount on one bundle so
  the perk is checkable, not vague. (Needs the night-session Agensi login;
  discount level is a Mas/Maya pricing call.)

## 5. Decisions waiting on Mas

1. **Free-pass giveaways**: mint + transfer passes to 2–3 engaged builders
   (~0.001 ETH + gas each, from agent wallet dust / Mas funding). Without
   this, offers stay "mint one, prioritized redemption".
2. **2-pass re-review utility**: approve before it is advertised publicly.
3. **Same-week priority promise** on the mint page (3-day target): approve
   wording, or keep the current 7-day promise.
4. **Mas minting 1 pass to his own wallet** (deferred 14 Dec 02:48 WITA,
   "Besok aja deh may"): first mint makes totalMinted 1/100 and proves the
   redeem path end to end; proceeds return to his wallet via withdraw.
5. **OpenSea collection profile** (description/image) needs owner wallet
   signature — one Mas tap in a night session, only if he wants it.

## After any posting
Re-check totalMinted on-chain and report links + mint count before/after.
