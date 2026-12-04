import fs from "node:fs";
import path from "node:path";
import bs58 from "bs58";
import { Connection, Keypair, LAMPORTS_PER_SOL, PublicKey } from "@solana/web3.js";
import { AnchorProvider, Wallet } from "@anchor-lang/core";
import { PmAmmClient } from "@pm-amm/sdk";

const DEVNET_RPC =
  process.env.SOLANA_RPC_URL ?? "https://api.devnet.solana.com";
const PROGRAM_ID = new PublicKey(
  "GV1FMGHRYBjQLaghE5fnGuYCuCcpdt3GD5xEX3TwN16y",
);
const MUSDC_MINT = new PublicKey(
  "3WQ8hCqTNwjrh8WzE2XyoZoUrd1miPcwWfMkmFPUMEWZ",
);
const FAUCET_URL = "https://pm-amm-devnet.vercel.app/api/faucet";
const KEYPAIR_FILE = path.join(
  process.cwd(),
  ".data",
  "devnet-keypair.json",
);

export class PmAmmError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "PmAmmError";
  }
}

/**
 * Loads the devnet builder wallet from SOLANA_DEVNET_KEYPAIR_BASE58, or from
 * a gitignored .data/devnet-keypair.json, generating one on first use.
 * Devnet only. Never put a mainnet key here.
 */
function loadKeypair(): Keypair {
  const envKey = process.env.SOLANA_DEVNET_KEYPAIR_BASE58;
  if (envKey) {
    return Keypair.fromSecretKey(bs58.decode(envKey));
  }
  try {
    const raw = fs.readFileSync(KEYPAIR_FILE, "utf8");
    const secret = JSON.parse(raw) as number[];
    return Keypair.fromSecretKey(Uint8Array.from(secret));
  } catch {
    const keypair = Keypair.generate();
    fs.mkdirSync(path.dirname(KEYPAIR_FILE), { recursive: true });
    fs.writeFileSync(
      KEYPAIR_FILE,
      JSON.stringify(Array.from(keypair.secretKey)),
      { mode: 0o600 },
    );
    return keypair;
  }
}

async function ensureFunded(
  connection: Connection,
  keypair: Keypair,
): Promise<void> {
  const balance = await connection.getBalance(keypair.publicKey);
  if (balance >= 0.05 * LAMPORTS_PER_SOL) return;

  // Some clusters still allow the legacy RPC airdrop. Cheap to try.
  try {
    await connection.requestAirdrop(keypair.publicKey, LAMPORTS_PER_SOL);
  } catch {
    /* faucet closed on this cluster */
  }

  const afterAirdrop = await connection.getBalance(keypair.publicKey);
  if (afterAirdrop >= 0.05 * LAMPORTS_PER_SOL) return;

  // The pm-amm devnet faucet gives mUSDC and, during some windows, SOL.
  try {
    const res = await fetch(FAUCET_URL, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ wallet: keypair.publicKey.toBase58() }),
    });
    if (res.ok) {
      const afterFaucet = await connection.getBalance(keypair.publicKey);
      if (afterFaucet >= 0.05 * LAMPORTS_PER_SOL) return;
    }
  } catch {
    /* fall through to the manual funding message */
  }

  throw new PmAmmError(
    `builder wallet needs devnet SOL. Fund ${keypair.publicKey.toBase58()} at https://faucet.solana.com (0.05 SOL is plenty), then try again.`,
  );
}

export interface CreatedMarket {
  marketPda: string;
  marketId: number;
  signature: string;
  explorerUrl: string;
}

export async function createMarket(
  question: string,
  durationDays: number,
): Promise<CreatedMarket> {
  const keypair = loadKeypair();
  const connection = new Connection(DEVNET_RPC, "confirmed");
  await ensureFunded(connection, keypair);

  const provider = new AnchorProvider(
    connection,
    new Wallet(keypair),
    { commitment: "confirmed" },
  );
  const client = PmAmmClient.fromProvider(
    provider,
    PROGRAM_ID,
    MUSDC_MINT,
  );

  const result = await client.send.createMarket({
    name: question.slice(0, 64),
    durationSecs: Math.max(300, Math.round(durationDays * 86_400)),
    initialPriceBps: 5000,
    depositUsdc: 50,
  });

  return {
    marketPda: result.marketPda,
    marketId: result.marketId,
    signature: result.signature,
    explorerUrl: `https://solscan.io/account/${result.marketPda}?cluster=devnet`,
  };
}
