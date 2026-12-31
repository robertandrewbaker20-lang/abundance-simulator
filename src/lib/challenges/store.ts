import { neon } from "@neondatabase/serverless";
import type { ChallengeInput } from "./validate";

export type ChallengeInsert = ChallengeInput & { ipHash: string };

export type ChallengeStore = {
  countRecent(ipHash: string, since: Date): Promise<number>;
  insert(row: ChallengeInsert): Promise<void>;
};

export function neonChallengeStore(databaseUrl = process.env.DATABASE_URL?.trim() ?? ""): ChallengeStore {
  if (!databaseUrl) {
    throw new Error("DATABASE_URL is not set");
  }
  const sql = neon(databaseUrl);
  return {
    async countRecent(ipHash, since) {
      const rows = await sql`
        select count(*)::int as n
        from challenges
        where ip_hash = ${ipHash}
          and created_at >= ${since.toISOString()}
      `;
      return Number(rows[0]?.n ?? 0);
    },
    async insert(row) {
      await sql`
        insert into challenges (page, claim, kind, argument, evidence_url, name, email, ip_hash)
        values (
          ${row.page},
          ${row.claim},
          ${row.kind},
          ${row.argument},
          ${row.evidenceUrl},
          ${row.name},
          ${row.email},
          ${row.ipHash}
        )
      `;
    },
  };
}

export function memoryChallengeStore(rows: ChallengeInsert[] = []): ChallengeStore & { rows: ChallengeInsert[] } {
  return {
    rows,
    async countRecent(ipHash, since) {
      void since;
      return rows.filter((row) => row.ipHash === ipHash).length;
    },
    async insert(row) {
      rows.push(row);
    },
  };
}
