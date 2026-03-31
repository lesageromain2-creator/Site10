import { readFile } from "node:fs/promises";
import path from "node:path";

export async function readSiteJson<T>(relativePath: string): Promise<T> {
  const absolutePath = path.join(process.cwd(), "..", "content", relativePath);
  const raw = await readFile(absolutePath, "utf8");
  return JSON.parse(raw) as T;
}

