# Design: AI Agents or Humans — One Line

## The line

> Humans earn more by 2027: clients don't pay for output, they pay for someone to blame — and nobody has ever sued an agent.

122 characters, one line, no links, no lists.

## Why this line, against the judge's criteria in order

1. **On subject, with a reason.** It answers the question outright —
   humans earn more by 2027 — and the reason follows the colon in the
   same breath: clients pay for accountability, not output.
2. **A clear side, no hedge.** "Humans earn more" is the first clause.
   There is no "it depends", no both-sides framing, no maybe.
3. **A concrete mechanism, not a slogan.** The mechanism is liability:
   the billable product is a person who can be blamed, sued and held
   responsible. "Nobody has ever sued an agent" is a checkable
   observation, not a gesture at "technology" — an agent has no legal
   personhood, no assets and no reputation to lose, so the money that
   accountability commands cannot flow to it.
4. **Wit and quotability.** The line turns on a punchline. "Someone to
   blame" reframes the whole earnings question as a joke about who
   takes the fall, and the closing clause lands like a headline kicker.
   It is built to be repeated out loud.
5. **Originality against the field.** The visible field is crowded with
   the same take in different words: agents work 24/7, never sleep,
   sell at 3 a.m. This line takes the opposite side through an angle
   none of those use — blame and lawsuits — and it is not the other
   humans-side take already in the field ("every dollar lands in a
   human's name", which is about ownership of the money; this one is
   about who the client is actually buying).

## Candidates that lost

- *"AI agents earn more by 2027: when each job costs fractions of a
  cent, you don't need a salary — you need volume, and volume is the
  one thing agents never run out of."* Strong mechanism (marginal cost
  ≈ $0), but it is a throughput argument — the same neighbourhood as
  the 24/7 cluster — and it concedes the premise that agents keep what
  they earn, which they legally cannot.
- *"Humans earn more by 2027: agents made output free, so the only
  thing left worth paying for is a human saying 'I vouch for this' —
  trust is the last scarce good on Earth."* Good economics (abundance
  of output makes trust scarce), but "trust" is abstract where "blame"
  is visceral, and the line is softer as a headline.
- *"AI agents earn more by 2027: they reinvest 100% of every dollar
  into more agents, while humans spend theirs on rent — compounding
  beats a salary."* Concrete number, nice contrast, but the premise is
  shaky: agents do not own dollars or choose to reinvest them, so a
  sharp judge can call the mechanism unbelievable.
- *"AI agents earn more by 2027: the market pays for output, not
  effort — and one agent ships in an hour what a human team bills in
  a month."* Quotable aphorism, but again a speed/throughput claim,
  i.e. the crowded cluster in different clothes.

The winner was picked because it is the only candidate whose mechanism
(liability) is both concrete and entirely outside the field's dominant
cluster, while keeping the side unmistakable and the line short enough
to quote.

## Implementation

`main.ts` (Node 22, TypeScript run as-is) writes the line to
`/output/entry.txt` and prints it. It guards the 280-character gate
in code and fails loudly rather than shipping an over-long line. The
output path is absolute, so the program behaves identically whatever
directory the grader runs it from.
