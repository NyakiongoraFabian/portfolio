const COINGECKO_API = "https://api.coingecko.com/api/v3";
const BINANCE_API = "https://api.binance.com/api/v3/ticker/24hr";
const OKX_API = "https://www.okx.com/api/v5/market/tickers?instType=SPOT";
const TRUST_WALLET_API =
  "https://api.github.com/repos/trustwallet/assets/contents/blockchains?ref=master";
const CACHE_KEY = "crypto-market-cache";
const WATCHLIST_KEY = "crypto-market-watchlist";
const DEMO_WALLET_KEY = "crypto-paper-wallet";
const DEMO_HISTORY_KEY = "crypto-paper-history";
const MINIMUM_DEPOSIT_USD = 10;
const STARTING_BALANCE_USD = 10;

const elements = {
  currency: document.querySelector("#currency-select"),
  refresh: document.querySelector("#refresh-button"),
  heroStatus: document.querySelector("#hero-status"),
  marketStatus: document.querySelector("#market-status"),
  lastUpdated: document.querySelector("#last-updated"),
  trustWalletCount: document.querySelector("#trust-wallet-count"),
  gainerCount: document.querySelector("#gainer-count"),
  demoBalance: document.querySelector("#demo-balance"),
  demoBalanceDetail: document.querySelector("#demo-balance-detail"),
  cumulativeGain: document.querySelector("#cumulative-gain"),
  demoProfit: document.querySelector("#demo-profit"),
  demoProfitPercent: document.querySelector("#demo-profit-percent"),
  startingBalance: document.querySelector("#starting-balance"),
  currentBalance: document.querySelector("#current-balance"),
  totalDeposits: document.querySelector("#total-deposits"),
  totalWithdrawals: document.querySelector("#total-withdrawals"),
  activityList: document.querySelector("#activity-list"),
  clearHistoryButton: document.querySelector("#clear-history-button"),
  moverGrid: document.querySelector("#mover-grid"),
  search: document.querySelector("#market-search"),
  sort: document.querySelector("#sort-select"),
  source: document.querySelector("#source-select"),
  tabs: [...document.querySelectorAll(".view-tab")],
  summary: document.querySelector("#result-summary"),
  error: document.querySelector("#error-banner"),
  body: document.querySelector("#market-body"),
  table: document.querySelector(".table-wrap table"),
  empty: document.querySelector("#empty-state"),
  toast: document.querySelector("#toast"),
  depositButton: document.querySelector("#demo-deposit-button"),
  withdrawButton: document.querySelector("#demo-withdraw-button"),
  walletDialog: document.querySelector("#wallet-dialog"),
  walletForm: document.querySelector("#wallet-form"),
  walletAction: document.querySelector("#wallet-action"),
  walletDialogTitle: document.querySelector("#wallet-dialog-title"),
  walletDescription: document.querySelector("#wallet-description"),
  walletAsset: document.querySelector("#wallet-asset"),
  walletAmount: document.querySelector("#wallet-amount"),
  walletError: document.querySelector("#wallet-error"),
  walletSubmit: document.querySelector("#wallet-submit"),
  closeWalletDialog: document.querySelector("#close-wallet-dialog"),
  cancelWalletDialog: document.querySelector("#cancel-wallet-dialog"),
};

let coins = [];
let globalData = null;
let trustWalletNetworks = [];
let currentView = "gainers";
let toastTimer = null;
let watchlist = loadWatchlist();
let demoWallet = loadDemoWallet();
let demoHistory = loadDemoHistory();

function loadWatchlist() {
  try {
    const saved = JSON.parse(localStorage.getItem(WATCHLIST_KEY) || "[]");
    return new Set(Array.isArray(saved) ? saved : []);
  } catch {
    return new Set();
  }
}

function loadDemoWallet() {
  try {
    const saved = JSON.parse(localStorage.getItem(DEMO_WALLET_KEY));
    if (saved && typeof saved === "object") {
      const readAmount = (value, fallback = 0) =>
        Number.isFinite(Number(value)) ? Number(value) : fallback;
      return {
        USDT: readAmount(saved.USDT, 10),
        BTC: readAmount(saved.BTC),
        ETH: readAmount(saved.ETH),
        BNB: readAmount(saved.BNB),
      };
    }

  } catch {
    return { USDT: 10, BTC: 0, ETH: 0, BNB: 0 };
  }

  return { USDT: 10, BTC: 0, ETH: 0, BNB: 0 };
}

function loadDemoHistory() {
  try {
    const saved = JSON.parse(localStorage.getItem(DEMO_HISTORY_KEY) || "[]");
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

function saveDemoHistory() {
  try {
    localStorage.setItem(DEMO_HISTORY_KEY, JSON.stringify(demoHistory));
  } catch {
    showToast("Could not save demo wallet activity.");
  }
}

function saveDemoWallet() {
  try {
    localStorage.setItem(DEMO_WALLET_KEY, JSON.stringify(demoWallet));
  } catch {
    showToast("Could not save the demo wallet in this browser.");
  }
}

function loadCache() {
  try {
    const saved = JSON.parse(localStorage.getItem(CACHE_KEY));
    if (saved && Array.isArray(saved.coins)) {
      return saved;
    }
  } catch {
    return null;
  }
  return null;
}

function saveCache() {
  try {
    localStorage.setItem(
      CACHE_KEY,
      JSON.stringify({
        savedAt: Date.now(),
        currency: elements.currency.value,
        coins,
        global: globalData,
        trustWalletNetworks,
      })
    );
  } catch {
    showToast("Browser storage is unavailable; live data will not be cached.");
  }
}

function saveWatchlist() {
  try {
    localStorage.setItem(WATCHLIST_KEY, JSON.stringify([...watchlist]));
  } catch {
    showToast("Could not save the watchlist in this browser.");
  }
}

function showToast(message) {
  clearTimeout(toastTimer);
  elements.toast.textContent = message;
  elements.toast.classList.add("is-visible");
  toastTimer = setTimeout(() => {
    elements.toast.classList.remove("is-visible");
  }, 2600);
}

function setStatus(mode, title, detail) {
  elements.heroStatus.classList.toggle("is-live", mode === "live");
  elements.heroStatus.classList.toggle("is-error", mode === "error");
  elements.marketStatus.textContent = title;
  elements.lastUpdated.textContent = detail;
}

function showError(message) {
  elements.error.textContent = message;
  elements.error.hidden = false;
}

function hideError() {
  elements.error.hidden = true;
  elements.error.textContent = "";
}

function formatCurrency(value) {
  if (!Number.isFinite(value)) {
    return "—";
  }
  return new Intl.NumberFormat(undefined, {
    style: "currency",
    currency: elements.currency.value.toUpperCase(),
    maximumFractionDigits: value < 1 ? 6 : 2,
  }).format(value);
}

function formatCompact(value) {
  if (!Number.isFinite(value)) {
    return "—";
  }
  return new Intl.NumberFormat(undefined, {
    notation: "compact",
    maximumFractionDigits: 2,
  }).format(value);
}

function formatPercent(value) {
  if (!Number.isFinite(value)) {
    return "—";
  }
  const sign = value > 0 ? "+" : "";
  return `${sign}${value.toFixed(2)}%`;
}

function formatTimestamp(timestamp) {
  if (!timestamp) {
    return "Waiting for first update";
  }
  const elapsedMinutes = Math.max(
    0,
    Math.floor((Date.now() - timestamp) / 60000)
  );
  if (elapsedMinutes === 0) {
    return "Updated just now";
  }
  if (elapsedMinutes === 1) {
    return "Updated 1 minute ago";
  }
  return `Updated ${elapsedMinutes} minutes ago`;
}

function renderGlobal() {
  elements.trustWalletCount.textContent = trustWalletNetworks.length
    ? String(trustWalletNetworks.length)
    : "—";
}

function getAssetPrice(symbol) {
  if (symbol === "USDT") {
    return 1;
  }
  const coin = coins.find((item) => item.symbol === symbol);
  return coin?.current_price || 0;
}

function demoBalanceUsd() {
  return Object.entries(demoWallet).reduce(
    (total, [asset, quantity]) =>
      total + Number(quantity) * getAssetPrice(asset),
    0
  );
}

function renderDemoWallet() {
  const balance = demoBalanceUsd();
  elements.demoBalance.textContent = formatCurrency(balance);
  const holdings = Object.entries(demoWallet)
    .filter(([, quantity]) => quantity > 0)
    .map(([asset, quantity]) => `${quantity.toFixed(6).replace(/0+$/, "")} ${asset}`)
    .join(" · ");
  elements.demoBalanceDetail.textContent =
    holdings || "Starting demo balance";
  renderProgress();
}

function renderProgress() {
  const currentBalance = demoBalanceUsd();
  const deposits = demoHistory
    .filter((entry) => entry.type === "deposit")
    .reduce((total, entry) => total + entry.usdValue, 0);
  const withdrawals = demoHistory
    .filter((entry) => entry.type === "withdraw")
    .reduce((total, entry) => total + entry.usdValue, 0);
  const invested = STARTING_BALANCE_USD + deposits - withdrawals;
  const profit = currentBalance - invested;
  const profitPercent = invested > 0 ? (profit / invested) * 100 : 0;

  elements.demoProfit.textContent = formatCurrency(profit);
  elements.demoProfit.classList.toggle("is-negative", profit < 0);
  elements.demoProfitPercent.textContent =
    `${profitPercent >= 0 ? "+" : ""}${profitPercent.toFixed(2)}% since start`;
  elements.startingBalance.textContent = formatCurrency(STARTING_BALANCE_USD);
  elements.currentBalance.textContent = formatCurrency(currentBalance);
  elements.totalDeposits.textContent = formatCurrency(deposits);
  elements.totalWithdrawals.textContent = formatCurrency(withdrawals);

  elements.activityList.replaceChildren();
  if (!demoHistory.length) {
    const empty = document.createElement("p");
    empty.className = "activity-empty";
    empty.textContent = "No demo wallet activity yet.";
    elements.activityList.append(empty);
    return;
  }

  demoHistory
    .slice()
    .reverse()
    .slice(0, 12)
    .forEach((entry) => {
      const item = document.createElement("article");
      item.className = "activity-item";

      const icon = document.createElement("span");
      icon.className = "activity-icon";
      icon.textContent = entry.type === "deposit" ? "+" : "−";

      const copy = document.createElement("div");
      copy.className = "activity-copy";
      const title = document.createElement("strong");
      title.textContent =
        entry.type === "deposit" ? "Demo deposit" : "Demo withdrawal";
      const detail = document.createElement("span");
      detail.textContent =
        `${entry.amount} ${entry.asset} · ${formatCurrency(entry.usdValue)}`;
      copy.append(title, detail);

      const time = document.createElement("time");
      time.className = "activity-time";
      time.dateTime = entry.timestamp;
      time.textContent = new Date(entry.timestamp).toLocaleString();

      item.append(icon, copy, time);
      elements.activityList.append(item);
    });
}

function openWalletDialog(action) {
  const isDeposit = action === "deposit";
  elements.walletAction.value = action;
  elements.walletDialogTitle.textContent = isDeposit
    ? "Demo deposit"
    : "Demo withdrawal";
  elements.walletDescription.textContent = isDeposit
    ? "Add simulated crypto to your demo wallet. The minimum demo deposit is $10."
    : "Remove simulated crypto from your demo wallet. No real funds move.";
  elements.walletSubmit.textContent = isDeposit
    ? "Add demo deposit"
    : "Simulate withdrawal";
  elements.walletAmount.value = "";
  elements.walletError.textContent = "";
  elements.walletDialog.showModal();
  elements.walletAmount.focus();
}

function closeWalletDialog() {
  elements.walletDialog.close();
  elements.walletError.textContent = "";
}

function submitWallet(event) {
  event.preventDefault();
  const action = elements.walletAction.value;
  const asset = elements.walletAsset.value;
  const amount = Number(elements.walletAmount.value);

  if (!Number.isFinite(amount) || amount <= 0) {
    elements.walletError.textContent = "Enter an amount greater than zero.";
    return;
  }

  const usdValue = amount * getAssetPrice(asset);
  if (action === "deposit" && usdValue < MINIMUM_DEPOSIT_USD) {
    elements.walletError.textContent =
      "The minimum demo deposit is $10 in crypto value.";
    return;
  }

  if (action === "withdraw" && amount > demoWallet[asset]) {
    elements.walletError.textContent =
      `Your demo wallet has only ${demoWallet[asset]} ${asset}.`;
    return;
  }

  demoWallet[asset] =
    action === "deposit"
      ? demoWallet[asset] + amount
      : demoWallet[asset] - amount;
  demoHistory.push({
    type: action,
    asset,
    amount,
    usdValue,
    timestamp: new Date().toISOString(),
  });
  saveDemoWallet();
  saveDemoHistory();
  renderDemoWallet();
  closeWalletDialog();
  showToast(
    action === "deposit"
      ? `Added ${amount} ${asset} to the demo wallet.`
      : `Simulated withdrawal of ${amount} ${asset}.`
  );
}

function clearHistory() {
  demoHistory = [];
  saveDemoHistory();
  renderProgress();
  showToast("Demo wallet activity cleared.");
}

function createMoverCard(coin) {
  const card = document.createElement("article");
  card.className = "mover-card";

  const top = document.createElement("div");
  top.className = "mover-top";

  const image = createCoinIcon(coin);

  const identity = document.createElement("div");
  const name = document.createElement("strong");
  name.textContent = coin.name;
  const symbol = document.createElement("span");
  symbol.textContent = coin.symbol;
  identity.append(name, symbol);
  top.append(image, identity);

  const change = document.createElement("strong");
  change.textContent = formatPercent(coin.price_change_percentage_24h);
  const price = document.createElement("span");
  price.textContent = formatCurrency(coin.current_price);

  card.append(top, change, price);
  return card;
}

function renderMovers() {
  const gainers = coins
    .filter((coin) => coin.price_change_percentage_24h > 0)
    .sort(
      (first, second) =>
        second.price_change_percentage_24h -
        first.price_change_percentage_24h
    )
    .slice(0, 5);

  elements.moverGrid.replaceChildren();
  gainers.forEach((coin) => elements.moverGrid.append(createMoverCard(coin)));

  if (!gainers.length) {
    const empty = document.createElement("p");
    empty.className = "empty-state";
    empty.textContent = "No positive 24-hour movers are available.";
    elements.moverGrid.append(empty);
  }
}

function createCoinCell(coin) {
  const cell = document.createElement("td");
  const wrapper = document.createElement("div");
  wrapper.className = "coin-cell";

  const image = createCoinIcon(coin);

  const identity = document.createElement("div");
  const name = document.createElement("strong");
  name.textContent = coin.name;
  const symbol = document.createElement("span");
  symbol.textContent = coin.symbol;
  identity.append(name, symbol);
  wrapper.append(image, identity);
  cell.append(wrapper);
  return cell;
}

function createCoinIcon(coin) {
  const icon = document.createElement("span");
  icon.className = "coin-logo coin-logo-text";
  icon.textContent = coin.symbol.slice(0, 2).toUpperCase();
  icon.setAttribute("aria-hidden", "true");
  return icon;
}

function createChangeCell(value) {
  const cell = document.createElement("td");
  const change = document.createElement("span");
  change.className = `change ${
    value >= 0 ? "change-positive" : "change-negative"
  }`;
  change.textContent = formatPercent(value);
  cell.append(change);
  return cell;
}

function createSourceCell(source) {
  const cell = document.createElement("td");
  const badge = document.createElement("span");
  badge.className = "source-badge";
  badge.textContent = source;
  cell.append(badge);
  return cell;
}

function createWatchButton(coin) {
  const cell = document.createElement("td");
  const button = document.createElement("button");
  button.type = "button";
  button.className = `watch-button ${
    watchlist.has(coin.id) ? "is-watched" : ""
  }`;
  button.textContent = watchlist.has(coin.id) ? "★" : "☆";
  button.setAttribute(
    "aria-label",
    `${watchlist.has(coin.id) ? "Remove" : "Add"} ${coin.name} ${
      watchlist.has(coin.id) ? "from" : "to"
    } watchlist`
  );
  button.addEventListener("click", () => toggleWatchlist(coin));
  cell.append(button);
  return cell;
}

function createCoinRow(coin) {
  const row = document.createElement("tr");
  const change = coin.price_change_percentage_24h;
  row.append(
    createCoinCell(coin),
    createValueCell(formatCurrency(coin.current_price)),
    createChangeCell(change),
    createValueCell(formatCompact(coin.total_volume)),
    createSourceCell(coin.source),
    createWatchButton(coin)
  );
  return row;
}

function createValueCell(value) {
  const cell = document.createElement("td");
  cell.textContent = value;
  return cell;
}

function filteredCoins() {
  const query = elements.search.value.trim().toLowerCase();
  const source = elements.source.value;
  let filtered = coins.filter((coin) => {
    const matchesSearch =
      !query ||
      coin.name.toLowerCase().includes(query) ||
      coin.symbol.toLowerCase().includes(query);
    if (!matchesSearch) {
      return false;
    }
    if (source && coin.source !== source) {
      return false;
    }
    if (currentView === "gainers") {
      return coin.price_change_percentage_24h > 0;
    }
    if (currentView === "losers") {
      return coin.price_change_percentage_24h < 0;
    }
    if (currentView === "watchlist") {
      return watchlist.has(coin.id);
    }
    return true;
  });

  const sort = elements.sort.value;
  filtered = [...filtered].sort((first, second) => {
    if (sort === "change-asc") {
      return (
        (first.price_change_percentage_24h || 0) -
        (second.price_change_percentage_24h || 0)
      );
    }
    if (sort === "price") {
      return (second.current_price || 0) - (first.current_price || 0);
    }
    if (sort === "volume") {
      return (second.total_volume || 0) - (first.total_volume || 0);
    }
    if (sort === "name") {
      return first.name.localeCompare(second.name);
    }
    return (
      (second.price_change_percentage_24h || 0) -
      (first.price_change_percentage_24h || 0)
    );
  });

  return filtered;
}

function renderMarket() {
  const visibleCoins = filteredCoins();
  elements.body.replaceChildren();
  visibleCoins.forEach((coin) => elements.body.append(createCoinRow(coin)));

  elements.empty.hidden = visibleCoins.length > 0;
  elements.table.hidden = visibleCoins.length === 0;
  elements.summary.textContent =
    visibleCoins.length === coins.length
      ? `Showing ${coins.length} tracked coins`
      : `Showing ${visibleCoins.length} of ${coins.length} tracked coins`;

  const gainers = coins.filter(
    (coin) => coin.price_change_percentage_24h > 0
  );
  const cumulativeGain = gainers.reduce(
    (total, coin) => total + (coin.price_change_percentage_24h || 0),
    0
  );
  elements.gainerCount.textContent = gainers.length;
  elements.cumulativeGain.textContent = formatPercent(cumulativeGain);
  renderGlobal();
  renderDemoWallet();
  renderMovers();
}

function toggleWatchlist(coin) {
  if (watchlist.has(coin.id)) {
    watchlist.delete(coin.id);
    showToast(`${coin.name} removed from watchlist.`);
  } else {
    watchlist.add(coin.id);
    showToast(`${coin.name} added to watchlist.`);
  }
  saveWatchlist();
  renderMarket();
}

function setView(view) {
  currentView = view;
  elements.tabs.forEach((tab) => {
    const active = tab.dataset.view === view;
    tab.classList.toggle("is-active", active);
    tab.setAttribute("aria-selected", String(active));
  });
  renderMarket();
}

function normalizeBinance(ticker) {
  if (!ticker.symbol?.endsWith("USDT")) {
    return null;
  }

  const symbol = ticker.symbol.slice(0, -4);
  const currentPrice = Number(ticker.lastPrice);
  const change = Number(ticker.priceChangePercent);
  const volume = Number(ticker.quoteVolume);

  if (!symbol || !Number.isFinite(currentPrice)) {
    return null;
  }

  return {
    id: symbol.toLowerCase(),
    name: symbol,
    symbol,
    current_price: currentPrice,
    price_change_percentage_24h: Number.isFinite(change) ? change : 0,
    total_volume: Number.isFinite(volume) ? volume : 0,
    source: "Binance",
    sources: ["Binance"],
  };
}

function normalizeOkx(ticker) {
  if (!ticker.instId?.endsWith("-USDT")) {
    return null;
  }

  const symbol = ticker.instId.split("-")[0];
  const currentPrice = Number(ticker.last);
  const openPrice = Number(ticker.open24h);
  const volume = Number(ticker.volCcy24h);
  const change =
    Number.isFinite(currentPrice) && Number.isFinite(openPrice) && openPrice
      ? ((currentPrice - openPrice) / openPrice) * 100
      : 0;

  if (!symbol || !Number.isFinite(currentPrice)) {
    return null;
  }

  return {
    id: symbol.toLowerCase(),
    name: symbol,
    symbol,
    current_price: currentPrice,
    price_change_percentage_24h: change,
    total_volume: Number.isFinite(volume) ? volume : 0,
    source: "OKX",
    sources: ["OKX"],
  };
}

function mergeExchangeCoins(binanceCoins, okxCoins) {
  const merged = new Map();

  binanceCoins.forEach((coin) => merged.set(coin.id, coin));
  okxCoins.forEach((coin) => {
    const existing = merged.get(coin.id);
    if (existing) {
      existing.source = "Both";
      existing.sources = ["Binance", "OKX"];
      existing.okxPrice = coin.current_price;
      existing.okxChange = coin.price_change_percentage_24h;
      existing.total_volume += coin.total_volume;
    } else {
      merged.set(coin.id, coin);
    }
  });

  return [...merged.values()].sort(
    (first, second) =>
      (second.price_change_percentage_24h || 0) -
      (first.price_change_percentage_24h || 0)
  );
}

async function fetchMarketData() {
  elements.refresh.classList.add("is-loading");
  elements.refresh.disabled = true;
  setStatus("loading", "Refreshing market data", "Fetching live public market data");
  hideError();

  const currency = elements.currency.value;
  const globalUrl = `${COINGECKO_API}/global`;

  try {
    const [binanceResult, okxResult, globalResult, trustResult] =
      await Promise.allSettled([
      fetch(BINANCE_API, { cache: "no-store" }),
      fetch(OKX_API, { cache: "no-store" }),
      fetch(globalUrl, { cache: "no-store" }),
      fetch(TRUST_WALLET_API, { cache: "no-store" }),
    ]);

    const binanceResponse =
      binanceResult.status === "fulfilled" ? binanceResult.value : null;
    const okxResponse =
      okxResult.status === "fulfilled" ? okxResult.value : null;

    if (
      (!binanceResponse?.ok && !okxResponse?.ok) ||
      (binanceResponse && !binanceResponse.ok && okxResponse && !okxResponse.ok)
    ) {
      throw new Error("Binance and OKX market services are unavailable.");
    }

    const binancePayload =
      binanceResponse?.ok ? await binanceResponse.json() : [];
    const okxPayload = okxResponse?.ok ? await okxResponse.json() : null;
    const globalPayload =
      globalResult.status === "fulfilled" && globalResult.value.ok
        ? await globalResult.value.json()
        : null;
    const trustPayload =
      trustResult.status === "fulfilled" && trustResult.value.ok
        ? await trustResult.value.json()
        : [];

    const binanceCoins = Array.isArray(binancePayload)
      ? binancePayload.map(normalizeBinance).filter(Boolean)
      : [];
    const okxCoins =
      okxPayload?.code === "0" && Array.isArray(okxPayload.data)
        ? okxPayload.data.map(normalizeOkx).filter(Boolean)
        : [];

    coins = mergeExchangeCoins(binanceCoins, okxCoins);
    if (!coins.length) {
      throw new Error("No supported USDT spot pairs were returned.");
    }

    globalData = globalPayload?.data || null;
    trustWalletNetworks = Array.isArray(trustPayload)
      ? trustPayload.filter((item) => item.type === "dir")
      : [];
    saveCache();
    renderMarket();
    setStatus("live", "Live Binance + OKX data", "Updated just now");
    showToast("Market data refreshed.");
  } catch (error) {
    const cached = loadCache();
    if (cached && cached.currency === currency && cached.coins.length) {
      coins = cached.coins;
      globalData = cached.global;
      trustWalletNetworks = cached.trustWalletNetworks || [];
      renderMarket();
      setStatus(
        "error",
        "Showing cached market data",
        formatTimestamp(cached.savedAt)
      );
      showError(
        `Live refresh failed: ${error.message} Cached data is shown instead.`
      );
    } else {
      coins = [];
      globalData = null;
      renderMarket();
      setStatus("error", "Market data unavailable", "Live refresh failed");
      showError(
        `Live refresh failed: ${error.message} Check your connection and try again.`
      );
    }
  } finally {
    elements.refresh.classList.remove("is-loading");
    elements.refresh.disabled = false;
  }
}

elements.refresh.addEventListener("click", fetchMarketData);
elements.currency.addEventListener("change", fetchMarketData);
elements.search.addEventListener("input", renderMarket);
elements.sort.addEventListener("change", renderMarket);
elements.source.addEventListener("change", renderMarket);
elements.depositButton.addEventListener("click", () =>
  openWalletDialog("deposit")
);
elements.withdrawButton.addEventListener("click", () =>
  openWalletDialog("withdraw")
);
elements.walletForm.addEventListener("submit", submitWallet);
elements.closeWalletDialog.addEventListener("click", closeWalletDialog);
elements.cancelWalletDialog.addEventListener("click", closeWalletDialog);
elements.clearHistoryButton.addEventListener("click", clearHistory);
elements.tabs.forEach((tab) =>
  tab.addEventListener("click", () => setView(tab.dataset.view))
);

elements.tabs.find((tab) => tab.dataset.view === "progress").addEventListener(
  "click",
  () => {
    document
      .querySelector("#profit-progress")
      .scrollIntoView({ behavior: "smooth", block: "start" });
  }
);

elements.walletDialog.addEventListener("click", (event) => {
  if (event.target === elements.walletDialog) {
    closeWalletDialog();
  }
});

const cached = loadCache();
if (cached) {
  coins = cached.coins;
  globalData = cached.global;
  trustWalletNetworks = cached.trustWalletNetworks || [];
  if (cached.currency) {
    elements.currency.value = cached.currency;
  }
  renderMarket();
  setStatus(
    "error",
    "Showing cached market data",
    formatTimestamp(cached.savedAt)
  );
}

renderDemoWallet();
fetchMarketData();
