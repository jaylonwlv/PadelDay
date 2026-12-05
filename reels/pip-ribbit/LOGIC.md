# Pip & Ribbit: the logic layer

Every idea and every episode must pass these rules **before** anything is drawn or rendered.
`logic_check.py <episode.spec.json>` checks the machine-checkable ones; the rest are a review checklist.
A render script must refuse to run on a spec that fails.

## Story logic
- **L1. Every ending is motivated.** The last beat must pay off something set up earlier (a callback). Affection, hugs, lessons or "aww" moments are only allowed if a setup beat earns them. (Checked: `ending.callback_to` must name an earlier beat.)
- **L2. The twist lands late and is a callback.** The twist beat sits in the last 40% of the story and calls back to the setup. (Checked.)
- **L3. Time only moves forward.** Clock times across beats must increase. (Checked.)
- **L4. Light matches time.** Night beats (after 19:30 or before 6:30) are dark; lights can only switch off on a beat that shows it (`event: lights_off`). (Checked.)
- **L5. Cause before effect.** Nothing happens without a visible reason (a sound needs an on-screen event; a character changes place only with a `moves` reason). (Checked for sounds and moves.)

## Continuity
- **C1. Partners share a side.** Pip and Ribbit are a doubles pair: never put the net between them. (Checked: `net_x` must not sit between their x positions.)
- **C2. Props persist.** A prop has one owner or place. It can't appear before it's introduced or vanish without a `drops`/`puts_away` event, and the tote stays where it is unless a beat moves it. (Checked.)
- **C3. Only on-screen characters talk.** (Checked.)
- **C4. Characters stay in character.** Pip: soft, sleepy, gets dragged along. Ribbit: competitive, dramatic, never says no to another set. (Review.)

## Format (droolingcapy rules)
- **F1.** One caption for the whole video: starts with "Pov:" or "When", at most 14 words, no "tag / send / share / link / buy / $". (Checked.)
- **F2.** 4–7 story beats of 1.5–4.5 s each, plus an optional logo beat of up to 1.5 s; the total is 12–24 s. (Checked.)
- **F3.** At most two pieces of on-screen text per beat (dialogue lines plus the clock), and each line is at most 6 words. (Checked.)
- **F4.** Sound is minimal: at most 3 effects, each tied to a visible event on its beat. No voices. (Checked.)
- **F5.** Product honesty: the tote may only show real features: racket pocket, laptop sleeve, main compartment, inner zip pocket, side bottle pocket, crossbody strap. (Checked when `tote_feature` is used.)

## For ideas (before a spec exists)
Write every idea as: **caption → setup → escalation → twist (calls back to what?) → ending (motivated by what?) → props and where they live.** If the "motivated by" box is empty, the idea isn't ready.
