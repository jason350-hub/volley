const PITCHER_DECK_TEMPLATE = [
  // 中央快攻攔網 6 張 (對應原直球 1~6，數字越小攔網越嚴密)
  { id: 'P1', category: 'strike', pitchType: 'straight', val: 1, title: '鐵壁三人快攻封鎖', speed: '快攻攔網 1', desc: '完全預判中央快攻路線', pose: 'fastball' },
  { id: 'P2', category: 'strike', pitchType: 'straight', val: 2, title: '雙人高壓貼網攔截', speed: '快攻攔網 2', desc: '封死快攻手出手角度', pose: 'fastball' },
  { id: 'P3', category: 'strike', pitchType: 'straight', val: 3, title: '副攻手正面封網', speed: '快攻攔網 3', desc: '標準中央快攻攔網', pose: 'fastball' },
  { id: 'P4', category: 'strike', pitchType: 'straight', val: 4, title: '跟進式快攻攔網', speed: '快攻攔網 4', desc: '穩健守住網前中路', pose: 'fastball' },
  { id: 'P5', category: 'strike', pitchType: 'straight', val: 5, title: '單人起跳快攻干擾', speed: '快攻攔網 5', desc: '勉強趕上快攻節奏', pose: 'fastball' },
  { id: 'P6', category: 'strike', pitchType: 'straight', val: 6, title: '中央攔網出現縫隙', speed: '快攻攔網 6', desc: '小心被快攻手直線釘地板', pose: 'fastball' },
  // 兩翼長攻攔網 4 張 (對應原變化球 0, 1, 2, 4)
  { id: 'P7', category: 'strike', pitchType: 'breaking', val: 0, title: '終極雙人封死邊線', speed: '長攻攔網 0', desc: '強扣皆被攔死(0×0為空網推進)', pose: 'breaking' },
  { id: 'P8', category: 'strike', pitchType: 'breaking', val: 1, title: '完美斜線封鎖攔網', speed: '長攻攔網 1', desc: '精準抓到王牌長攻時間點', pose: 'breaking' },
  { id: 'P9', category: 'strike', pitchType: 'breaking', val: 2, title: '延遲起跳長攻攔網', speed: '長攻攔網 2', desc: '專門克制時間差與大砲', pose: 'breaking' },
  { id: 'P10', category: 'strike', pitchType: 'breaking', val: 4, title: '單人邊線勉強攔網', speed: '長攻攔網 4', desc: '攔網手被假動作拉開', pose: 'breaking' },
  // 後排退守布陣 5 張 (對應原壞球 5 張)
  { id: 'P11', category: 'ball', title: '放空網引誘扣球出界', speed: '退守陷阱', desc: '對手強扣將直接出界失誤', pose: 'ball' },
  { id: 'P12', category: 'ball', title: '自由球員深蹲待命', speed: '退守陷阱', desc: '引誘對手重扣自爆出界', pose: 'ball' },
  { id: 'P13', category: 'ball', title: '後排三人弧形退守', speed: '退守陷阱', desc: '若對手改用軟吊則會落地推進', pose: 'ball' },
  { id: 'P14', category: 'ball', title: '邊線收手引誘出界', speed: '退守陷阱', desc: '臨時縮手讓強扣飛出底線', pose: 'ball' },
  { id: 'P15', category: 'ball', title: '後場極限防守布陣', speed: '退守陷阱', desc: '賭進攻方不敢輕吊網前', pose: 'ball' },
  // 假跳牽制 1 張 ＆ 觸網犯規 1 張
  { id: 'P16', category: 'pickoff', title: '眼神與假跳牽制', speed: '識破奇襲', desc: '直接抓時間差與同步進攻出局', pose: 'normal' },
  { id: 'P17', category: 'balk', title: '攔網觸網犯規', speed: 'ネットタッチ', desc: '全場戰術標記免費推進 1 格', pose: 'take' }
];

const BATTER_DECK_TEMPLATE = [
  // 強攻扣殺 8 張 (對應原打つ 8張)
  { id: 'B1', category: 'swing', sMult: 6, bMult: 0, title: '光速怪人快攻', sub: '超速攻強打', desc: '快攻×6 ／ 長攻×0', pose: 'power' },
  { id: 'B2', category: 'swing', sMult: 0, bMult: 6, title: '王牌大砲重扣', sub: 'オープン強打', desc: '快攻×0 ／ 長攻×6', pose: 'power' },
  { id: 'B3', category: 'swing', sMult: 5, bMult: 1, title: 'A快攻銳角突擊', sub: 'Aクイック', desc: '快攻×5 ／ 長攻×1', pose: 'power' },
  { id: 'B4', category: 'swing', sMult: 1, bMult: 5, title: '平行長攻強襲', sub: '平行トス強打', desc: '快攻×1 ／ 長攻×5', pose: 'power' },
  { id: 'B5', category: 'swing', sMult: 4, bMult: 2, title: 'C快攻直線突破', sub: 'Cクイック', desc: '快攻×4 ／ 長攻×2', pose: 'power' },
  { id: 'B6', category: 'swing', sMult: 2, bMult: 4, title: '小斜線犀利切擊', sub: 'クロス打ち', desc: '快攻×2 ／ 長攻×4', pose: 'power' },
  { id: 'B7', category: 'swing', sMult: 3, bMult: 3, title: '全能王牌自由扣殺', sub: '全方位アタック', desc: '快攻×3 ／ 長攻×3', pose: 'power' },
  { id: 'B8', category: 'swing', sMult: 3, bMult: 2, title: '看穿攔網技巧撥球', sub: 'ブロックアウト狙い', desc: '快攻×3 ／ 長攻×2', pose: 'power' },
  // 觀察軟吊 5 張 (對應原見送り 5張)
  { id: 'B9', category: 'take', title: '冷靜觀察空檔軟吊', sub: 'フェイント', desc: '退守則落地推進／貼網則被壓死', pose: 'take' },
  { id: 'B10', category: 'take', title: '越過指尖高弧度軟吊', sub: 'フェイント', desc: '專門克制後排退守陷阱', pose: 'take' },
  { id: 'B11', category: 'take', title: '假扣真吊落點控制', sub: 'フェイント', desc: '對手退守即推進／對手貼網即失誤', pose: 'take' },
  { id: 'B12', category: 'take', title: '網前無人區輕推', sub: 'フェイント', desc: '看穿退守陷阱穩穩推進標記', pose: 'take' },
  { id: 'B13', category: 'take', title: '極限收力心臟吊球', sub: 'フェイント', desc: '與攔網手的心理博弈', pose: 'take' },
  // 舉球員二次吊球 2 張、時間差偷襲 1 張、全隊同步進攻 1 張
  { id: 'B14', category: 'bunt', title: '舉球員二次吊球奇襲', sub: 'ツーアタック (×1)', desc: '推進標記／③就位時強迫取分', pose: 'bunt' },
  { id: 'B15', category: 'bunt', title: '二傳假托單手吊球', sub: 'ツーアタック (×1)', desc: '數值5擦網安打／2・3推進或搶分', pose: 'bunt' },
  { id: 'B16', category: 'steal', title: '背後時間差偷襲', sub: 'ブロード攻撃', desc: '攔網時掩護推進／◇3・6・7限最後一張出', pose: 'steal' },
  { id: 'B17', category: 'hitrun', title: '全員同步多點進攻', sub: 'シンクロ攻撃 (×2)', desc: '數值×2判定／突破扣殺推進2格', pose: 'steal' }
];

const PRODUCT_TABLE = {
  0:  { name: '鐵壁攔死 Stuff Block！', type: 'out', badge: '0：ドシャット' },
  1:  { name: '攔網觸球 One-Touch（重打）', type: 'foul', badge: '1：ワンタッチ' },
  2:  { name: '自由球員救起反擊', type: 'ground2', badge: '2：ディグ反撃' },
  3:  { name: '前排接起封鎖反擊', type: 'ground3', badge: '3：レシーブ反撃' },
  4:  { name: '托球過高網前被抓出局', type: 'if_fly', badge: '4：ネット際アウト' },
  5:  { name: '幸運擦網球落地 Net-In！', type: 'infield_hit', badge: '⑤：ネットイン' },
  6:  { name: '強扣被正面攔回出局', type: 'liner', badge: '6：正面ブロック' },
  8:  { name: '心臟地帶巧妙落點吊球！', type: 'of_single', badge: '⑧：絶妙フェイント' },
  9:  { name: '高打點平推球（可打手出界）', type: 'cf_fly', badge: '9：ブロックアウト狙い' },
  10: { name: '右翼邊線直線突破扣殺！', type: 'of_single', badge: '⑩：ストレート突破' },
  12: { name: '中央攔網間隙突破扣殺！', type: 'of_single', badge: '⑫：センター突破' },
  15: { name: '左翼大斜線突破扣殺！', type: 'of_single', badge: '⑮：クロス突破' },
  16: { name: '深遠邊線擦手高飛球', type: 'rf_deep_fly', badge: '16：奥ワンタッチ' },
  18: { name: '右翼壓線強勁長打（推進2格）！', type: 'double', badge: '⑱：右ライン際強打' },
  20: { name: '左翼壓線強勁長打（推進2格）！', type: 'double', badge: '⑳：左ライン際強打' },
  24: { name: '撕裂防線爆裂斜線（①號位也得分）！', type: 'deep_double', badge: '㉔：超インナー強打' },
  25: { name: '後排飛翔重扣 Back Attack！！', type: 'triple', badge: '㉕：バックアタック' },
  30: { name: '釘地板垂直必殺重扣！！！', type: 'homerun', badge: '㉚：バキィッ垂直強打' },
  36: { name: '彈上看台王牌神級扣殺！！！', type: 'homerun', badge: '㊱：観客席飛び込み決定打' }
};

const RUNNER_STATE_INFO = [
  { code: '◇0', label: '◇0 修正球態勢', b1: false, b2: false, b3: false, hint: '場上尚無戰術標記。此時若打出「時間差偷襲卡」，效果等同於「觀察軟吊」。' },
  { code: '◇1', label: '◇1 ①一傳到位', b1: true, b2: false, b3: false, hint: '結果 2・3 為連續封鎖雙殺；二失誤時全員積極起跑；結果 24 ①號位標記直接得分。' },
  { code: '◇2', label: '◇2 ②二傳就位', b1: false, b2: true, b3: false, hint: '結果 2 推進至③；結果 16 擦手推進至③；二失誤時擊出突破安打直接得分。' },
  { code: '◇3', label: '◇3 ③快攻誘餌就位', b1: false, b2: false, b3: true, hint: '結果 9・16 打手出界得分；二次吊球為強迫取分；時間差卡限手牌最後一張打出（無效棄牌）。' },
  { code: '◇4', label: '◇4 ①②連線就位', b1: true, b2: true, b3: false, hint: '結果 2・3 雙殺（無失誤時變二失誤◇3）；結果 16 ②號位推進上③變◇5。' },
  { code: '◇5', label: '◇5 ①③前後就位', b1: true, b2: false, b3: true, hint: '無失誤結果 2・3 時，防守方可選「抓雙殺讓對手得1分」或「死守第3區變一失誤◇4」。' },
  { code: '◇6', label: '◇6 ②③網前雙點就位', b1: false, b2: true, b3: true, hint: '結果 9 ③得分變◇2；結果 16 ③得分且②推進上③變◇3；時間差卡限最後一張打出。' },
  { code: '◇7', label: '◇7 全員同步助跑', b1: true, b2: true, b3: true, hint: '無失誤 2・3 雙殺變二失誤◇6；打手出界得分 9 變◇4、16 變◇5；時間差卡限最後一張打出。' }
];

let soundEnabled = true;
const AudioCtx = window.AudioContext || window.webkitAudioContext;
let audioCtx = null;
let toastTimer = null;

function showToast(msg) {
  const banner = document.getElementById('toast-banner');
  const textEl = document.getElementById('toast-text');
  textEl.textContent = msg;
  banner.classList.remove('hidden');
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    banner.classList.add('hidden');
  }, 3400);
}

function playSfx(type) {
  if (!soundEnabled || !AudioCtx) return;
  try {
    if (!audioCtx) audioCtx = new AudioCtx();
    if (audioCtx.state === 'suspended') audioCtx.resume();

    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.connect(gain);
    gain.connect(audioCtx.destination);

    if (type === 'card') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(540, now);
      osc.frequency.exponentialRampToValueAtTime(820, now + 0.08);
      gain.gain.setValueAtTime(0.15, now);
      gain.gain.linearRampToValueAtTime(0.01, now + 0.08);
      osc.start(now);
      osc.stop(now + 0.08);
    } else if (type === 'hit') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(300, now);
      osc.frequency.exponentialRampToValueAtTime(920, now + 0.18);
      gain.gain.setValueAtTime(0.28, now);
      gain.gain.linearRampToValueAtTime(0.01, now + 0.2);
      osc.start(now);
      osc.stop(now + 0.2);
    } else if (type === 'homerun') {
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((freq, idx) => {
        const o = audioCtx.createOscillator();
        const g = audioCtx.createGain();
        o.type = 'triangle';
        o.connect(g);
        g.connect(audioCtx.destination);
        o.frequency.setValueAtTime(freq, now + idx * 0.09);
        g.gain.setValueAtTime(0.22, now + idx * 0.09);
        g.gain.linearRampToValueAtTime(0.01, now + idx * 0.09 + 0.22);
        o.start(now + idx * 0.09);
        o.stop(now + idx * 0.09 + 0.22);
      });
    } else if (type === 'out') {
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(280, now);
      osc.frequency.linearRampToValueAtTime(140, now + 0.22);
      gain.gain.setValueAtTime(0.16, now);
      gain.gain.linearRampToValueAtTime(0.01, now + 0.22);
      osc.start(now);
      osc.stop(now + 0.22);
    }
  } catch (e) {
    // Ignore audio context restriction errors
  }
}

function toggleSound() {
  soundEnabled = !soundEnabled;
  document.getElementById('sound-btn').setAttribute('aria-pressed', String(soundEnabled));
}

let gameConfig = {
  format: '1v1',     // '1v1' (王牌單挑) or '2v2' (雙打搭檔)
  mode: '1p',        // '1p' (vs AI) or '2p' (同機對戰)
  playerTeam: 'cat'  // 'cat' (先攻) or 'dog' (後攻)
};

let state = {
  inning: 1,
  maxInnings: 3,
  isTop: true,       // true: 肉球喵進攻, false: 柴犬汪進攻
  outs: 0,
  b1: false,
  b2: false,
  b3: false,
  scores: {
    away: [0, 0, 0],
    home: [0, 0, 0]
  },
  pitcherDeck: [],
  batterDeck: [],
  pitcherHand: [],
  batterHand: [],
  // 2v2 搭檔支援卡與主戰卡
  liberoAssistCard: null,
  setterAssistCard: null,
  selectedPitcherCard: null,
  selectedBatterCard: null,
  phase: 'SELECT_PITCHER',
  shieldLocked: false,
  rally: { formula: '', headline: '', detail: '' }
};

function shuffle(array) {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function getRunnerCodeIndex(b1, b2, b3) {
  if (!b1 && !b2 && !b3) return 0;
  if (b1 && !b2 && !b3)  return 1;
  if (!b1 && b2 && !b3)  return 2;
  if (!b1 && !b2 && b3)  return 3;
  if (b1 && b2 && !b3)   return 4;
  if (b1 && !b2 && b3)   return 5;
  if (!b1 && b2 && b3)   return 6;
  return 7;
}

function setBasesByCode(codeIdx) {
  const info = RUNNER_STATE_INFO[codeIdx];
  state.b1 = info.b1;
  state.b2 = info.b2;
  state.b3 = info.b3;
}

function addRuns(runs) {
  if (runs <= 0) return;
  const idx = state.inning - 1;
  if (state.isTop) {
    state.scores.away[idx] += runs;
  } else {
    state.scores.home[idx] += runs;
  }
}

let hasStarted = false;
let resultFinal = false;

function openSetupModal() {
  const dialog = document.getElementById('setup-modal');
  document.getElementById('setup-modal-title').innerHTML = '萌寵排球<br>網前決戰';
  document.getElementById('setup-modal-subtitle').textContent = '選牌讀攔網，打出決勝一球。';
  document.getElementById('tie-breaker-actions').classList.add('hidden');
  document.getElementById('resume-btn').classList.toggle('hidden', !hasStarted || state.phase === 'GAME_OVER');
  document.getElementById('start-btn').textContent = hasStarted ? '開始新比賽' : '開始比賽';
  const form = document.getElementById('setup-form');
  for (const [name, value] of Object.entries(gameConfig)) form.elements[name].value = value;
  updateTeamOptions();
  if (!dialog.open) dialog.showModal();
}

function updateTeamOptions() {
  const form = document.getElementById('setup-form');
  document.getElementById('team-select-group').classList.toggle('hidden', form.elements.mode.value !== '1p');
}

function startNewGame() {
  document.getElementById('setup-modal').close();
  hasStarted = true;
  resultFinal = false;
  state.inning = 1;
  state.maxInnings = 3;
  state.isTop = true;
  state.scores = { away: [0, 0, 0], home: [0, 0, 0] };
  initHalfInning();
}

function getHandSize() {
  // 1v1 模式每次抽 5 張；2v2 雙打模式每次需要出 2 張（支援+主戰），因此抽 6 張（打 3 波補牌）
  return gameConfig.format === '2v2' ? 6 : 5;
}

function initHalfInning() {
  state.outs = 0;
  state.b1 = false;
  state.b2 = false;
  state.b3 = false;
  const drawCount = getHandSize();
  state.pitcherDeck = shuffle(PITCHER_DECK_TEMPLATE);
  state.batterDeck = shuffle(BATTER_DECK_TEMPLATE);
  state.pitcherHand = state.pitcherDeck.splice(0, drawCount);
  state.batterHand = state.batterDeck.splice(0, drawCount);
  prepareNextPitch();
}

function replenishHandsIfNeeded() {
  const minRequired = gameConfig.format === '2v2' ? 2 : 1;
  const drawCount = getHandSize();
  if (state.pitcherHand.length < minRequired && state.batterHand.length < minRequired) {
    if (state.pitcherDeck.length < drawCount) {
      state.pitcherDeck = shuffle(PITCHER_DECK_TEMPLATE);
    }
    if (state.batterDeck.length < drawCount) {
      state.batterDeck = shuffle(BATTER_DECK_TEMPLATE);
    }
    state.pitcherHand = state.pitcherDeck.splice(0, drawCount);
    state.batterHand = state.batterDeck.splice(0, drawCount);
    showToast(`雙方手牌已用完！同時從山札補充 ${drawCount} 張新卡牌！`);

  }
}

function prepareNextPitch() {
  replenishHandsIfNeeded();
  state.liberoAssistCard = null;
  state.setterAssistCard = null;
  state.selectedPitcherCard = null;
  state.selectedBatterCard = null;
  state.rally = { formula: '', headline: '', detail: '' };

  const defenseSpecies = state.isTop ? 'dog' : 'cat';

  if (gameConfig.mode === '1p') {
    if (gameConfig.playerTeam === defenseSpecies) {
      // 玩家是防守方，AI 是進攻方
      if (gameConfig.format === '2v2') {
        state.setterAssistCard = chooseAiPitcherOrBatterAssist('batter');
        state.selectedBatterCard = chooseAiBatterCard();
        state.phase = 'SELECT_LIBERO';
      } else {
        state.selectedBatterCard = chooseAiBatterCard();
        state.phase = 'SELECT_PITCHER';
      }
    } else {
      // 玩家是進攻方，AI 是防守方
      if (gameConfig.format === '2v2') {
        state.liberoAssistCard = chooseAiPitcherOrBatterAssist('pitcher');
        state.selectedPitcherCard = chooseAiPitcherCard();
        state.phase = 'SELECT_SETTER';
      } else {
        state.selectedPitcherCard = chooseAiPitcherCard();
        state.phase = 'SELECT_BATTER';
      }
    }
    state.shieldLocked = false;
  } else {
    // 雙人／四人同機模式
    state.phase = gameConfig.format === '2v2' ? 'SELECT_LIBERO' : 'SELECT_PITCHER';
    state.shieldLocked = true;
  }

  renderAll();
}

function chooseAiPitcherOrBatterAssist(role) {
  const hand = role === 'pitcher' ? state.pitcherHand : state.batterHand;
  const idx = Math.floor(Math.random() * hand.length);
  return hand.splice(idx, 1)[0];
}

function chooseAiPitcherCard() {
  const idx = Math.floor(Math.random() * state.pitcherHand.length);
  return state.pitcherHand.splice(idx, 1)[0];
}

function chooseAiBatterCard() {
  const code = getRunnerCodeIndex(state.b1, state.b2, state.b3);
  const validCards = state.batterHand.filter(card => !isBatterCardRestricted(card, state.batterHand, code));
  const chosen = validCards[Math.floor(Math.random() * validCards.length)] || state.batterHand[0];
  const realIdx = state.batterHand.findIndex(c => c.id === chosen.id);
  return state.batterHand.splice(realIdx, 1)[0];
}

// 計算 2v2 搭檔支援卡提供的協同效果描述
function getSetterSynergyInfo(card) {
  if (!card) return { type: 'none', label: '尚未選擇配球' };
  if (card.category === 'swing' && card.sMult >= 4) {
    return { type: 'quick_boost', label: `⚡ 速攻托球（${card.title}：安打額外推進1格）` };
  }
  if (card.category === 'swing' && card.bMult >= 4) {
    return { type: 'open_boost', label: `🌙 高吊修正托球（${card.title}：長攻倍率+1）` };
  }
  if (card.category === 'take') {
    return { type: 'feint_cover', label: `👁️ 視野掩護（${card.title}：遇退守陷阱改為保送推進）` };
  }
  return { type: 'tactic_boost', label: `🔥 奇襲掩護（${card.title}：快攻與長攻倍率各+1）` };
}

function getLiberoSynergyInfo(card) {
  if (!card) return { type: 'none', label: '尚未選擇協防' };
  if (card.category === 'ball') {
    return { type: 'dig_wall', label: `🧤 完美飛撲 Dig（${card.title}：擦網球5直接接殺出局）` };
  }
  if (card.category === 'strike') {
    return { type: 'double_block', pitchType: card.pitchType, label: `🧱 雙人攔網跟進（同向攔網數值-1 強化封鎖）` };
  }
  return { type: 'alert_guard', label: `⚡ 後場警戒（${card.title}：識破時間差偷襲）` };
}

function isBatterCardRestricted(card, hand, code) {
  return card.category === 'steal' && [3, 6, 7].includes(code) && hand.length > 1;
}

function onSelectHandCard(cardIndex) {
  if (state.shieldLocked || !Number.isInteger(cardIndex)) return;
  const code = getRunnerCodeIndex(state.b1, state.b2, state.b3);

  // 2v2 階段 1：自由球員選協防卡
  if (state.phase === 'SELECT_LIBERO') {
    const card = state.pitcherHand[cardIndex];
    if (!card) return;
    playSfx('card');
    state.liberoAssistCard = state.pitcherHand.splice(cardIndex, 1)[0];
    state.phase = 'SELECT_PITCHER';
    renderAll();
    return;
  }

  // 防守方主戰卡：攔網手選牌
  if (state.phase === 'SELECT_PITCHER') {
    const card = state.pitcherHand[cardIndex];
    if (!card) return;
    playSfx('card');
    state.selectedPitcherCard = state.pitcherHand.splice(cardIndex, 1)[0];

    if (gameConfig.mode === '2p') {
      state.phase = gameConfig.format === '2v2' ? 'SELECT_SETTER' : 'SELECT_BATTER';
      state.shieldLocked = true;
      renderAll();
      return;
    }
  }

  // 2v2 階段 3：舉球員選配球卡
  if (state.phase === 'SELECT_SETTER') {
    const card = state.batterHand[cardIndex];
    if (!card) return;
    playSfx('card');
    state.setterAssistCard = state.batterHand.splice(cardIndex, 1)[0];
    state.phase = 'SELECT_BATTER';
    renderAll();
    return;
  }

  // 進攻方主戰卡：主攻手選牌
  if (state.phase === 'SELECT_BATTER') {
    const card = state.batterHand[cardIndex];
    if (!card) return;
    if (isBatterCardRestricted(card, state.batterHand, code)) {
      showToast('依說明書特別規則：在 ◇3、◇6、◇7 情況下不能使用時間差偷襲卡（僅在手牌最後 1 張時可打出）！');
      return;
    }
    playSfx('card');
    state.selectedBatterCard = state.batterHand.splice(cardIndex, 1)[0];
  }

  if (state.selectedPitcherCard && state.selectedBatterCard) {
    state.phase = 'REVEAL';
    evaluateMatchup(state.selectedPitcherCard, state.selectedBatterCard);
  }
}

function evaluateMatchup(pCard, bCard) {
  const code = getRunnerCodeIndex(state.b1, state.b2, state.b3);
  const isFifthCard = state.batterHand.length === 0;
  const setterSyn = gameConfig.format === '2v2' ? getSetterSynergyInfo(state.setterAssistCard) : { type: 'none' };
  const liberoSyn = gameConfig.format === '2v2' ? getLiberoSynergyInfo(state.liberoAssistCard) : { type: 'none' };

  let formulaText = '';
  let headline = '';
  let detail = '';
  let sfxType = 'card';

  // 1. 觸網犯規 (原ボーク Balk)
  if (pCard.category === 'balk') {
    headline = '⚠️ 攔網觸網犯規（ネットタッチ）！';
    if (code === 0) {
      state.b1 = true;
      detail = '無標記（◇0）時防守方觸網犯規，進攻方免費站上 ①一傳到位區！';
    } else {
      const runs = advanceAllRunnersOneBase();
      detail = `場上有戰術標記時觸網犯規，所有標記推進 1 格${runs ? `（攻下 ${runs} 分）` : ''}！`;
    }
    sfxType = 'hit';
    finishPitchResolution(formulaText, headline, detail, sfxType);
    return;
  }

  // 2. 假跳牽制 (原牽制球)
  if (pCard.category === 'pickoff') {
    if (bCard.category === 'steal' || bCard.category === 'hitrun') {
      if (code === 0) {
        headline = '🏐 假跳牽制 × 奇襲空轉';
        detail = '場上無戰術標記，雙方卡牌棄置，重新選牌對決。';
      } else {
        state.outs += 1;
        removeLeadRunner();
        headline = '💥 奇襲被識破出局！（先頭標記アウト）';
        detail = '進攻方發動時間差／同步進攻，遭攔網手眼神與假跳完全識破，最前位標記出局！';
        sfxType = 'out';
      }
    } else {
      headline = '🔄 攔網手假跳牽制！';
      detail = '防守卡與進攻卡皆棄置，雙方從剩餘手牌重新選擇對決。';
    }
    finishPitchResolution(formulaText, headline, detail, sfxType);
    return;
  }

  // 3. 進攻方：觀察空檔軟吊 (原見送り)
  if (bCard.category === 'take') {
    if (pCard.category === 'strike') {
      state.outs += 1;
      headline = '⚡ 網前吊球被直接壓死！（見逃し三振）';
      detail = `防守方貼網攔截「${pCard.title}」，軟吊球過網即被攔網手單掌壓回場內出局！`;
      sfxType = 'out';
    } else {
      const runs = applyWalk();
      headline = '✨ 空檔軟吊落地！（四球推進）';
      detail = `看穿對手後排退守，輕巧將球吊入網前無人區，推進標記上 ①號位${runs ? '（滿場擠回 1 分！）' : ''}！`;
      sfxType = 'hit';
    }
    finishPitchResolution(formulaText, headline, detail, sfxType);
    return;
  }

  // 4. 進攻方：背後時間差偷襲 (原盗塁)
  if (bCard.category === 'steal') {
    if ([3, 6, 7].includes(code) && isFifthCard) {
      headline = '🛡️ 時間差特別規則（無效棄牌）';
      detail = '於 ◇3/◇6/◇7 局面打出最後 1 張時間差偷襲卡，依規則雙方卡牌視為無效棄牌！';
      finishPitchResolution(formulaText, headline, detail, 'card');
      return;
    }
    if (liberoSyn.type === 'alert_guard' && code > 0) {
      state.outs += 1;
      removeLeadRunner();
      headline = '🧤 2v2 自由球員警戒識破時間差！';
      detail = '雙打自由球員提前指揮防線，直接抓到時間差跑動的最前位標記出局！';
      finishPitchResolution('2v2 自由球員警戒加成', headline, detail, 'out');
      return;
    }
    if (pCard.category === 'strike') {
      state.outs += 1;
      sfxType = 'out';
      if (code === 0) {
        headline = '⚡ 吊球被壓死出局！（◇0 時間差視同軟吊）';
        detail = '無標記時打出時間差卡等同觀察軟吊，遭貼網攔截出局！';
      } else {
        advanceExistingRunnersSteal();
        headline = '💨 時間差掩護推進成功 ＆ 誘餌出局！';
        detail = state.outs >= 3
          ? '累計第 3 次失誤出局，換發球權攻守交換！'
          : '第一波誘餌雖被封阻（+1失誤），但場上戰術標記成功推進 1 格！';
      }
    } else {
      if (code === 2) {
        state.outs += 1;
        state.b2 = false;
        state.b1 = true;
        headline = '😮 軟吊上①號位 ＋ ②號位跑動失誤出局！';
        detail = '依規則 ◇2 時退守配時間差：打者推進上①號位，但原②號位標記配球失誤出局！';
        sfxType = 'out';
      } else {
        const runs = applyWalk();
        headline = '✨ 空檔推進成功！（四球）';
        detail = `防守方後排退守，時間差輕吊落入空檔推進標記${runs ? '（擠回 1 分）' : ''}！`;
        sfxType = 'hit';
      }
    }
    finishPitchResolution(formulaText, headline, detail, sfxType);
    return;
  }

  // 5. 進攻方：舉球員二次吊球奇襲 (原バント)
  if (bCard.category === 'bunt') {
    if (pCard.category === 'ball') {
      if ([0, 1, 2, 4].includes(code)) {
        applyWalk();
        headline = '✨ 二次吊球落入空檔！（保送推進）';
        detail = '防守方後排退守（◇0/◇1/◇2/◇4），舉球員順勢輕推空檔成功推進！';
        sfxType = 'hit';
      } else if ([3, 5, 6].includes(code)) {
        state.outs += 2;
        state.b3 = false;
        headline = '💥 強迫取分奇襲失敗雙殺！（Wプレイ）';
        detail = '防守方退守識破二次吊球！主攻與③號位誘餌同時失去節奏形成雙殺出局！';
        sfxType = 'out';
      } else if (code === 7) {
        applyWalk();
        headline = '🎉 全員同步二次吊球擠回 1 分！';
        detail = '◇7 滿場態勢下看穿退守，二次吊球直接奪下寶貴的 1 分！';
        sfxType = 'homerun';
      }
      finishPitchResolution(formulaText, headline, detail, sfxType);
      return;
    } else {
      const prod = pCard.val * 1;
      formulaText = `${pCard.pitchType === 'straight' ? '快攻攔網' : '長攻攔網'} ${pCard.val} × 二次吊球 1 ＝ ${prod}`;
      if (code === 0) {
        if (prod === 5) {
          state.b1 = true;
          headline = '🐾 奇襲擦網落地安打！（判定 5）';
          detail = '無標記時二次吊球擦網落入前場，成功站上 ①號位！';
          sfxType = 'hit';
        } else {
          state.outs += 1;
          headline = '🏐 二次吊球被救起反擊出局';
          detail = `乘積為 ${prod}，無標記時除 5 以外皆為二次吊球出局。`;
          sfxType = 'out';
        }
      } else if ([1, 2, 4].includes(code)) {
        if (prod === 2 || prod === 3) {
          state.outs += 1;
          if (state.outs < 3) {
            if (code === 1) { state.b1 = false; state.b2 = true; }
            else if (code === 2) { state.b2 = false; state.b3 = true; }
            else if (code === 4) { state.b1 = false; state.b2 = true; state.b3 = true; }
          }
          headline = '👏 二傳掩護推進成功！（走者進塁）';
          detail = `乘積為 ${prod}，雖消耗 1 次出局，但成功將場上標記推進至下一區！`;
          sfxType = 'hit';
        } else if (prod === 5) {
          applySingle(true);
          headline = '🔥 二次吊球變擦網安打！（判定 5）';
          detail = '吊在絕佳死角落地，所有戰術標記安全推進！';
          sfxType = 'hit';
        } else {
          state.outs += 1;
          headline = '💥 二次吊球被攔回出局';
          detail = `乘積為 ${prod}，吊球遭防守方化解出局。`;
          sfxType = 'out';
        }
      } else {
        if (prod === 2 || prod === 3) {
          state.outs += 1;
          if (state.outs < 3) {
            addRuns(1);
            state.b3 = state.b2;
            state.b2 = state.b1;
            state.b1 = false;
            headline = '🎉 網前強迫取分成功！（スクイズ得点）';
            detail = `乘積為 ${prod}！利用③號位誘餌掩護，二次吊球落地奪下 1 分！`;
            sfxType = 'homerun';
          } else {
            headline = '🏐 累計第三失誤換邊';
            detail = '已滿三失誤出局，本球得分不算。';
            sfxType = 'out';
          }
        } else if (prod === 5) {
          applySingle(true);
          headline = '🎉 強迫取分擦網安打！（得 1 分）';
          detail = '二次吊球幸運擦網落地！得 1 分且全隊繼續進攻！';
          sfxType = 'homerun';
        } else if (prod === 6) {
          state.outs += 2;
          removeLeadRunner();
          headline = '💥 正面攔回雙殺！（Wプレイ）';
          detail = '二次吊球遭編號 6 正面攔回，形成雙殺守備！';
          sfxType = 'out';
        } else {
          state.outs += 1;
          headline = '💥 強迫取分失敗出局';
          detail = `乘積為 ${prod}，奇襲失敗出局。`;
          sfxType = 'out';
        }
      }
      finishPitchResolution(formulaText, headline, detail, sfxType);
      return;
    }
  }

  // 6. 進攻方：全員同步多點進攻 (原ヒットエンドラン)
  if (bCard.category === 'hitrun') {
    if (pCard.category === 'ball') {
      headline = '✋ 攔網觸球重打！（ファール・重新選牌）';
      detail = '退守配同步進攻：扣球擦過指尖彈出界外被救回，雙方卡牌棄置重選！';
      finishPitchResolution(formulaText, headline, detail, 'card');
      return;
    } else {
      const prod = pCard.val * 2;
      formulaText = `${pCard.pitchType === 'straight' ? '快攻攔網' : '長攻攔網'} ${pCard.val} × 同步進攻 2 ＝ ${prod}`;
      if (prod === 2) {
        state.outs += 1;
        if (state.outs < 3 && code > 0) {
          const runs = advanceAllRunnersOneBase();
          headline = '🏃 同步掩護強行推進！';
          detail = `同步進攻效果發動！雖被自由球員救起（+1失誤），但標記成功推進${runs ? '並得 1 分' : ''}！`;
          sfxType = 'hit';
        } else {
          headline = '🏐 被自由球員救起反擊出局';
          detail = '扣球被救起反擊出局。';
          sfxType = 'out';
        }
        finishPitchResolution(formulaText, headline, detail, sfxType);
        return;
      } else if (prod === 6) {
        if (code > 0) {
          state.outs += 2;
          removeLeadRunner();
          headline = '💥 正面攔回雙殺！（Wプレイ）';
          detail = '同步進攻撞上編號 6 正面攔網，兩名攻擊手同時被封鎖形成雙殺！';
        } else {
          state.outs += 1;
          headline = '🏐 正面攔回出局';
          detail = '扣球被正面攔回出局。';
        }
        finishPitchResolution(formulaText, headline, detail, 'out');
        return;
      } else {
        resolveProductTable(prod, formulaText, true, setterSyn, liberoSyn);
        return;
      }
    }
  }

  // 7. 進攻方：強攻扣殺 (原打つ)
  if (bCard.category === 'swing') {
    if (pCard.category === 'ball') {
      // 檢查 2v2 舉球員是否提供「視野掩護 (feint_cover)」
      if (setterSyn.type === 'feint_cover') {
        const runs = applyWalk();
        formulaText = '2v2 舉球員視野掩護發動！';
        headline = '✨ 2v2 舉球視野掩護！強扣改吊空檔推進！';
        detail = `防守方原本設下「${pCard.title}」引誘出界，但舉球員提前提醒改吊空檔，成功推進標記${runs ? '（擠回 1 分）' : ''}！`;
        finishPitchResolution(formulaText, headline, detail, 'hit');
        return;
      }
      state.outs += 1;
      headline = '🌪️ 扣球出界失誤！（空振り三振）';
      detail = `防守方採用「${pCard.title}」臨時收手退守，主攻手全力猛扣直接飛出底線失誤出局！`;
      finishPitchResolution(formulaText, headline, detail, 'out');
      return;
    } else {
      // 計算 2v2 攔網手與舉球員的數值修正
      let effPitchVal = pCard.val;
      let bonusNotes = [];

      if (liberoSyn.type === 'double_block' && liberoSyn.pitchType === pCard.pitchType && effPitchVal > 1) {
        effPitchVal -= 1;
        bonusNotes.push('雙人攔網-1');
      }

      let mult = pCard.pitchType === 'straight' ? bCard.sMult : bCard.bMult;
      if (mult > 0) {
        if (setterSyn.type === 'open_boost' && pCard.pitchType === 'breaking' && mult < 6) {
          mult += 1;
          bonusNotes.push('高吊托球+1');
        } else if (setterSyn.type === 'tactic_boost' && mult < 6) {
          mult += 1;
          bonusNotes.push('奇襲托球+1');
        }
      }

      if (effPitchVal === 0 && mult === 0) {
        const runs = applyWalk();
        formulaText = `長攻攔網 0 × 扣殺 0 ＝ [0×0] 空網推進`;
        headline = '[0×0]：攔網手完全猜錯邊！（推進 1 格）';
        detail = `雙方數值皆為 0（[0×0] 特殊判定），攔網手被騙開，進攻方輕鬆推進上 ①號位${runs ? '（擠回 1 分）' : ''}！`;
        finishPitchResolution(formulaText, headline, detail, 'hit');
        return;
      }

      const prod = effPitchVal * mult;
      const noteStr = bonusNotes.length ? `（${bonusNotes.join('・')}）` : '';
      formulaText = `${pCard.pitchType === 'straight' ? '快攻攔網' : '長攻攔網'} ${effPitchVal} × 扣殺 ${mult} ＝ ${prod} ${noteStr}`;
      resolveProductTable(prod, formulaText, false, setterSyn, liberoSyn);
      return;
    }
  }
}

function resolveProductTable(prod, formulaText, isHitAndRun, setterSyn = { type: 'none' }, liberoSyn = { type: 'none' }) {
  const outcome = PRODUCT_TABLE[prod] || PRODUCT_TABLE[0];
  const code = getRunnerCodeIndex(state.b1, state.b2, state.b3);
  let headline = `${outcome.badge}｜${outcome.name}`;
  let detail = '';
  let sfxType = 'card';

  switch (outcome.type) {
    case 'out':
      state.outs += 1;
      detail = '乘積為 0，扣球被網前鐵壁直接攔死（ドシャット）！';
      sfxType = 'out';
      break;

    case 'foul':
      detail = '攔網觸球（ワンタッチ）後被保護救起！本球維持原態勢繼續下一張牌對決！';
      sfxType = 'card';
      break;

    case 'if_fly':
    case 'liner':
      state.outs += 1;
      detail = `進攻方遭遇「${outcome.name}」，場上戰術標記無法推進。`;
      sfxType = 'out';
      break;

    case 'ground2':
    case 'ground3': {
      if (code === 5 && state.outs === 0) {
        const defenseSpecies = state.isTop ? 'dog' : 'cat';
        if (gameConfig.mode === '1p' && gameConfig.playerTeam !== defenseSpecies) {
          state.outs = 1;
          setBasesByCode(4);
          headline = `${outcome.badge}｜AI 防守選擇封鎖第 3 區抓出局！`;
          detail = '無失誤且①③就位（◇5），AI 防守方選擇死守網前封殺③號位，形成一失誤①②就位（◇4）！';
          finishPitchResolution(formulaText, headline, detail, 'out');
          return;
        } else {
          state.phase = 'DEFENSE_CHOICE';
          state.rally = {
            formula: formulaText,
            headline: '救起扣球，防守方可選擇反擊策略',
            detail: '①、③號位就位，目前沒有失誤。'
          };
          renderAll();
          return;
        }
      }

      if (state.outs === 2) {
        state.outs = 3;
        detail = '兩失誤後扣球被自由球員救起反擊，形成第三失誤換邊！';
        sfxType = 'out';
        break;
      }

      if (code === 0) {
        state.outs += 1;
        detail = '扣球被後排精彩救起並組織反擊，進攻方 +1 失誤。';
      } else if (code === 1) {
        state.outs += 2;
        setBasesByCode(0);
        headline = `${outcome.badge}｜連續封鎖雙殺！（Wプレイ）`;
        detail = '①號位有人時扣球被救起，防守方迅速反擊形成雙殺守備！';
      } else if (code === 2) {
        state.outs += 1;
        if (outcome.type === 'ground2') {
          setBasesByCode(3);
          detail = '自由球員救起！主攻雖出局，但②號位戰術標記趁勢推進上③號位（◇3）！';
        } else {
          detail = '前排接起反擊！主攻出局，②號位標記無法推進（維持◇2）。';
        }
      } else if (code === 3) {
        state.outs += 1;
        detail = '扣球被救起，③號位誘餌凍結，進攻方 +1 失誤。';
      } else if (code === 4) {
        if (state.outs === 0) {
          state.outs = 2;
          setBasesByCode(3);
          headline = `${outcome.badge}｜連續封鎖雙殺（Wプレイ）！`;
          detail = '無失誤①②就位時扣球被救起，形成雙殺！原②號位標記推進上③號位（二失誤 ◇3）。';
        } else {
          state.outs = 3;
          headline = `${outcome.badge}｜雙殺守備結束半局！`;
          detail = '一失誤①②就位時扣球被反擊，雙殺形成三失誤換邊！';
        }
      } else if (code === 5) {
        state.outs = 3;
        headline = `${outcome.badge}｜雙殺守備結束半局！`;
        detail = '一失誤①③就位時扣球被反擊，雙殺形成三失誤換邊！';
      } else if (code === 6) {
        state.outs += 1;
        detail = '扣球被救起，②③號位標記凍結，進攻方 +1 失誤。';
      } else if (code === 7) {
        if (state.outs === 0) {
          state.outs = 2;
          setBasesByCode(6);
          headline = `${outcome.badge}｜滿場雙殺守備（二失誤 ◇6）！`;
          detail = '無失誤滿場時扣球被救起反擊，封殺形成雙殺，變為二失誤②③就位（◇6）！';
        } else {
          state.outs = 3;
          headline = `${outcome.badge}｜滿場雙殺結束半局！`;
          detail = '一失誤滿場時扣球被反擊，雙殺形成三失誤換邊！';
        }
      }
      sfxType = 'out';
      break;
    }

    case 'cf_fly': {
      state.outs += 1;
      sfxType = 'out';
      if (state.outs < 3 && [3, 5, 6, 7].includes(code)) {
        addRuns(1);
        if (code === 3) setBasesByCode(0);
        else if (code === 5) setBasesByCode(1);
        else if (code === 6) setBasesByCode(2);
        else if (code === 7) setBasesByCode(4);
        headline = '9：打手出界挑戰成功！（ブロックアウト得点）';
        detail = '③號位快攻誘餌掩護下，高打點平推球擦過攔網指尖出界，成功攻下 1 分！';
        sfxType = 'homerun';
      } else {
        detail = '高打點平推球被後排穩穩接起出局。';
      }
      break;
    }

    case 'rf_deep_fly': {
      state.outs += 1;
      sfxType = 'out';
      if (state.outs < 3) {
        if (code === 2) {
          setBasesByCode(3);
          detail = '深遠邊線擦手球，②號位標記趁勢推進上③號位（◇3）！';
        } else if (code === 3) {
          addRuns(1);
          setBasesByCode(0);
          headline = '16：深遠打手出界得分！（得 1 分）';
          detail = '③號位標記藉深遠擦手球成功攻下 1 分！';
          sfxType = 'homerun';
        } else if (code === 4) {
          setBasesByCode(5);
          detail = '深遠邊線擦手球，②號位推進上③號位，變成①③就位（◇5）！';
        } else if (code === 5) {
          addRuns(1);
          setBasesByCode(1);
          headline = '16：深遠打手出界得分！（得 1 分）';
          detail = '③號位標記得分，維持①號位就位（◇1）！';
          sfxType = 'homerun';
        } else if (code === 6) {
          addRuns(1);
          setBasesByCode(3);
          headline = '16：深遠打手出界！（得 1 分＋②上③）';
          detail = '③號位得分、②號位也同步推進上③號位（◇3）！';
          sfxType = 'homerun';
        } else if (code === 7) {
          addRuns(1);
          setBasesByCode(5);
          headline = '16：滿場深遠打手出界！（得 1 分）';
          detail = '③號位得分、②號位推進上③，變成①③就位（◇5）！';
          sfxType = 'homerun';
        } else {
          detail = '深遠邊線高飛球被救起出局。';
        }
      } else {
        detail = '深遠高飛球被救起，形成三失誤換邊！';
      }
      break;
    }

    case 'infield_hit': {
      // 檢查 2v2 自由球員「完美飛撲 Dig」是否沒收擦網球(5)
      if (liberoSyn.type === 'dig_wall') {
        state.outs += 1;
        headline = '🧤 2v2 自由球員神級飛撲救起擦網球！';
        detail = '原本會落地的幸運擦網球（⑤），被後排自由球員單手貼地飛撲救起反擊出局！';
        sfxType = 'out';
        break;
      }
      const extra = setterSyn.type === 'quick_boost';
      const runs = extra ? applyOutfieldSingle(true) : applySingle(true);
      detail = `幸運擦網球落地${extra ? '（2v2 速攻托球額外推進！）' : ''}！戰術標記推進${runs ? `，攻下 ${runs} 分` : ''}！`;
      sfxType = runs ? 'homerun' : 'hit';
      break;
    }

    case 'of_single': {
      const extraAdvance = isHitAndRun || state.outs === 2 || setterSyn.type === 'quick_boost';
      const runs = applyOutfieldSingle(extraAdvance);
      detail = `${setterSyn.type === 'quick_boost' ? '⚡ 2v2 速攻托球聯手加成！' : ''}乾淨俐落突破攔網${runs ? `，攻下 ${runs} 分` : ''}！`;
      sfxType = runs ? 'homerun' : 'hit';
      break;
    }

    case 'double': {
      const runs = applyDouble(false);
      detail = `壓線強勁扣殺！一口氣推進 2 格至②號位${runs ? `，打回 ${runs} 分` : ''}！`;
      sfxType = runs ? 'homerun' : 'hit';
      break;
    }

    case 'deep_double': {
      const runs = applyDouble(true);
      detail = `撕裂防線的爆裂斜線扣殺！場上所有標記（含①號位）全部得分（+${runs}分）！`;
      sfxType = 'homerun';
      break;
    }

    case 'triple': {
      let runs = (state.b1 ? 1 : 0) + (state.b2 ? 1 : 0) + (state.b3 ? 1 : 0);
      addRuns(runs);
      setBasesByCode(3);
      detail = `超越攔網指尖的後排飛翔重扣（バックアタック）！清光標記${runs ? `得 ${runs} 分` : ''}並直上③號位！`;
      sfxType = 'homerun';
      break;
    }

    case 'homerun': {
      let runs = 1 + (state.b1 ? 1 : 0) + (state.b2 ? 1 : 0) + (state.b3 ? 1 : 0);
      addRuns(runs);
      setBasesByCode(0);
      detail = `排球重重釘在地板彈上看台！這是一記連拿 ${runs} 分的必殺王牌扣殺！！！`;
      sfxType = 'homerun';
      break;
    }
  }

  finishPitchResolution(formulaText, headline, detail, sfxType);
}

function resolveDefenseChoice(choice) {
  if (state.phase !== 'DEFENSE_CHOICE' || !['dp', 'home'].includes(choice)) return;
  const formulaText = state.rally.formula;
  if (choice === 'dp') {
    state.outs = 2;
    addRuns(1);
    setBasesByCode(0);
    finishPitchResolution(
      formulaText,
      '✌ 防守選擇抓雙殺（對手得 1 分）',
      '防守方連續封鎖抓下雙殺（2失誤 ◇0），但對手趁隙吊球攻下 1 分！',
      'hit'
    );
  } else {
    state.outs = 1;
    setBasesByCode(4);
    finishPitchResolution(
      formulaText,
      '🛡️ 防守選擇死守第 3 區（0 失分）',
      '防守方死守網前封殺③號位誘餌！形成一失誤①、②號位就位（◇4）！',
      'out'
    );
  }
}

function applyWalk() {
  let runs = 0;
  if (state.b1 && state.b2 && state.b3) {
    runs = 1;
    addRuns(1);
  } else if (state.b1 && state.b2) {
    state.b3 = true;
  } else if (state.b1) {
    state.b2 = true;
  }
  state.b1 = true;
  return runs;
}

function advanceAllRunnersOneBase() {
  let runs = 0;
  if (state.b3) { runs += 1; addRuns(1); }
  state.b3 = state.b2;
  state.b2 = state.b1;
  state.b1 = false;
  return runs;
}

function advanceExistingRunnersSteal() {
  const code = getRunnerCodeIndex(state.b1, state.b2, state.b3);
  if (code === 1) setBasesByCode(2);
  else if (code === 2) setBasesByCode(3);
  else if (code === 4) setBasesByCode(6);
  else if (code === 5) setBasesByCode(6);
}

function removeLeadRunner() {
  if (state.b3) state.b3 = false;
  else if (state.b2) state.b2 = false;
  else if (state.b1) state.b1 = false;
}

function applySingle(infieldOnly) {
  let runs = 0;
  if (state.b3) runs += 1;
  if (!infieldOnly && state.outs === 2 && state.b2) {
    runs += 1;
    state.b3 = state.b1;
    state.b2 = false;
    state.b1 = true;
  } else {
    state.b3 = state.b2;
    state.b2 = state.b1;
    state.b1 = true;
  }
  addRuns(runs);
  return runs;
}

function applyOutfieldSingle(extraAdvance) {
  let runs = 0;
  if (state.b3) runs += 1;
  if (extraAdvance) {
    if (state.b2) runs += 1;
    state.b3 = state.b1;
    state.b2 = false;
    state.b1 = true;
  } else {
    state.b3 = state.b2;
    state.b2 = state.b1;
    state.b1 = true;
  }
  addRuns(runs);
  return runs;
}

function applyDouble(scoreFromFirst) {
  let runs = 0;
  if (state.b3) runs += 1;
  if (state.b2) runs += 1;
  if (state.b1) {
    if (scoreFromFirst || state.outs === 2) {
      runs += 1;
      state.b3 = false;
    } else {
      state.b3 = true;
    }
  } else {
    state.b3 = false;
  }
  state.b2 = true;
  state.b1 = false;
  addRuns(runs);
  return runs;
}

function finishPitchResolution(formulaText, headline, detail, sfxType) {
  playSfx(sfxType);
  state.rally = { formula: formulaText || '', headline, detail };
  state.phase = 'REVEAL';

  const awayTotal = getTotalScore('away');
  const homeTotal = getTotalScore('home');
  if (!state.isTop && state.inning >= state.maxInnings && homeTotal > awayTotal) {
    state.phase = 'GAME_OVER';
  } else if (state.outs >= 3) {
    state.phase = 'INNING_END';
  }
  renderAll();
}

function handleNextAction() {
  if (state.phase === 'GAME_OVER') {
    showGameOverModal();
  } else if (state.phase === 'INNING_END') {
    advanceHalfInning();
  } else if (state.phase === 'REVEAL') {
    prepareNextPitch();
  }
}

function advanceHalfInning() {
  const awayTotal = getTotalScore('away');
  const homeTotal = getTotalScore('home');

  if (state.isTop) {
    if (state.inning >= state.maxInnings && homeTotal > awayTotal) {
      showGameOverModal();
      return;
    }
    state.isTop = false;

    initHalfInning();
  } else {
    if (state.inning >= state.maxInnings) {
      showGameOverModal();
      return;
    }
    state.inning += 1;
    state.isTop = true;

    initHalfInning();
  }
}

function getTotalScore(side) {
  return state.scores[side].reduce((a, b) => a + b, 0);
}

function showGameOverModal() {
  const away = getTotalScore('away');
  const home = getTotalScore('home');
  const tied = away === home && !resultFinal;
  const dialog = document.getElementById('setup-modal');
  const title = document.getElementById('setup-modal-title');
  const winner = away > home ? '肉球喵高校' : '柴犬汪高校';

  state.phase = 'GAME_OVER';
  resultFinal = !tied;
  title.textContent = away === home ? (tied ? '雙方平手' : '握手言和') : winner + '獲勝！';
  document.getElementById('setup-modal-subtitle').textContent =
    '第 ' + state.inning + ' 局結束 · 肉球喵 ' + away + '：' + home + ' 柴犬汪';
  document.getElementById('tie-breaker-actions').classList.toggle('hidden', !tied);
  document.getElementById('extra-btn').textContent = '進行第 ' + (state.inning + 1) + ' 局';
  document.getElementById('start-btn').textContent = '再打一場';
  document.getElementById('resume-btn').classList.add('hidden');
  if (away !== home) playSfx('homerun');
  if (!dialog.open) dialog.showModal();
}

function startExtraInning() {
  if (state.phase !== 'GAME_OVER' || resultFinal || getTotalScore('away') !== getTotalScore('home')) return;
  document.getElementById('setup-modal').close();
  state.maxInnings += 1;
  state.inning += 1;
  state.scores.away.push(0);
  state.scores.home.push(0);
  state.isTop = true;
  initHalfInning();
}

function declareDraw() {
  if (state.phase !== 'GAME_OVER' || resultFinal || getTotalScore('away') !== getTotalScore('home')) return;
  resultFinal = true;
  document.getElementById('tie-breaker-actions').classList.add('hidden');
  document.getElementById('setup-modal-title').textContent = '握手言和';
}

function unlockHandView() {
  state.shieldLocked = false;
  renderAll();
}

const TEAM_NAMES = { cat: '肉球喵高校', dog: '柴犬汪高校' };
const SELECTION = {
  SELECT_LIBERO: { defense: true, role: '自由球員', prompt: '選一張協防卡' },
  SELECT_PITCHER: { defense: true, role: '攔網手', prompt: '選一張攔網卡' },
  SELECT_SETTER: { defense: false, role: '舉球員', prompt: '選一張配球卡' },
  SELECT_BATTER: { defense: false, role: '主攻手', prompt: '選一張進攻卡' }
};

const CARD_TAGS = {
  swing: '扣球', take: '軟吊', bunt: '二次吊球', steal: '時間差', hitrun: '同步進攻',
  ball: '退守', pickoff: '假跳牽制', balk: '觸網犯規'
};

const SUPPORT_EFFECTS = {
  quick_boost: '速攻托球 · 指定突破球多推進 1 格',
  open_boost: '高吊修正 · 長攻倍率 +1（上限 ×6）',
  feint_cover: '視野掩護 · 遇退守陷阱改為推進',
  tactic_boost: '奇襲掩護 · 快攻、長攻倍率各 +1',
  dig_wall: '完美飛撲 · 救起判定為 5 的擦網球',
  double_block: '雙人攔網 · 同向攔網數值 −1',
  alert_guard: '後場警戒 · 識破時間差偷襲'
};

const ATHLETE_POSES = {
  spike: { tilt: -12, arms: 'M34 58Q27 48 27 32 M63 59Q76 45 83 28', paws: [[27,32],[83,28]], legs: 'M42 74l-13 15-15-3m42-11 12 11 17-4', ball: [92,19] },
  block: { tilt: 0, arms: 'M34 60Q22 49 20 23 M64 60Q75 48 78 23', paws: [[20,23],[78,23]], legs: 'M42 75l-4 15-9 3m27-18 4 15 9 3' },
  set: { tilt: -4, arms: 'M34 59Q20 39 34 20 M63 59Q77 38 66 20', paws: [[34,20],[66,20]], legs: 'M41 75l-6 13-12 4m33-17 7 14 9 3', ball: [50,12] },
  dig: { tilt: 10, arms: 'M34 59Q25 67 15 67 M63 59Q44 70 20 70', paws: [[15,67],[20,70]], legs: 'M41 75L29 87H16m42-12 17 10 15 1', ball: [10,49] }
};

function getChibiSvg(species, action) {
  const cat = species === 'cat';
  const { tilt, arms, paws, legs, ball } = ATHLETE_POSES[action];
  const fur = cat ? '#79798d' : '#d8914e';
  const muzzle = cat ? '#fff0e8' : '#fff0cf';
  const jersey = cat ? '#fa6547' : '#3363d8';
  const outline = '#27324c';
  const ears = cat
    ? 'M28 39l-1-18 17 9m13 0 16-9-2 19'
    : 'M27 40q-2-20 4-22l16 13m8 0 16-13q6 2 3 22';
  const marks = cat
    ? '<path d="M29 43l8 3m-9 4 8 1m34-8-8 3m9 4-8 1" fill="none" stroke="#4b4b66" stroke-width="2"/>'
    : '<path d="M35 37q6-5 10 0m11 0q5-5 10 0" fill="none" stroke="#fff0cf" stroke-width="3"/>';
  const pawCircles = paws.map(([x,y]) => '<circle cx="' + x + '" cy="' + y + '" r="5.2" fill="' + muzzle + '" stroke="' + outline + '" stroke-width="2"/>').join('');
  const volleyball = ball ? '<g transform="translate(' + ball.join(' ') + ')"><circle r="8" fill="#fff5dc" stroke="#384b78" stroke-width="1.6"/><path d="M-7 1q8 2 9-7M0 3q4 1 6 3M-3 2q1 1 2 5" fill="none" stroke="#5372b9" stroke-width="1.4"/></g>' : '';

  return '<svg viewBox="0 0 100 100" aria-hidden="true" focusable="false">' +
    '<g stroke-linecap="round" stroke-linejoin="round">' +
    '<ellipse cx="51" cy="93" rx="25" ry="3" fill="#22365322"/>' +
    '<path d="M60 71q17 4 19-8t10-8" fill="none" stroke="' + outline + '" stroke-width="10"/>' +
    '<path d="M60 71q17 4 19-8t10-8" fill="none" stroke="' + fur + '" stroke-width="6"/>' +
    '<path d="' + legs + '" fill="none" stroke="' + outline + '" stroke-width="10"/>' +
    '<path d="' + legs + '" fill="none" stroke="#e9effd" stroke-width="5"/>' +
    '<path d="' + arms + '" fill="none" stroke="' + outline + '" stroke-width="11"/>' +
    '<path d="' + arms + '" fill="none" stroke="' + fur + '" stroke-width="7"/>' +
    '<path d="M37 55h23l9 20q-19 8-38 0z" fill="' + jersey + '" stroke="' + outline + '" stroke-width="2.3"/>' +
    '<path d="M36 66l-2 7m28-7 3 7" fill="none" stroke="#fff" stroke-width="2.5"/>' +
    '<path d="M46 66h8v6l-4 4-4-4z" fill="#fff9e9"/>' +
    '<g transform="rotate(' + tilt + ' 50 46)"><path d="' + ears + '" fill="' + fur + '" stroke="' + outline + '" stroke-width="2.4"/>' +
    '<path d="M28 44q0-14 22-14t23 15q2 18-23 18T28 44" fill="' + fur + '" stroke="' + outline + '" stroke-width="2.4"/>' +
    '<path d="M31 52q8-8 19-3 10-5 20 3-5 10-20 10-15 0-19-10" fill="' + muzzle + '"/>' + marks +
    '<path d="M39 42l6 2m11 0 6-2" fill="none" stroke="' + outline + '" stroke-width="2.3"/>' +
    '<ellipse cx="42" cy="47" rx="2" ry="2.7" fill="' + outline + '"/><ellipse cx="59" cy="47" rx="2" ry="2.7" fill="' + outline + '"/>' +
    '<path d="M48 51h5l-2.5 3z" fill="' + outline + '"/><path d="M47 56q3.5 3 7 0" fill="none" stroke="' + outline + '" stroke-width="1.4"/></g>' +
    pawCircles + volleyball + '</g></svg>';
}

function cardMarkup(card, team, action, options = {}) {
  const { index, restricted, support } = options;
  const selectable = index !== undefined;
  const tag = card.category === 'strike'
    ? (card.pitchType === 'straight' ? '快攻攔網' : '長攻攔網')
    : CARD_TAGS[card.category];
  const stats = card.category === 'swing'
    ? '快攻 ×' + card.sMult + '　長攻 ×' + card.bMult
    : card.val !== undefined ? '攔網值 ' + card.val : '';
  const effect = restricted ? '此站位僅剩最後一張時可出'
    : support || (card.category === 'swing' ? '依攔網路線套用對應倍率' : card.desc);
  const content = '<span class="card-art">' + getChibiSvg(team, action) + '<span class="card-label">' + tag + '</span></span>' +
    '<span class="card-copy"><strong>' + card.title + '</strong>' +
    (stats && !support ? '<span class="card-stats">' + stats + '</span>' : '') +
    '<span class="card-effect' + (restricted ? ' card-lock' : '') + '">' + effect + '</span></span>';

  return selectable
    ? '<button type="button" class="card ' + team + '" data-card="' + index + '"' + (restricted ? ' disabled' : '') + '>' + content + '</button>'
    : '<div class="card ' + team + '">' + content + '</div>';
}

function renderScoreboard() {
  document.getElementById('score-away-total').textContent = getTotalScore('away');
  document.getElementById('score-home-total').textContent = getTotalScore('home');
  document.getElementById('away-role').textContent = state.isTop ? '進攻' : '防守';
  document.getElementById('home-role').textContent = state.isTop ? '防守' : '進攻';
  document.getElementById('inning-badge').textContent = '第 ' + state.inning + ' 局' + (state.isTop ? '上半' : '下半');
  document.getElementById('header-mode-pill').textContent = gameConfig.format + (gameConfig.mode === '1p' ? ' · 單人' : ' · 同機');

  const row = (values, waiting) => values.map((score, index) =>
    '<td>' + (index + 1 > state.inning || (waiting && index + 1 === state.inning) ? '—' : score) + '</td>').join('');
  document.getElementById('score-table').innerHTML =
    '<thead><tr><th scope="col">隊伍</th>' +
    state.scores.away.map((_, index) => '<th scope="col">' + (index + 1) + '</th>').join('') +
    '</tr></thead><tbody><tr><th scope="row">肉球喵</th>' + row(state.scores.away, false) +
    '</tr><tr><th scope="row">柴犬汪</th>' + row(state.scores.home, state.isTop) + '</tr></tbody>';
}

function renderCourt(offense, defense, isDoubles, code) {
  const position = RUNNER_STATE_INFO[code];
  document.getElementById('runner-code-badge').textContent = position.label;
  document.getElementById('rule-hint-body').textContent = position.hint;
  document.getElementById('out-count').textContent = Math.min(state.outs, 3) + '／3 失誤';
  document.getElementById('pitcher-deck-count').textContent = state.pitcherDeck.length;
  document.getElementById('batter-deck-count').textContent = state.batterDeck.length;
  [state.b1, state.b2, state.b3].forEach((active, index) => {
    document.getElementById('runner-' + (index + 1) + 'b').classList.toggle('occupied', active);
  });

  for (const [role, team, action, visible] of [
    ['blocker', defense, 'block', true],
    ['spiker', offense, 'spike', true],
    ['libero', defense, 'dig', isDoubles],
    ['setter', offense, 'set', isDoubles]
  ]) {
    const avatar = document.getElementById('field-' + role + '-avatar');
    avatar.classList.toggle('hidden', !visible);
    if (visible && avatar.dataset.team !== team) {
      avatar.innerHTML = getChibiSvg(team, action);
      avatar.dataset.team = team;
    }
  }
}

function renderSynergy(revealed, offense, defense) {
  const isSingle = gameConfig.mode === '1p';
  const hint = (card, show, describe) => card ? (show ? SUPPORT_EFFECTS[describe(card).type] : '已蓋牌') : '待選牌';
  const showDefense = revealed || (!state.shieldLocked && state.phase === 'SELECT_PITCHER') || (isSingle && gameConfig.playerTeam === defense);
  const showOffense = revealed || (!state.shieldLocked && state.phase === 'SELECT_BATTER') || (isSingle && gameConfig.playerTeam === offense);
  document.getElementById('def-synergy-text').textContent = hint(state.liberoAssistCard, showDefense, getLiberoSynergyInfo);
  document.getElementById('off-synergy-text').textContent = hint(state.setterAssistCard, showOffense, getSetterSynergyInfo);
}

function renderAll() {
  const offense = state.isTop ? 'cat' : 'dog';
  const defense = state.isTop ? 'dog' : 'cat';
  const isDoubles = gameConfig.format === '2v2';
  const code = getRunnerCodeIndex(state.b1, state.b2, state.b3);
  const selection = SELECTION[state.phase];
  const choice = state.phase === 'DEFENSE_CHOICE';
  const locked = Boolean(selection && state.shieldLocked);
  const selecting = Boolean(selection && !locked);
  const revealed = !selection && Boolean(state.selectedPitcherCard && state.selectedBatterCard);
  const team = selection && !selection.defense ? offense : defense;
  const hand = selection && !selection.defense ? state.batterHand : state.pitcherHand;

  renderScoreboard();
  renderCourt(offense, defense, isDoubles, code);

  document.getElementById('active-hand-badge').textContent = selection
    ? TEAM_NAMES[team] + ' · ' + selection.role : choice ? TEAM_NAMES[defense] + ' · 防守' : '本球結果';
  document.getElementById('turn-instruction').textContent = locked ? '交給' + TEAM_NAMES[team]
    : selection ? selection.prompt : choice ? '選擇防守策略' : '雙方開牌';
  document.getElementById('shield-title').textContent = '請由' + TEAM_NAMES[team] + '的' + (selection?.role || '球員') + '接手。';
  document.getElementById('pass-play-shield').classList.toggle('hidden', !locked);
  const handCounter = document.getElementById('hand-round-info');
  handCounter.classList.toggle('hidden', !selecting);
  handCounter.textContent = hand.length + ' 張手牌';
  const replenish = document.getElementById('deck-replenish-hint');
  replenish.classList.toggle('hidden', !selecting);
  replenish.textContent = '雙方手牌用完後，各補 ' + getHandSize() + ' 張。';

  const handContainer = document.getElementById('hand-cards-container');
  handContainer.classList.toggle('hidden', !selecting);
  handContainer.style.setProperty('--hand-columns', getHandSize());
  if (selecting) {
    const isLibero = state.phase === 'SELECT_LIBERO';
    const isSetter = state.phase === 'SELECT_SETTER';
    handContainer.innerHTML = hand.map((card, index) => {
      const support = isLibero ? getLiberoSynergyInfo(card) : isSetter ? getSetterSynergyInfo(card) : null;
      let action = selection.defense ? (card.category === 'ball' ? 'dig' : 'block') : (['swing', 'hitrun'].includes(card.category) ? 'spike' : 'set');
      if (isLibero) action = 'dig';
      if (isSetter) action = 'set';
      return cardMarkup(card, team, action, {
        index,
        restricted: state.phase === 'SELECT_BATTER' && isBatterCardRestricted(card, hand, code),
        support: support ? SUPPORT_EFFECTS[support.type] : ''
      });
    }).join('');
  } else {
    handContainer.replaceChildren();
  }

  document.getElementById('synergy-status-bar').classList.toggle('hidden', !isDoubles || locked);
  if (isDoubles) renderSynergy(revealed, offense, defense);

  document.getElementById('reveal').classList.toggle('hidden', !revealed);
  const formula = document.getElementById('formula-box');
  if (!revealed) formula.open = false;
  if (revealed) {
    const block = state.selectedPitcherCard;
    const attack = state.selectedBatterCard;
    document.getElementById('slot-pitcher-card').innerHTML = cardMarkup(block, defense, block.category === 'ball' ? 'dig' : 'block');
    document.getElementById('slot-batter-card').innerHTML = cardMarkup(attack, offense, ['swing', 'hitrun'].includes(attack.category) ? 'spike' : 'set');
    document.getElementById('result-banner').textContent = state.rally.headline;
    document.getElementById('live-commentary').textContent = state.rally.detail;
    document.getElementById('formula-text').textContent = state.rally.formula;
    formula.classList.toggle('hidden', !state.rally.formula);
  }

  document.getElementById('defense-choice-panel').classList.toggle('hidden', !choice);
  const next = document.getElementById('next-step-btn');
  next.classList.toggle('hidden', !revealed || choice);
  const endingInning = state.phase === 'INNING_END' && state.inning >= state.maxInnings &&
    (!state.isTop || getTotalScore('home') > getTotalScore('away'));
  next.textContent = state.phase === 'GAME_OVER' || endingInning ? '查看賽果'
    : state.phase === 'INNING_END' ? '交換攻守' : '下一球';
}

function focusTurn() {
  if (document.getElementById('setup-modal').open) return;
  if (state.shieldLocked) {
    document.getElementById('unlock-btn').focus();
  } else {
    document.getElementById('turn-instruction').focus();
  }
}

function initInterface() {
  const setup = document.getElementById('setup-modal');
  const rules = document.getElementById('ref-modal');
  const form = document.getElementById('setup-form');

  form.addEventListener('change', updateTeamOptions);
  form.addEventListener('submit', event => {
    event.preventDefault();
    for (const name of Object.keys(gameConfig)) gameConfig[name] = form.elements[name].value;
    startNewGame();
    focusTurn();
  });
  setup.addEventListener('cancel', event => {
    if (!hasStarted || state.phase === 'GAME_OVER') event.preventDefault();
  });
  document.getElementById('resume-btn').addEventListener('click', () => setup.close());
  document.getElementById('setup-btn').addEventListener('click', openSetupModal);
  document.getElementById('sound-btn').addEventListener('click', toggleSound);
  document.getElementById('rules-btn').addEventListener('click', () => rules.showModal());
  document.getElementById('close-rules-btn').addEventListener('click', () => rules.close());
  document.getElementById('extra-btn').addEventListener('click', () => {
    startExtraInning();
    focusTurn();
  });
  document.getElementById('draw-btn').addEventListener('click', () => {
    declareDraw();
    document.getElementById('start-btn').focus();
  });
  document.getElementById('unlock-btn').addEventListener('click', () => {
    unlockHandView();
    focusTurn();
  });
  document.getElementById('hand-cards-container').addEventListener('click', event => {
    const card = event.target.closest('button[data-card]');
    if (!card || card.disabled) return;
    onSelectHandCard(Number(card.dataset.card));
    focusTurn();
  });
  document.getElementById('defense-choice-panel').addEventListener('click', event => {
    const choice = event.target.closest('button[data-defense]');
    if (!choice) return;
    resolveDefenseChoice(choice.dataset.defense);
    focusTurn();
  });
  document.getElementById('next-step-btn').addEventListener('click', () => {
    handleNextAction();
    focusTurn();
  });

  document.getElementById('product-reference').innerHTML = Object.entries(PRODUCT_TABLE).map(([number, entry]) =>
    '<li><strong>' + number + '</strong> · ' + entry.name + '</li>').join('');
  document.getElementById('position-reference').innerHTML = RUNNER_STATE_INFO.map(entry =>
    '<li><strong>' + entry.label + '</strong> · ' + entry.hint + '</li>').join('');
  openSetupModal();
}

initInterface();
