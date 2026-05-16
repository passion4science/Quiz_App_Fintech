const QUIZ_DATA = [
  {
    "question": "What was blockchain originally, before its modern use?",
    "options": [
      "A payment network for banks",
      "A computer science term for structuring and sharing data",
      "A government-issued digital currency",
      "A type of antivirus software"
    ],
    "correctIndex": 1,
    "explanation": "Originally, blockchain was a computer science term for structuring and sharing data. Today it is called the fifth evolution of computing."
  },
  {
    "question": "Which best describes a blockchain?",
    "options": [
      "A centralized ledger controlled by one bank",
      "A distributed database that a group of individuals controls and shares",
      "A private network owned by a corporation",
      "An encrypted email system"
    ],
    "correctIndex": 1,
    "explanation": "A blockchain is a distributed database — shared and collectively controlled with no single owner. This is the foundation of its value."
  },
  {
    "question": "What makes blockchain data effectively permanent?",
    "options": [
      "It is stored on one very secure server",
      "A majority of the community must agree to change it and are incentivized not to",
      "Governments legally protect blockchain records",
      "Hashing makes data physically unalterable"
    ],
    "correctIndex": 1,
    "explanation": "Permanence comes from the network: changing data requires majority agreement, and participants are economically incentivized NOT to cooperate with fraud."
  },
  {
    "question": "What are the three core characteristics of blockchain?",
    "options": [
      "Speed, cost, and scalability",
      "Decentralization, cryptography, and transparency",
      "Anonymity, regulation, and immutability",
      "Mining, staking, and trading"
    ],
    "correctIndex": 1,
    "explanation": "Decentralization (security) + cryptography (privacy) + transparency (verifiability) = the three pillars that eliminate trusted third parties."
  },
  {
    "question": "What does 'immutability' mean in blockchain?",
    "options": [
      "Transactions can be reversed within 24 hours",
      "Once recorded, data cannot be altered or deleted",
      "Data is hidden from all users",
      "Blocks are automatically deleted after 1 year"
    ],
    "correctIndex": 1,
    "explanation": "Immutability means once something is on the blockchain it cannot be changed. No one can rewrite history to their advantage."
  },
  {
    "question": "In blockchain, what is a 'block'?",
    "options": [
      "A rejected transaction",
      "A container holding a batch of transaction data linked to the previous block",
      "A type of mining hardware",
      "A smart contract template"
    ],
    "correctIndex": 1,
    "explanation": "Blocks are containers for transaction data, each cryptographically linked to the previous one — forming the immutable chain."
  },
  {
    "question": "Which blockchain allows anyone to participate with open-source code?",
    "options": [
      "Private",
      "Consortium",
      "Public",
      "Federated"
    ],
    "correctIndex": 2,
    "explanation": "Public blockchains (Bitcoin, Ethereum) are open to everyone — anyone can run a node, validate transactions, and participate without permission."
  },
  {
    "question": "Which of these is an example of a public blockchain?",
    "options": [
      "MONAX",
      "Multichain",
      "R3",
      "Ethereum"
    ],
    "correctIndex": 3,
    "explanation": "Ethereum is public. MONAX and Multichain are private; R3 is a consortium blockchain."
  },
  {
    "question": "What is the primary use case for private/permissioned blockchains?",
    "options": [
      "Public cryptocurrency trading",
      "Internal enterprise/B2B applications with trusted members",
      "Anonymous peer-to-peer payments",
      "Government voting systems"
    ],
    "correctIndex": 1,
    "explanation": "Private blockchains are built for enterprise/B2B. Members are vetted and trusted — ideal for sharing confidential business data at high speed."
  },
  {
    "question": "A consortium blockchain is best described as:",
    "options": [
      "Fully public",
      "Fully private with one authority",
      "A hybrid — permissioned but distributed across multiple organizations",
      "Only for government use"
    ],
    "correctIndex": 2,
    "explanation": "Consortium blockchains are permissioned (not public) but distributed across multiple trusted organizations. Examples: Ripple, R3."
  },
  {
    "question": "In a consortium of 15 organizations, how many must validate a block?",
    "options": [
      "All 15",
      "At least 8 (majority)",
      "Just 1",
      "Any 3"
    ],
    "correctIndex": 1,
    "explanation": "Consortium blockchains require a majority: with 15 members, at least 8 must validate each block."
  },
  {
    "question": "Which feature is a key advantage of private blockchains?",
    "options": [
      "No transaction costs ever",
      "High transaction velocity and strong privacy",
      "Fully anonymous participants",
      "Open-source community maintenance"
    ],
    "correctIndex": 1,
    "explanation": "Private blockchains offer high speed (no block size limit), very low costs, and strong privacy because all participants are known."
  },
  {
    "question": "Ripple is an example of which blockchain type?",
    "options": [
      "Public",
      "Private",
      "Consortium/permissioned",
      "Hybrid public-private"
    ],
    "correctIndex": 2,
    "explanation": "Ripple is a consortium/permissioned blockchain — controlled access distributed across multiple institutions."
  },
  {
    "question": "What does DLT stand for?",
    "options": [
      "Digital Ledger Technology",
      "Distributed Ledger Technology",
      "Decentralized Lending Token",
      "Dynamic Link Transfer"
    ],
    "correctIndex": 1,
    "explanation": "DLT = Distributed Ledger Technology. Blockchain is a type of DLT — any ledger distributed across multiple nodes rather than held centrally."
  },
  {
    "question": "Which hashing property means you cannot go from the output back to the input?",
    "options": [
      "Deterministic",
      "Collision resistance",
      "One-way (pre-image resistance)",
      "Avalanche effect"
    ],
    "correctIndex": 2,
    "explanation": "The one-way property: input to digest is easy; digest to input is computationally impossible. The foundation of blockchain security."
  },
  {
    "question": "Which hashing property means the same input always gives the same output?",
    "options": [
      "One-way",
      "Collision resistance",
      "Deterministic",
      "Avalanche effect"
    ],
    "correctIndex": 2,
    "explanation": "Deterministic: a given input always produces the exact same hash every time — making verification reliable."
  },
  {
    "question": "The avalanche effect means:",
    "options": [
      "Hash takes longer as data grows",
      "Two similar inputs produce completely different outputs",
      "Hash output grows with each block",
      "Hashing slows under network load"
    ],
    "correctIndex": 1,
    "explanation": "Even a single character change in the input produces a completely different hash — making tampering immediately detectable."
  },
  {
    "question": "SHA-256 has a 256-bit output. How many possible combinations?",
    "options": [
      "About 10^10",
      "About 10^30",
      "About 10^77",
      "About 10^100"
    ],
    "correctIndex": 2,
    "explanation": "2^256 = approximately 10^77 — far more than atoms in the observable universe. Brute-force cracking is effectively impossible."
  },
  {
    "question": "At 1,000,000 hash attempts per second, how long to crack SHA-256?",
    "options": [
      "A few hours",
      "Several years",
      "Many centuries",
      "About 10 minutes"
    ],
    "correctIndex": 2,
    "explanation": "At 1M attempts/second, cracking SHA-256 would take many centuries. This is why the blockchain network remains secure."
  },
  {
    "question": "What is the probability of a single leading zero in a SHA-256 hex output?",
    "options": [
      "1/2",
      "1/10",
      "1/16",
      "1/256"
    ],
    "correctIndex": 2,
    "explanation": "SHA-256 uses hexadecimal (base 16). Each digit has a 1/16 chance of being zero. For 19 leading zeros: (1/16)^19 — astronomically rare."
  },
  {
    "question": "What is the purpose of a consensus mechanism?",
    "options": [
      "To encrypt user data",
      "To let thousands of nodes agree on truth without trusting each other",
      "To calculate transaction fees",
      "To assign wallet usernames"
    ],
    "correctIndex": 1,
    "explanation": "Consensus mechanisms solve the core blockchain problem: how do anonymous participants agree on one shared truth without needing to trust each other?"
  },
  {
    "question": "In Proof of Work, what does a miner search for?",
    "options": [
      "A private key matching a public address",
      "A nonce making the block hash start with required leading zeros",
      "The fastest broadcast route",
      "A digital signature for each transaction"
    ],
    "correctIndex": 1,
    "explanation": "Miners try different nonce values and rehash until the output starts with the required number of leading zeros. The correct nonce earns the right to add the block."
  },
  {
    "question": "What makes a 51% attack economically infeasible in PoW?",
    "options": [
      "Attackers need a government license",
      "Attackers need more than 50% of all global computing power — the cost is irrational",
      "Transactions are in random order",
      "Validators can vote to reverse attacks"
    ],
    "correctIndex": 1,
    "explanation": "Controlling more than 50% of global hash rate requires astronomical hardware and electricity costs — economically irrational to attempt."
  },
  {
    "question": "What is a double-spend attack?",
    "options": [
      "Paying twice the mining fee",
      "Attempting to use the same coins in two separate transactions simultaneously",
      "Creating duplicate wallet addresses",
      "Mining two blocks simultaneously"
    ],
    "correctIndex": 1,
    "explanation": "A double-spend tries to spend the same coins twice. The longest-chain rule ensures the honest majority always wins unless the attacker has more than 50% hash rate."
  },
  {
    "question": "How do honest nodes choose between competing chains?",
    "options": [
      "They pick the shorter chain",
      "They pick the first-seen chain",
      "They pick the longest chain with most accumulated work",
      "A human administrator decides"
    ],
    "correctIndex": 2,
    "explanation": "Honest nodes always follow the longest chain — the one representing the most accumulated proof-of-work. This protects against double-spend attacks."
  },
  {
    "question": "What is PoW's biggest weakness?",
    "options": [
      "It is too slow",
      "It consumes enormous electricity (more than 70 trillion watt-hours/year)",
      "It allows instant validator entry",
      "It requires government licenses"
    ],
    "correctIndex": 1,
    "explanation": "PoW consumes more than 70 trillion watt-hours annually — more energy than 150 countries combined. This is its Achilles heel."
  },
  {
    "question": "How much energy does one Bitcoin transaction consume?",
    "options": [
      "6 kWh",
      "60 kWh",
      "600 kWh — equivalent to 51 days of a family's energy",
      "6000 kWh"
    ],
    "correctIndex": 2,
    "explanation": "One BTC transaction uses approximately 600 kWh — 51 days of an average family's energy use. This drives interest in Proof of Stake alternatives."
  },
  {
    "question": "When was Proof of Stake first proposed?",
    "options": [
      "2008 by Satoshi Nakamoto",
      "2011 by Quantum Mechanic at the Bitcoin Forum",
      "2015 by Ethereum Foundation",
      "2013 by an anonymous developer"
    ],
    "correctIndex": 1,
    "explanation": "PoS was proposed in 2011 by Quantum Mechanic at the Bitcoin Forum as an energy-efficient alternative to PoW."
  },
  {
    "question": "In Proof of Stake, what do validators receive as rewards?",
    "options": [
      "Newly minted coins",
      "Block subsidies from the treasury",
      "Transaction fees paid by users",
      "Governance voting rights"
    ],
    "correctIndex": 2,
    "explanation": "PoS validators earn transaction fees — NOT newly minted coins. This is a key structural difference from PoW mining."
  },
  {
    "question": "In PoS, what determines a validator's probability of being chosen?",
    "options": [
      "Age of their node",
      "Amount of cryptocurrency they have staked",
      "Speed of their internet connection",
      "Number of previous validations"
    ],
    "correctIndex": 1,
    "explanation": "The more coins staked as collateral, the higher the chance of being selected. Economic commitment replaces computational work."
  },
  {
    "question": "What is the main advantage of a mining pool over solo mining?",
    "options": [
      "Solo miners earn more per block",
      "Pools combine hash rates to reduce variance and provide steadier income",
      "Pools always find more blocks",
      "Pool members pay no electricity costs"
    ],
    "correctIndex": 1,
    "explanation": "Pools combine hash rates to solve blocks more reliably, splitting rewards proportionally. For small miners, solo mining is essentially gambling."
  },
  {
    "question": "Which payout method pays miners regardless of whether the pool finds a block?",
    "options": [
      "Proportional",
      "Cloud mining",
      "Pay-Per-Share (PPS)",
      "PoW reward"
    ],
    "correctIndex": 2,
    "explanation": "PPS pays a fixed amount per share submitted, regardless of block discovery. The pool manager bears the variance risk."
  },
  {
    "question": "In cloud mining, how does a miner participate?",
    "options": [
      "They run a full node",
      "They pay to rent hash rate and then operate as an independent miner",
      "They stake coins",
      "They buy shares in a public company"
    ],
    "correctIndex": 1,
    "explanation": "Cloud miners pay upfront to rent hash rate from a pool and then operate independently — different from traditional pool models."
  },
  {
    "question": "Nick Szabo's vending machine analogy illustrates:",
    "options": [
      "Decentralized exchanges",
      "Smart contracts — self-executing agreements requiring no trusted third party",
      "Stablecoins",
      "NFT ownership"
    ],
    "correctIndex": 1,
    "explanation": "The vending machine automatically dispenses goods when money is inserted — no cashier needed. Smart contracts work identically: conditions met = automatic execution."
  },
  {
    "question": "What is the 'escrow model' in smart contracts?",
    "options": [
      "Funds are invested in DeFi while waiting",
      "Buyer's payment is held and only released after confirmed delivery",
      "Seller receives payment immediately",
      "A third party keeps 10% as insurance"
    ],
    "correctIndex": 1,
    "explanation": "The escrow model holds the buyer's payment in a contract, releasing it to the seller only after delivery confirmation. Neither party can cheat."
  },
  {
    "question": "What does 'Turing Complete' mean for Ethereum?",
    "options": [
      "Ethereum only handles simple payments",
      "Smart contracts can perform any computation — they are full programming environments",
      "All transactions are reversible",
      "Gas costs are fixed"
    ],
    "correctIndex": 1,
    "explanation": "Turing Complete means Ethereum smart contracts can execute ANY computation. This is why Ethereum is called programmable money."
  },
  {
    "question": "What is 'gwei' in Ethereum?",
    "options": [
      "A type of wallet",
      "The unit for gas price (1 gwei = 10^-9 ETH)",
      "A governance token",
      "A layer-2 solution"
    ],
    "correctIndex": 1,
    "explanation": "Gwei is the unit for Ethereum gas prices. 1 gwei = 10^-9 ETH. Gas fees = Gas Used x Gas Price (Base Fee + Tip)."
  },
  {
    "question": "What happens to unused gas in an Ethereum transaction?",
    "options": [
      "It is burned",
      "It goes to the Ethereum Foundation",
      "It is refunded to the sender",
      "It rolls to the next transaction"
    ],
    "correctIndex": 2,
    "explanation": "Any gas within the Gas Limit that goes unused is refunded to the sender. Only actual computation used is charged."
  },
  {
    "question": "IBM Food Trust illustrates smart contracts applied to:",
    "options": [
      "CryptoKitties breeding",
      "Supply chain — tracing food provenance from days to seconds",
      "Exchange order matching",
      "Gas pricing"
    ],
    "correctIndex": 1,
    "explanation": "IBM Food Trust uses blockchain to track food provenance. Tracing an E.coli outbreak that once took 7 days now takes seconds."
  },
  {
    "question": "The Equifax data breach is used in the course to illustrate:",
    "options": [
      "Why blockchain itself is insecure",
      "How decentralized identity could prevent centralized data breaches",
      "How smart contracts can be hacked",
      "Why public blockchains need regulation"
    ],
    "correctIndex": 1,
    "explanation": "Equifax exposed 147M people's data from a centralized database. It shows why decentralized blockchain identity management could eliminate single points of failure."
  },
  {
    "question": "What does 'altcoin' mean?",
    "options": [
      "Any PoS coin",
      "Any cryptocurrency that is NOT Bitcoin",
      "Any token built on Ethereum",
      "Any coin worth less than $1"
    ],
    "correctIndex": 1,
    "explanation": "Altcoin = alternative coin — every cryptocurrency that is not Bitcoin. Over 20,000 altcoins exist today."
  },
  {
    "question": "Which altcoin category is pegged to fiat and designed for low volatility?",
    "options": [
      "DeFi tokens",
      "Meme coins",
      "Stablecoins",
      "Privacy coins"
    ],
    "correctIndex": 2,
    "explanation": "Stablecoins (USDT, USDC, DAI) are pegged 1:1 to fiat currencies, providing crypto benefits without extreme price swings."
  },
  {
    "question": "What is the key difference between fungible and non-fungible assets?",
    "options": [
      "Fungible = digital; non-fungible = physical",
      "Fungible = interchangeable; non-fungible = unique and irreplaceable",
      "Fungible has no value; NFTs are always valuable",
      "Fungible can be burned; non-fungible cannot"
    ],
    "correctIndex": 1,
    "explanation": "One dollar is interchangeable with another (fungible). An NFT is unique — no two are identical. NFTs prove ownership of one-of-a-kind digital items."
  },
  {
    "question": "What is the ERC standard in Ethereum?",
    "options": [
      "A government regulation",
      "Rules defining how tokens operate on Ethereum (functions, interactions, delivery)",
      "A privacy protocol",
      "The gas calculation algorithm"
    ],
    "correctIndex": 1,
    "explanation": "ERC standards define how tokens are created, interact with contracts, and are delivered. ERC-20 is the most widely used fungible token standard."
  },
  {
    "question": "What does tokenization of real estate mean?",
    "options": [
      "Converting deeds to paper certificates",
      "Dividing a property into digital tokens for fractional ownership",
      "Using crypto to pay property taxes",
      "Encrypting property records"
    ],
    "correctIndex": 1,
    "explanation": "Tokenization divides property into digital tokens. The St. Regis Aspen Resort was tokenized as Aspen Coin — $100 shares instead of millions for the whole building."
  },
  {
    "question": "What was CryptoKitties?",
    "options": [
      "A meme coin",
      "A blockchain game with unique breedable collectible digital cats — 100% owned by users",
      "A DeFi protocol",
      "A privacy coin"
    ],
    "correctIndex": 1,
    "explanation": "CryptoKitties was one of the first NFT applications — a game with unique digital cats, each owned entirely by its user and impossible to replicate or destroy."
  },
  {
    "question": "What is the difference between a coin and a token?",
    "options": [
      "Coins are more valuable",
      "Coins run on their own blockchain; tokens are built on top of existing blockchains",
      "Tokens are only for payments",
      "Coins are fungible; tokens are always non-fungible"
    ],
    "correctIndex": 1,
    "explanation": "Coins (BTC, ETH) have their own native blockchain. Tokens piggyback on existing chains like Ethereum. Most ICO projects issue tokens, not coins."
  },
  {
    "question": "What is the main difference between a CEX and a DEX?",
    "options": [
      "CEX is faster; DEX is slower",
      "CEX: a company holds your funds; DEX: you control your own funds",
      "CEX trades only Bitcoin",
      "CEX is decentralized; DEX is centralized"
    ],
    "correctIndex": 1,
    "explanation": "CEX (centralized): a company custodies your funds — convenient but requires trust. DEX: smart contracts, you control your keys."
  },
  {
    "question": "Which exchange is the largest by trading volume?",
    "options": [
      "Coinbase",
      "Kraken",
      "Binance",
      "OKX"
    ],
    "correctIndex": 2,
    "explanation": "Binance is the world's largest crypto exchange with 125M+ users. Coinbase is the most popular US-based beginner-friendly option."
  },
  {
    "question": "What is a market order?",
    "options": [
      "Executes only at your specified price",
      "Executes immediately at the current market price",
      "Activates only at a trigger level",
      "Two orders where one cancels the other"
    ],
    "correctIndex": 1,
    "explanation": "A market order executes immediately at the current price. Guaranteed execution but no price control — in volatile markets you may pay more than expected."
  },
  {
    "question": "What is a limit order?",
    "options": [
      "Executes immediately at market price",
      "Executes only when price reaches your specified target",
      "Automatically sells on price drop",
      "Trails price movement upward"
    ],
    "correctIndex": 1,
    "explanation": "A limit order only executes at your chosen price — full price control. Risk: the order may never fill if price never reaches your level."
  },
  {
    "question": "What is 'stop hunting'?",
    "options": [
      "Mining pools searching for blocks",
      "Large players driving price down to trigger stop-losses before reversing up",
      "A hacking technique",
      "Liquidating margin positions"
    ],
    "correctIndex": 1,
    "explanation": "Stop hunting: large players temporarily push price below common stop-loss levels, trigger automatic sells, accumulate cheap coins, then reverse price upward."
  },
  {
    "question": "A trailing stop is:",
    "options": [
      "A fixed dollar amount below entry",
      "A stop-loss that rises automatically as price increases, locking in profits",
      "An order that cancels another",
      "A limit with a trigger price"
    ],
    "correctIndex": 1,
    "explanation": "A trailing stop follows price upward — locking in profits during an uptrend while still allowing further gains."
  },
  {
    "question": "What does OCO stand for in trading?",
    "options": [
      "Order Cancels Other",
      "One Cancels Other",
      "Open Close Order",
      "Only Conditional Order"
    ],
    "correctIndex": 1,
    "explanation": "OCO = One Cancels Other. Two orders simultaneously — when one executes (take-profit), the other (stop-loss) is automatically cancelled."
  },
  {
    "question": "What is crowdfunding?",
    "options": [
      "Corporations raising capital from institutions",
      "Obtaining money from large audiences in small amounts via the internet without standard financial intermediaries",
      "A government grant program",
      "A blockchain lending protocol"
    ],
    "correctIndex": 1,
    "explanation": "Crowdfunding pools small contributions from many backers online, bypassing banks and traditional intermediaries. It democratizes access to capital."
  },
  {
    "question": "Which crowdfunding model involves buying an ownership stake?",
    "options": [
      "Crowd-lending",
      "Donation",
      "Reward",
      "Equity crowdfunding"
    ],
    "correctIndex": 3,
    "explanation": "Equity crowdfunding: backers buy an ownership stake in the organization. It is an investment model."
  },
  {
    "question": "What is reward crowdfunding?",
    "options": [
      "Backers receive shares",
      "Backers get non-monetary rewards typically pre-purchased products or services",
      "Backers receive interest payments",
      "Backers donate with no return"
    ],
    "correctIndex": 1,
    "explanation": "Reward crowdfunding offers non-monetary rewards — most commonly pre-purchased products. Kickstarter is the most famous example."
  },
  {
    "question": "Who are the three main stakeholders in crowdfunding?",
    "options": [
      "Investor, regulator, bank",
      "Fundraiser, backer, and platform",
      "Creator, developer, distributor",
      "Lender, borrower, guarantor"
    ],
    "correctIndex": 1,
    "explanation": "Fundraiser (project creator), Backer (supporter providing finance), Platform (internet intermediary earning success fees connecting both)."
  },
  {
    "question": "What did the US JOBS Act of 2012 change?",
    "options": [
      "Banned ICOs",
      "Required all platforms to register with the SEC",
      "Allowed startups to sell equity to non-accredited individual investors",
      "Created a government crowdfunding platform"
    ],
    "correctIndex": 2,
    "explanation": "Before the JOBS Act, private equity was restricted to accredited investors (income over $200K or net worth over $1M). The Act opened this to ordinary investors."
  },
  {
    "question": "What is an ICO?",
    "options": [
      "An IPO on a stock exchange",
      "A blockchain fundraising method where investors receive digital tokens",
      "A government bond offering",
      "A mining pool investment"
    ],
    "correctIndex": 1,
    "explanation": "ICOs issue digital tokens to early investors. Tokens may represent utility, hybrid equity-like rights, or speculative value."
  },
  {
    "question": "Which is a red flag when evaluating an ICO?",
    "options": [
      "Verified LinkedIn team",
      "Detailed white paper and roadmap",
      "No verifiable team, no credit ratings, no regulation",
      "Use of escrow services"
    ],
    "correctIndex": 2,
    "explanation": "Red flags: no verifiable team identity, no credit ratings, no regulation, no central authority. Some countries have banned ICOs entirely."
  },
  {
    "question": "What is phishing?",
    "options": [
      "A mining technique",
      "A social engineering attack using fraudulent messages to steal credentials",
      "A 51% attack variant",
      "A price manipulation tactic"
    ],
    "correctIndex": 1,
    "explanation": "Phishing uses fake emails, texts, or calls impersonating trusted entities to steal credentials or crypto keys — often creating false urgency."
  },
  {
    "question": "Best practice for securing an ICO investment:",
    "options": [
      "Transfer via social media",
      "Use escrow services",
      "Send funds to a YouTube comment address",
      "Pay via gift cards"
    ],
    "correctIndex": 1,
    "explanation": "Escrow services protect ICO investors — funds are held securely and only released when agreed conditions are met, guarding against exit scams."
  },
  {
    "question": "Who created Bitcoin?",
    "options": [
      "Vitalik Buterin",
      "Nick Szabo",
      "Satoshi Nakamoto (pseudonym)",
      "Elon Musk"
    ],
    "correctIndex": 2,
    "explanation": "Bitcoin was created by Satoshi Nakamoto — a pseudonym. Their wallet holds 1M+ BTC never moved since 2010."
  },
  {
    "question": "What was the first real-world Bitcoin transaction?",
    "options": [
      "Buying a car for 1000 BTC",
      "Paying 10000 BTC for two pizzas in May 2010",
      "Exchanging 1 BTC for $1",
      "Sending 50 BTC to charity"
    ],
    "correctIndex": 1,
    "explanation": "In May 2010, Laszlo Hanyecz paid 10,000 BTC for two pizzas — worth over $700M today. The most expensive pizza in history."
  },
  {
    "question": "What is Bitcoin's all-time high price?",
    "options": [
      "$69000",
      "$89000",
      "$108268",
      "$150000"
    ],
    "correctIndex": 2,
    "explanation": "Bitcoin's all-time high was $108,268, reached on December 17, 2024 — after ETF approval and the 4th halving."
  },
  {
    "question": "What percentage of Bitcoin's supply has been mined as of 2024?",
    "options": [
      "50%",
      "75%",
      "94%",
      "99%"
    ],
    "correctIndex": 2,
    "explanation": "About 94% of the 21 million cap (~19.8M BTC) has been mined. The remaining ~6% will take until approximately 2140."
  },
  {
    "question": "What does halving do every approximately 4 years?",
    "options": [
      "Doubles transaction speed",
      "Cuts the block reward in half reducing new BTC supply",
      "Reduces fees by 50%",
      "Doubles the supply cap"
    ],
    "correctIndex": 1,
    "explanation": "Every 210,000 blocks, the block reward halves — engineered scarcity. Historically, bull markets follow within 12-18 months."
  },
  {
    "question": "What was the block reward after the 4th halving in April 2024?",
    "options": [
      "6.25 BTC",
      "3.125 BTC",
      "1.5625 BTC",
      "12.5 BTC"
    ],
    "correctIndex": 1,
    "explanation": "The 4th halving reduced the reward from 6.25 to 3.125 BTC. Progression: 50 > 25 > 12.5 > 6.25 > 3.125 BTC per block."
  },
  {
    "question": "El Salvador is notable in Bitcoin history because:",
    "options": [
      "It banned Bitcoin in 2021",
      "It became the first country to adopt Bitcoin as legal tender in 2021",
      "It launched the first Bitcoin ETF",
      "It hosts the largest mining farm"
    ],
    "correctIndex": 1,
    "explanation": "In 2021, El Salvador became the first country to make Bitcoin legal tender — every citizen received $30 in BTC."
  },
  {
    "question": "Approximately how much Bitcoin is permanently lost?",
    "options": [
      "1% approximately 210K BTC",
      "5% approximately 1M BTC",
      "20% approximately 3.7M BTC worth approximately $260B",
      "40% approximately 8M BTC"
    ],
    "correctIndex": 2,
    "explanation": "Approximately 20% of all Bitcoin (~3.7M BTC, ~$260B) is permanently lost — forgotten private keys, lost hard drives, early mining coins never moved."
  },
  {
    "question": "Which statement is true comparing Bitcoin to gold?",
    "options": [
      "Gold has better 10-year returns",
      "Bitcoin supply is unlimited; gold is capped",
      "Gold has a 5000-year track record; Bitcoin has 15 years but far superior returns",
      "Bitcoin is more stable than gold"
    ],
    "correctIndex": 2,
    "explanation": "Gold wins on history and stability. Bitcoin wins on returns (+5,000,000% over 10 years vs gold's +57%), portability, and divisibility."
  },
  {
    "question": "How does Bitcoin's portability compare to gold?",
    "options": [
      "Gold is easier to transport",
      "They are equally portable",
      "Bitcoin can be sent globally in minutes; gold is heavy and expensive to move",
      "Both require government approval"
    ],
    "correctIndex": 2,
    "explanation": "Bitcoin's portability is a major advantage — send any amount globally in minutes. Gold requires physical shipping and secure storage."
  },
  {
    "question": "What does Modern Portfolio Theory (Markowitz 1952) say about adding uncorrelated assets?",
    "options": [
      "More assets always increases risk",
      "Adding uncorrelated assets REDUCES overall portfolio risk",
      "Assets should be perfectly correlated",
      "Diversification only works with stocks and bonds"
    ],
    "correctIndex": 1,
    "explanation": "Markowitz showed portfolio risk is not the average of individual risks. Adding low-correlation assets reduces total volatility."
  },
  {
    "question": "Bitcoin's correlation with the S&P 500 is approximately 0.21. What does this mean?",
    "options": [
      "Bitcoin moves perfectly with stocks",
      "Bitcoin is a perfect inverse hedge",
      "Low correlation — Bitcoin provides genuine diversification benefits",
      "Bitcoin's price is driven by stocks"
    ],
    "correctIndex": 2,
    "explanation": "Correlation of 0.21 is low. Bitcoin and stocks mostly move independently — adding Bitcoin can reduce portfolio volatility."
  },
  {
    "question": "What is the Sharpe Ratio?",
    "options": [
      "Total return divided by years",
      "Return per unit of risk — above 1.0 is considered good",
      "Bull gains vs bear losses ratio",
      "Transaction costs relative to returns"
    ],
    "correctIndex": 1,
    "explanation": "Sharpe Ratio = return per unit of risk. Above 1.0 is good. Bitcoin's high returns produce a Sharpe Ratio of approximately 1.2 despite high volatility."
  },
  {
    "question": "What happens when 10% Bitcoin is added to a 60/40 portfolio?",
    "options": [
      "Sharpe Ratio drops to 0.60",
      "Stays at 0.84",
      "Improves to approximately 1.12 which is a 33% improvement",
      "Doubles to 1.68"
    ],
    "correctIndex": 2,
    "explanation": "Adding 10% BTC historically improved Sharpe from 0.84 to 1.12 — a 33% improvement. Optimal allocation: 5-10%."
  },
  {
    "question": "When did Bitcoin's correlation with equities spike to approximately 0.65-0.70?",
    "options": [
      "2019 bull market",
      "COVID crash Q1 2020",
      "2022 rate hike era",
      "2017 ICO boom"
    ],
    "correctIndex": 2,
    "explanation": "During the 2022 rate hike period, BTC-equity correlation hit 0.65-0.70. Diversification benefits shrink when markets are most stressed."
  },
  {
    "question": "What is Bitcoin's approximate 10-year average annual return?",
    "options": [
      "Approximately 14%",
      "Approximately 30%",
      "Approximately 93%",
      "Approximately 200%"
    ],
    "correctIndex": 2,
    "explanation": "Bitcoin's 10-year CAGR is approximately 93% — massively outperforming the S&P 500 (~13%), gold (~9%), and all major asset classes."
  },
  {
    "question": "What is Bitcoin's approximate annualized volatility?",
    "options": [
      "15% similar to S&P 500",
      "35%",
      "72%",
      "120%"
    ],
    "correctIndex": 2,
    "explanation": "Bitcoin's annualized volatility is approximately 72%, vs 15% for S&P 500 and 12% for gold. Ethereum is even higher at approximately 88%."
  },
  {
    "question": "When were US Spot Bitcoin ETFs approved and what happened?",
    "options": [
      "January 2022 — triggered bear market",
      "January 2024 — brought $15B+ in inflows within 3 months",
      "March 2020 — caused 50% crash",
      "November 2021 — coincided with $69K peak"
    ],
    "correctIndex": 1,
    "explanation": "US Spot Bitcoin ETFs approved January 2024, bringing $15B+ institutional inflows in 3 months. BlackRock's IBIT became the fastest ETF ever to reach $10B AUM."
  },
  {
    "question": "MicroStrategy is notable in Bitcoin's institutional adoption story because:",
    "options": [
      "They created the first Bitcoin futures ETF",
      "They filed the first SEC complaint against Bitcoin",
      "They made one of the first major corporate treasury Bitcoin purchases ($250M in 2020)",
      "They run the world's largest mining farm"
    ],
    "correctIndex": 2,
    "explanation": "In 2020, MicroStrategy committed $250M of corporate treasury to Bitcoin — one of the first institutional moves."
  },
  {
    "question": "What is the regulatory status of crypto in Kuwait?",
    "options": [
      "Fully legal with licensing framework",
      "Banned completely",
      "Restricted — no official licensing framework yet",
      "Legal tender alongside KWD"
    ],
    "correctIndex": 2,
    "explanation": "Kuwait has a cautious/restricted stance with no official crypto licensing framework yet."
  },
  {
    "question": "Which region has the most comprehensive crypto framework as of 2024?",
    "options": [
      "United States",
      "China",
      "European Union (MiCA 2024)",
      "El Salvador"
    ],
    "correctIndex": 2,
    "explanation": "The EU's MiCA (Markets in Crypto-Assets), fully implemented in 2024, is the world's most comprehensive crypto regulatory framework."
  },
  {
    "question": "What happened to crypto in China in 2021?",
    "options": [
      "China launched a national crypto",
      "China banned all crypto transactions",
      "China approved a Bitcoin ETF",
      "China adopted Bitcoin as legal tender"
    ],
    "correctIndex": 1,
    "explanation": "China banned all crypto transactions in 2021 — one of the most significant regulatory events in crypto history."
  },
  {
    "question": "What does DeFi stand for?",
    "options": [
      "Digital Finance",
      "Decentralized Finance",
      "Distributed Financial Infrastructure",
      "Deferred Investment"
    ],
    "correctIndex": 1,
    "explanation": "DeFi = Decentralized Finance — financial services (lending, borrowing, trading) via smart contracts on blockchain, without banks."
  },
  {
    "question": "Approximately how much value is locked in DeFi protocols?",
    "options": [
      "$1 billion",
      "$10 billion",
      "$100 billion+",
      "$1 trillion"
    ],
    "correctIndex": 2,
    "explanation": "Over $100 billion is locked in DeFi protocols like Uniswap, Aave, and Compound."
  },
  {
    "question": "What unique advantage does crypto offer for international remittances?",
    "options": [
      "Completely free transfers",
      "3-5 business days like banks",
      "Approximately 1% fees vs approximately 7% for traditional services",
      "Requires government approval"
    ],
    "correctIndex": 2,
    "explanation": "Crypto enables cross-border remittances at approximately 1% fees vs approximately 7% for traditional services — transformative for remittance-heavy economies."
  }
];
