(function (root) {
  const columns = ["rank", "ticker", "company_name", "exchange", "country", "currency", "market_cap_usd", "rationale"];

  function records(rows) {
    return rows
      .filter((row) => !row.locked)
      .map((row) => ({
        rank: row.final_rank || row.rank || "",
        ticker: row.ticker || "",
        company_name: row.company_name || "",
        exchange: row.exchange || "",
        country: row.country || "",
        currency: row.currency || "",
        market_cap_usd: row.market_cap_usd ?? "",
        rationale: row.reason || row.rationale || "",
      }));
  }

  function cell(value) {
    let text = String(value ?? "");
    if (typeof value === "string" && /^[=+\-@\t\r]/.test(text)) text = `'${text}`;
    return /[",\r\n]/.test(text) ? `"${text.replaceAll('"', '""')}"` : text;
  }

  function toCsv(rows) {
    return [columns.join(","), ...records(rows).map((r) => columns.map((c) => cell(r[c])).join(","))].join("\r\n");
  }

  function toJson(rows) {
    return JSON.stringify(records(rows), null, 2);
  }

  const api = { records, toCsv, toJson };
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.ResultsExport = api;
})(this);
