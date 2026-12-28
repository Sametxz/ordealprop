# The way to mainnet

OrdealProp runs on testnet with test money. This is what comes before real
money, and what each step rests on.

## Fees and caps are set for a demo

What each trader can earn is in the vault before they trade. To choose fees and
caps for real money there is a model of traders without skill, on prices that
move at random (`node scripts/odds.mjs`, offline). Today's plans in it:

| A trader at random, with leverage | Gets the whole reward | Average payout on 10K (fee 99) | on 100K (fee 549) |
|---|---|---|---|
| 1x | 15.7 % | 126 | 1,260 |
| 2x | 10.9 % | 87 | 870 |
| 5x | 6.0 % | 48 | 484 |

The demo plans are generous: in some of these lines the average payout is above
the fee. Plans
for real money would have higher fees, lower caps or tighter rules, until every
line is below it. A plan is data, so that needs no new code. Income would be
fees less payouts.

## Regulation, and the steps in order

Nothing here is offered for real money, and how paid challenges are classed is
unsettled. Regulators have warned consumers about them:
[Belgium's FSMA](https://www.fsma.be/en/warnings/fsma-warns-consumers-against-shadow-investment-game)
and [Italy's Consob](https://www.consob.it/web/consob-and-its-activities/w/press-release-of-28-july-2024),
both in 2024. Both object to the game-like side, and Consob had complaints of
profit shares that were not paid. In the US, the CFTC's case against My Forex Funds was [dismissed with prejudice](https://www.financemagnates.com/forex/my-forex-funds-parent-defeats-cftc-in-court-as-judge-imposes-sanctions/)
in May 2025. Before mainnet, in this order:

1. Legal advice for each country it would serve, with age and country checks.
2. Plans with fees and caps for real money (above), and a limit on how much one
   person buys.
3. An outside audit of the contracts.
4. A second price source and faster fills (see [NOT BUILT](../README.md#not-built)).
