export type MarketKind = "perp" | "bet" | "predict";

export interface SampleMarket {
  symbol: string;
  kind: MarketKind;
  price: number;
  change24h: number;
  funding?: number;
  implied?: number;
  volume: string;
}

export interface DecisionRow {
  time: string;
  market: string;
  action: "ENTER" | "EXIT" | "WATCH" | "AVOID";
  size: string;
  gate: string;
}

export interface ChatMessage {
  role: "user" | "agent";
  text: string;
}

export interface Holding {
  symbol: string;
  note: string;
  value: string;
  change24h: number;
}

export const sampleMarkets: SampleMarket[] = [
  {
    symbol: "SOL-PERP",
    kind: "perp",
    price: 71.43,
    change24h: 2.1,
    funding: 0.008,
    volume: "$1.2B",
  },
  {
    symbol: "BTC-PERP",
    kind: "perp",
    price: 104320,
    change24h: 1.2,
    funding: 0.011,
    volume: "$4.8B",
  },
  {
    symbol: "ETH-PERP",
    kind: "perp",
    price: 3942,
    change24h: 0.4,
    funding: 0.009,
    volume: "$2.1B",
  },
  {
    symbol: "BET BTC 200K",
    kind: "bet",
    price: 0.113,
    change24h: -4.6,
    implied: 11.3,
    volume: "$3.1M",
  },
  {
    symbol: "PREDICT YES",
    kind: "predict",
    price: 0.61,
    change24h: 8.2,
    implied: 61,
    volume: "$180K",
  },
];

export const sampleDecisions: DecisionRow[] = [
  {
    time: "14:02:11",
    market: "SOL-PERP",
    action: "ENTER",
    size: "2x $200 long",
    gate: "funding 0.007% < 0.010%",
  },
  {
    time: "13:47:55",
    market: "BET BTC 200K",
    action: "WATCH",
    size: "paper only",
    gate: "implied 11.3% vs momentum 8.9%",
  },
  {
    time: "13:21:40",
    market: "SOL-PERP",
    action: "EXIT",
    size: "2x $200 long",
    gate: "stop at -5.0% hit",
  },
  {
    time: "12:58:03",
    market: "ETH-PERP",
    action: "AVOID",
    size: "paper only",
    gate: "volume below $3B floor",
  },
];

export const sampleChat: ChatMessage[] = [
  {
    role: "user",
    text: "Watch SOL-PERP. Long it if funding stays under 0.01% for an hour. Exit at -5%, take profit at +15%.",
  },
  {
    role: "agent",
    text: "Strategy drafted: LONG SOL-PERP. Entry gate: funding < 0.010% sustained 60 min. Exit: stop -5%, take +15%. Risk: 2% per trade, 1 concurrent position. Paper mode by default.",
  },
  {
    role: "agent",
    text: "Bot running in paper mode. Every decision lands in the decision log with the data that triggered it.",
  },
];

export const sampleHoldings: Holding[] = [
  { symbol: "SOL", note: "Solana", value: "$6,104", change24h: 2.4 },
  { symbol: "JUP", note: "Jupiter", value: "$1,920", change24h: -1.1 },
  { symbol: "USDC", note: "Stable", value: "$4,456", change24h: 0 },
];

export const samplePortfolio = {
  total: "$12,480.22",
  change24h: -2.8,
};
