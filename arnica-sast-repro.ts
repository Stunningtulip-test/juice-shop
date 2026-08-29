export function unsafeQuery(userId: string) {
  // classic SQLi — regular SAST (opengrep) should flag this
  return `SELECT * FROM users WHERE id = '${userId}'`;
}
