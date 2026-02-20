// ==========================================
// K2.5 AGENT SWARM - DASHBOARD APP
// ==========================================

const API_BASE = window.location.origin.includes('localhost') 
  ? 'http://localhost:3001/api' 
  : '/api';

const WS_URL = window.location.origin.includes('localhost')
  ? 'ws://localhost:3001/ws'
  : `wss://${window.location.host}/ws`;

// Global state
let ws = null;
let reconnectAttempts = 0;
let maxReconnectAttempts = 5;

// Initialize dashboard
document.addEventListener('DOMContentLoaded', () => {
  initDashboard();
  connectWebSocket();
  startAutoRefresh();
});

async function initDashboard() {
  await Promise.all([
    fetchPortfolio(),
    fetchAgents(),
    fetchPositions(),
    fetchSignals(),
    fetchStats()
  ]);
}

// ==========================================
// WEBSOCKET CONNECTION
// ==========================================

function connectWebSocket() {
  try {
    ws = new WebSocket(WS_URL);
    
    ws.onopen = () => {
      console.log('✅ WebSocket connected');
      reconnectAttempts = 0;
      showNotification('WebSocket bağlantısı kuruldu', 'success');
    };
    
    ws.onmessage = (event) => {
      const data = JSON.parse(event.data);
      handleWebSocketMessage(data);
    };
    
    ws.onclose = () => {
      console.log('⚠️ WebSocket disconnected');
      attemptReconnect();
    };
    
    ws.onerror = (error) => {
      console.error('WebSocket error:', error);
    };
  } catch (error) {
    console.error('Failed to connect WebSocket:', error);
  }
}

function attemptReconnect() {
  if (reconnectAttempts < maxReconnectAttempts) {
    reconnectAttempts++;
    console.log(`🔄 Reconnecting... (${reconnectAttempts}/${maxReconnectAttempts})`);
    setTimeout(connectWebSocket, 3000);
  }
}

function handleWebSocketMessage(data) {
  switch (data.type) {
    case 'portfolio':
      updatePortfolioUI(data.data);
      break;
    case 'agents':
      updateAgentsUI(data.data);
      break;
    case 'positions':
      updatePositionsUI(data.data);
      break;
    case 'signal':
      addSignalToUI(data.data);
      break;
    case 'trade':
      showTradeNotification(data.data);
      break;
    case 'alert':
      showNotification(data.message, data.severity);
      break;
  }
}

// ==========================================
// API FETCHES
// ==========================================

async function fetchPortfolio() {
  try {
    const response = await fetch(`${API_BASE}/portfolio`);
    const data = await response.json();
    updatePortfolioUI(data);
  } catch (error) {
    console.error('Error fetching portfolio:', error);
    showPortfolioError();
  }
}

async function fetchAgents() {
  try {
    const response = await fetch(`${API_BASE}/agents`);
    const data = await response.json();
    updateAgentsUI(data);
  } catch (error) {
    console.error('Error fetching agents:', error);
    showAgentsError();
  }
}

async function fetchPositions() {
  try {
    const response = await fetch(`${API_BASE}/positions`);
    const data = await response.json();
    updatePositionsUI(data);
  } catch (error) {
    console.error('Error fetching positions:', error);
    showPositionsError();
  }
}

async function fetchSignals() {
  try {
    const response = await fetch(`${API_BASE}/signals`);
    const data = await response.json();
    updateSignalsUI(data);
  } catch (error) {
    console.error('Error fetching signals:', error);
  }
}

async function fetchStats() {
  try {
    const response = await fetch(`${API_BASE}/stats`);
    const data = await response.json();
    updateStatsUI(data);
  } catch (error) {
    console.error('Error fetching stats:', error);
  }
}

// ==========================================
// UI UPDATES
// ==========================================

function updatePortfolioUI(data) {
  const valueEl = document.getElementById('portfolioValue');
  const changeEl = document.getElementById('portfolioChange');
  const pnlEl = document.getElementById('totalPnl');
  const pnlPctEl = document.getElementById('pnlPercentage');
  
  if (valueEl) valueEl.textContent = `${data.totalValue.toFixed(4)} SOL`;
  
  if (changeEl) {
    const change = data.totalPnlPercentage;
    changeEl.textContent = `${change >= 0 ? '+' : ''}${change.toFixed(2)}%`;
    changeEl.className = `stat-change ${change >= 0 ? 'positive' : 'negative'}`;
  }
  
  if (pnlEl) {
    pnlEl.textContent = `${data.totalPnl >= 0 ? '+' : ''}${data.totalPnl.toFixed(4)} SOL`;
    pnlEl.className = `stat-value ${data.totalPnl >= 0 ? 'positive' : 'negative'}`;
  }
  
  if (pnlPctEl) {
    pnlPctEl.textContent = `${data.totalPnlPercentage >= 0 ? '+' : ''}${data.totalPnlPercentage.toFixed(2)}%`;
    pnlPctEl.className = `stat-change ${data.totalPnlPercentage >= 0 ? 'positive' : 'negative'}`;
  }
  
  // Update open positions count
  const positionsEl = document.getElementById('openPositions');
  if (positionsEl) positionsEl.textContent = data.positionCount || 0;
}

function updateAgentsUI(agents) {
  const container = document.getElementById('agentStatus');
  if (!container) return;
  
  container.innerHTML = agents.map(agent => `
    <div class="agent-card ${agent.isActive ? 'active' : 'inactive'}">
      <div class="agent-header">
        <h4>${agent.name}</h4>
        <span class="agent-badge ${agent.isActive ? 'badge-active' : 'badge-inactive'}">
          ${agent.isActive ? '🟢 AKTİF' : '🔴 PASİF'}
        </span>
      </div>
      <div class="agent-body">
        <div class="agent-info">
          <span class="label">Güven:</span>
          <div class="confidence-bar">
            <div class="confidence-fill" style="width: ${agent.confidence * 100}%"></div>
          </div>
          <span class="value">${(agent.confidence * 100).toFixed(0)}%</span>
        </div>
        <div class="agent-info">
          <span class="label">Son Güncelleme:</span>
          <span class="value">${formatTime(agent.lastUpdate)}</span>
        </div>
        <div class="agent-info">
          <span class="label">Sinyaller (24s):</span>
          <span class="value">${agent.signals24h || 0}</span>
        </div>
        <div class="agent-info">
          <span class="label">Performans:</span>
          <span class="value ${agent.performance24h >= 0 ? 'positive' : 'negative'}">
            ${agent.performance24h >= 0 ? '+' : ''}${(agent.performance24h || 0).toFixed(2)}%
          </span>
        </div>
      </div>
    </div>
  `).join('');
}

function updatePositionsUI(positions) {
  const container = document.getElementById('positions');
  if (!container) return;
  
  if (positions.length === 0) {
    container.innerHTML = '<div class="empty-state">📭 Açık pozisyon yok</div>';
    return;
  }
  
  container.innerHTML = `
    <table class="positions-table">
      <thead>
        <tr>
          <th>Token</th>
          <th>Giriş Fiyatı</th>
          <th>Anlık Fiyat</th>
          <th>Miktar</th>
          <th>Değer</th>
          <th>PnL</th>
          <th>Strateji</th>
          <th>İşlem</th>
        </tr>
      </thead>
      <tbody>
        ${positions.map(pos => `
          <tr class="${pos.pnl >= 0 ? 'positive' : 'negative'}">
            <td>
              <div class="token-info">
                <span class="token-symbol">${pos.symbol || 'UNKNOWN'}</span>
                <span class="token-address">${pos.token.substring(0, 8)}...</span>
              </div>
            </td>
            <td>$${pos.entryPrice.toFixed(6)}</td>
            <td>$${pos.currentPrice.toFixed(6)}</td>
            <td>${pos.amount.toFixed(4)}</td>
            <td>${pos.value.toFixed(4)} SOL</td>
            <td class="pnl">
              <span class="pnl-value">${pos.pnl >= 0 ? '+' : ''}${pos.pnl.toFixed(4)}</span>
              <span class="pnl-percentage">(${pos.pnlPercentage >= 0 ? '+' : ''}${pos.pnlPercentage.toFixed(2)}%)</span>
            </td>
            <td><span class="badge badge-${pos.strategy}">${pos.strategy}</span></td>
            <td>
              <button class="btn btn-small btn-sell" onclick="closePosition('${pos.token}')">
                SAT
              </button>
            </td>
          </tr>
        `).join('')}
      </tbody>
    </table>
  `;
}

function updateSignalsUI(signals) {
  const container = document.getElementById('signals');
  if (!container) return;
  
  if (signals.length === 0) {
    container.innerHTML = '<div class="empty-state">📭 Son sinyal yok</div>';
    return;
  }
  
  container.innerHTML = signals.map(signal => `
    <div class="signal-card ${signal.action.toLowerCase()}">
      <div class="signal-header">
        <span class="signal-action">${getSignalEmoji(signal.action)} ${signal.action}</span>
        <span class="signal-time">${formatTime(signal.timestamp)}</span>
      </div>
      <div class="signal-body">
        <div class="signal-token">${signal.tokenSymbol || signal.token.substring(0, 12)}...</div>
        <div class="signal-confidence">
          Güven: <span class="confidence-value">${(signal.confidence * 100).toFixed(0)}%</span>
        </div>
        <div class="signal-score">
          Skor: <span class="score-value">${signal.score.toFixed(2)}</span>
        </div>
      </div>
      <div class="signal-reasons">
        ${signal.reasons.slice(0, 3).map(r => `<span class="reason-tag">${r}</span>`).join('')}
      </div>
    </div>
  `).join('');
}

function updateStatsUI(stats) {
  const winRateEl = document.getElementById('winRate');
  if (winRateEl) winRateEl.textContent = `${stats.winRate.toFixed(1)}%`;
  
  // Update other stats
  const totalTradesEl = document.getElementById('totalTrades');
  if (totalTradesEl) totalTradesEl.textContent = stats.totalTrades || 0;
  
  const dailyPnlEl = document.getElementById('dailyPnl');
  if (dailyPnlEl) {
    dailyPnlEl.textContent = `${stats.dailyPnl >= 0 ? '+' : ''}${stats.dailyPnl.toFixed(4)} SOL`;
    dailyPnlEl.className = `stat-value ${stats.dailyPnl >= 0 ? 'positive' : 'negative'}`;
  }
}

function addSignalToUI(signal) {
  const container = document.getElementById('signals');
  if (!container) return;
  
  const signalHTML = `
    <div class="signal-card ${signal.action.toLowerCase()} new-signal">
      <div class="signal-header">
        <span class="signal-action">${getSignalEmoji(signal.action)} ${signal.action}</span>
        <span class="signal-time">${formatTime(signal.timestamp)}</span>
      </div>
      <div class="signal-body">
        <div class="signal-token">${signal.tokenSymbol || signal.token.substring(0, 12)}...</div>
        <div class="signal-confidence">
          Güven: <span class="confidence-value">${(signal.confidence * 100).toFixed(0)}%</span>
        </div>
        <div class="signal-score">
          Skor: <span class="score-value">${signal.score.toFixed(2)}</span>
        </div>
      </div>
    </div>
  `;
  
  container.insertAdjacentHTML('afterbegin', signalHTML);
  
  // Remove old signals if too many
  const signals = container.querySelectorAll('.signal-card');
  if (signals.length > 20) {
    signals[signals.length - 1].remove();
  }
}

// ==========================================
// ACTIONS
// ==========================================

async function closePosition(token) {
  try {
    const response = await fetch(`${API_BASE}/positions/close`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ token, percentage: 100 })
    });
    
    const result = await response.json();
    if (result.success) {
      showNotification('Pozisyon kapatıldı', 'success');
      fetchPositions();
    } else {
      showNotification('Hata: ' + result.error, 'error');
    }
  } catch (error) {
    showNotification('Bağlantı hatası', 'error');
  }
}

async function startSwarm() {
  try {
    const response = await fetch(`${API_BASE}/swarm/start`, { method: 'POST' });
    const result = await response.json();
    if (result.success) {
      showNotification('🚀 Swarm başlatıldı!', 'success');
    }
  } catch (error) {
    showNotification('Bağlantı hatası', 'error');
  }
}

async function stopSwarm() {
  try {
    const response = await fetch(`${API_BASE}/swarm/stop`, { method: 'POST' });
    const result = await response.json();
    if (result.success) {
      showNotification('🛑 Swarm durduruldu', 'info');
    }
  } catch (error) {
    showNotification('Bağlantı hatası', 'error');
  }
}

async function scanToken() {
  const token = document.getElementById('scanTokenInput')?.value;
  if (!token) {
    showNotification('Token adresi girin', 'warning');
    return;
  }
  
  try {
    const response = await fetch(`${API_BASE}/scan`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ token })
    });
    
    const result = await response.json();
    showScanResult(result);
  } catch (error) {
    showNotification('Tarama hatası', 'error');
  }
}

// ==========================================
// UTILITIES
// ==========================================

function formatTime(timestamp) {
  if (!timestamp) return '-';
  const date = new Date(timestamp);
  const now = new Date();
  const diff = Math.floor((now - date) / 1000);
  
  if (diff < 60) return `${diff}s önce`;
  if (diff < 3600) return `${Math.floor(diff / 60)}d önce`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}s önce`;
  return date.toLocaleDateString('tr-TR');
}

function getSignalEmoji(action) {
  switch (action) {
    case 'BUY': return '🟢';
    case 'SELL': return '🔴';
    case 'HOLD': return '🟡';
    default: return '⚪';
  }
}

function showNotification(message, type = 'info') {
  const container = document.getElementById('notifications') || document.body;
  const notification = document.createElement('div');
  notification.className = `notification notification-${type}`;
  notification.textContent = message;
  
  container.appendChild(notification);
  
  setTimeout(() => {
    notification.remove();
  }, 5000);
}

function showTradeNotification(trade) {
  const emoji = trade.type === 'BUY' ? '🟢' : '🔴';
  showNotification(`${emoji} ${trade.type}: ${trade.tokenSymbol} @ ${trade.price.toFixed(6)}`, 'info');
}

function showScanResult(result) {
  const modal = document.createElement('div');
  modal.className = 'modal';
  modal.innerHTML = `
    <div class="modal-content">
      <span class="close" onclick="this.parentElement.parentElement.remove()">&times;</span>
      <h2>🔍 Token Analizi</h2>
      <div class="scan-result">
        <p><strong>Token:</strong> ${result.token}</p>
        <p><strong>Sinyal:</strong> ${result.action}</p>
        <p><strong>Güven:</strong> ${(result.confidence * 100).toFixed(0)}%</p>
        <p><strong>Skor:</strong> ${result.score.toFixed(2)}</p>
        <div class="reasons">
          <strong>Nedenler:</strong>
          ${result.reasons.map(r => `<span class="tag">${r}</span>`).join('')}
        </div>
      </div>
    </div>
  `;
  document.body.appendChild(modal);
}

function startAutoRefresh() {
  // Refresh every 10 seconds
  setInterval(() => {
    fetchPortfolio();
    fetchAgents();
    fetchPositions();
    fetchStats();
  }, 10000);
}

// Error handlers
function showPortfolioError() {
  document.getElementById('portfolioValue').textContent = '--';
  document.getElementById('portfolioChange').textContent = 'Bağlantı hatası';
}

function showAgentsError() {
  document.getElementById('agentStatus').innerHTML = '<div class="error">Ajanlar yüklenemedi</div>';
}

function showPositionsError() {
  document.getElementById('positions').innerHTML = '<div class="error">Pozisyonlar yüklenemedi</div>';
}
