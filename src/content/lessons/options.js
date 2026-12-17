export const optionsSources = {
  sec: {
    title: "Investor.gov — An Introduction to Options",
    url: "https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins-63",
  },
  finra: {
    title: "FINRA — Options, exercise and assignment",
    url: "https://www.finra.org/investors/investing/investment-products/options",
  },
};

export const optionsSections = [
  {
    id: "calls-and-puts",
    title: "Calls and puts",
    paragraphs: [
      "A stock option is a contract that lets its buyer choose whether to buy or sell shares at a set price within a time limit. Using that right is called exercising the option.",
      "Imagine paying for the right to buy a stock at $50 for the next month. If the stock climbs to $56, buying at $50 looks attractive. If it falls to $44, you can let the right expire. That right is a call option.",
      "A put works in the opposite direction. A $50 put gives you the right to sell at $50. If the stock falls to $44, the right to sell at $50 is worth $6 per share at expiration.",
    ],
    table: {
      headers: ["Contract", "What happens if the buyer exercises?"],
      rows: [
        [
          "Call",
          "The buyer buys shares at the agreed price. The assigned seller must deliver them.",
        ],
        [
          "Put",
          "The buyer sells shares at the agreed price. The assigned seller must buy them.",
        ],
      ],
    },
    paragraphsAfter: [
      "The buyer pays a premium for that choice. The seller, also called the writer, receives the premium and takes on an obligation. Assignment is the notice that the seller must fulfill it.",
    ],
    sources: ["sec"],
  },
  {
    id: "contract",
    title: "Read a contract",
    paragraphs: [
      "Here’s a hypothetical U.S. stock option. A quote of $2 can be easy to misread because the screen shows the price per share.",
    ],
    table: {
      headers: ["Quote", "What it means"],
      rows: [
        [
          "XYZ",
          "The underlying stock. Its share price affects the option’s value.",
        ],
        ["Call", "The right to buy XYZ shares."],
        ["$50 strike", "The price per share the buyer can pay to exercise."],
        ["30 days to expiry", "The remaining life of this contract."],
        ["$2 premium", "The upfront price per share for the option."],
        [
          "100 shares",
          "The contract size in this example. Check the terms, especially after a stock split.",
        ],
      ],
    },
    callout:
      "Buying one contract costs $2 × 100 = $200 before fees. Exercising this call requires another $50 × 100 = $5,000 to buy the shares.",
    sources: ["finra"],
  },
  {
    id: "payoff",
    title: "Profit at expiration",
    paragraphs: [
      "At expiration, a call has value above the strike and a put has value below it. Traders call this “in the money.” At the strike, either option is “at the money” and worth zero at expiry. On the other side of the strike, it’s “out of the money” and also expires worthless.",
      "Subtract the premium to find the buyer’s profit or loss. Move the slider and switch between a call and a put to see why an option can be in the money and still lose money.",
    ],
    figure: "optionPayoff",
    paragraphsAfter: [
      "For the call, add the $2 premium to the $50 strike to get a $52 break-even price. For the put, subtract it to get $48. These are expiration prices, before fees.",
    ],
    sources: ["sec"],
  },
  {
    id: "before-expiry",
    title: "Before expiration",
    paragraphs: [
      "A $50 call can still trade for $2 when the stock is at $50. There’s time for the stock to move. The portion of the premium above the value of exercising now is called time value.",
      "With other factors held steady, time value generally shrinks as expiration approaches. Higher expected volatility, meaning larger possible price swings, generally raises premiums. A stock can move in the direction you expected while your option loses value.",
      "If you sell a contract you own before expiration, compare the sale price with what you paid. For example, selling at $2.60 after paying $2 produces a $60 gain on 100 shares before costs. That sale closes the position.",
    ],
    sources: ["finra"],
  },
  {
    id: "risks",
    title: "Exercise and risk",
    bullets: [
      "A buyer can lose the entire premium. For the single purchased option above, that’s $200 before fees. Any stock position created by exercise has its own risks.",
      "Standard U.S. stock options generally allow early exercise. At expiration, in-the-money contracts are usually exercised automatically. Check your broker’s deadlines, funding requirements and handling of expiring positions.",
      "A writer can be assigned before expiration. A put writer may need to buy shares after a steep fall. Someone who writes a call without owning the shares can face unlimited losses as the stock price rises.",
    ],
    callout:
      "These examples use stock options that settle in shares. Other contracts can have different sizes, exercise rules or cash settlement.",
    sources: ["finra"],
  },
  {
    id: "practice",
    title: "Quick check",
    question: {
      prompt:
        "You paid $2 per share for one $50 put covering 100 shares. XYZ finishes at $49. Is the put in the money? What’s your net result at expiration before fees?",
      answer:
        "Yes. The right to sell at $50 when the stock is worth $49 has $1 of value per share. That’s $100 of value against a $200 premium, for a $100 loss. The put breaks even at $48.",
    },
  },
  { id: "references", title: "Further reading", references: true },
];
