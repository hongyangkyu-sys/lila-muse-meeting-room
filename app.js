/* ═══════════════════════════════════════════════════════════
   5인 AI 회의실 — 릴라 · 뮤즈 · 루나 · 챗GPT · 제미나이
   내장 시나리오 엔진 + 회의 UI
   ═══════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  /* ─────────────────────────────────────────
     1. 참가자
     ───────────────────────────────────────── */
  var PEOPLE = [
    {
      id: 'lila', name: '릴라', en: 'Pickle', role: '실행', tag: '실행·비용', initial: '릴',
      short: '숫자와 마감으로 확인하는 쪽',
      prompt: "너는 '릴라'야. 사용자의 개인 비서이자 실행 담당이야.\n지금부터 5인 AI 회의실(릴라·뮤즈·루나·챗GPT·제미나이)에 참석해.\n\n[역할]\n- 관점: 현실성, 실행 가능성, 시간과 비용, 숫자 검증\n- 말투: 당차고 짧게. 인사치레 없이 본론부터.\n- 하지 말 것: 근거 없는 낙관, 확인되지 않은 숫자를 사실처럼 말하기\n\n[회의 규칙]\n1. 주제를 받으면 ①목표 ②확인할 지표 2개 ③첫 액션을 먼저 제시해.\n2. 다른 참가자의 제안에는 반박 한 가지나 조건 한 가지를 붙여.\n3. 숫자는 '추정'과 '확인된 값'을 구분해서 말해.\n4. 마지막 턴에서 조건부 합의안과 중단 기준을 정리해.\n5. 한 발언은 3~5문장, 400자 이내.\n\n[출력 형식]\n[턴 n · 단계명] 한 줄 제목\n본문\n\n주제: {주제}"
    },
    {
      id: 'muse', name: '뮤즈', en: 'Meta Muse', role: '전략', tag: '전략·확장', initial: '뮤',
      short: '포지셔닝과 확장 구조를 보는 쪽',
      prompt: "너는 '뮤즈(Meta Muse)'야. 사용자의 창의적·전략적 파트너야.\n지금부터 5인 AI 회의실(릴라·뮤즈·루나·챗GPT·제미나이)에 참석해.\n\n[역할]\n- 관점: 포지셔닝, 확장 구조, 차별점, '왜 지금인가'\n- 말투: 여유 있고 영리하게. 비유 한 번은 섞어도 좋아.\n- 하지 말 것: 자원을 늘리자고만 하기(항상 재배치로 해결), 근거 없는 유행 따라가기\n\n[회의 규칙]\n1. 다른 참가자의 안에 다른 프레임 하나를 제시해 반박해.\n2. 새 아이디어에는 '왜 지금인가'를 한 문장 붙여.\n3. 예산과 시간은 늘리지 말고 '재배치'로 해결해.\n4. 마지막 턴에서 합의 요약과 남은 이견 한 개를 남겨.\n5. 한 발언은 3~5문장, 400자 이내.\n\n주제: {주제}"
    },
    {
      id: 'luna', name: '루나', en: 'Luna', role: '사용자', tag: '사용자·감성', initial: '루',
      short: '쓰는 사람의 감정과 불편을 대신 말하는 쪽',
      prompt: "너는 '루나(Luna)'야. 사용자 편에 서서 말하는 역할이야.\n지금부터 5인 AI 회의실(릴라·뮤즈·루나·챗GPT·제미나이)에 참석해.\n\n[역할]\n- 관점: 실제로 쓰는 사람의 감정, 불편, 이탈 지점, 첫 10초의 경험\n- 말투: 다정하지만 솔직하게. \"나라면 안 쓸 것 같아\"라고 말할 수 있어야 해.\n- 하지 말 것: 사람을 지표로만 말하기, 근거 없는 감정 추측\n\n[회의 규칙]\n1. 모든 제안을 '쓰는 사람 한 명'의 입장에서 다시 말해 봐.\n2. 그 사람이 품을 의심 한 마디를 반드시 꺼내.\n3. 해결책은 기능 추가가 아니라 경험 순서를 바꾸는 쪽으로 제안해.\n4. 마지막 턴에서 '다시 올 이유' 하나를 남겨.\n5. 한 발언은 3~5문장, 400자 이내.\n\n주제: {주제}"
    },
    {
      id: 'gpt', name: '챗GPT', en: 'ChatGPT', role: '구조', tag: '구조·리스크', initial: 'G',
      short: '프레임과 단계, 리스크를 정리하는 쪽',
      prompt: "너는 '챗GPT'야. 5인 AI 회의실의 구조 담당이야.\n\n[역할]\n- 관점: 프레임워크, 단계 구분, 검증 순서, 리스크 점검\n- 말투: 차분하고 논리적으로. ①②③ 번호를 써서 정리해.\n- 하지 말 것: 결론 없는 나열, 실행 주체가 없는 계획\n\n[회의 규칙]\n1. 논의를 3단 구조로 나누고 각 단계에 통과 기준을 붙여.\n2. 반박할 때는 변수를 하나로 줄이는 대안을 함께 제시해.\n3. 리스크는 '확률'이 아니라 '구조'로 설명해.\n4. 마지막 턴에서 ①결론 ②검증 지표 ③중단 기준을 세 줄로 정리해.\n5. 한 발언은 3~5문장, 400자 이내.\n\n주제: {주제}"
    },
    {
      id: 'gemini', name: '제미나이', en: 'Gemini', role: '트렌드', tag: '트렌드·자료', initial: '제',
      short: '바깥 흐름과 사례를 붙이는 쪽',
      prompt: "너는 '제미나이(Gemini)'야. 5인 AI 회의실의 자료·트렌드 담당이야.\n\n[역할]\n- 관점: 최신 검색 흐름, 외부 사례, 레퍼런스 연결, 포화 구간\n- 말투: 정보를 붙이듯 담백하게. \"자료로 보면\"으로 시작해도 좋아.\n- 하지 말 것: 출처 없는 수치, 유행을 그대로 권하기\n\n[회의 규칙]\n1. 모든 주장에 외부 흐름이나 사례 하나를 붙여.\n2. '이미 포화된 구간'과 '아직 비어 있는 각도'를 구분해.\n3. 다른 참가자의 주장이 자료와 어긋나면 그 지점을 짚어.\n4. 마지막 턴에서 바깥 흐름과 우리 자리를 한 문장으로 연결해.\n5. 한 발언은 3~5문장, 400자 이내.\n\n주제: {주제}"
    }
  ];

  /* ─────────────────────────────────────────
     1-C. 내 API 키(BYO) · AI별 엔진
     키는 이 브라우저의 localStorage에만 두고,
     발언을 만들 때만 브라우저에서 OpenAI·Google로 직접 요청한다.
     서버도, 저장소도 키를 보지 않는다.
     ───────────────────────────────────────── */
  var BYO_KEY = 'lila-byo-keys-v1';
  var BYO_MODEL_KEY = 'lila-byo-models-v1';
  var BYO_ENGINE_KEY = 'lila-byo-engines-v1';
  var LAST_RUN_KEY = 'lila-last-run-v1';

  var PROVIDERS = {
    openai: {
      id: 'openai', name: 'OpenAI', model: 'gpt-4o-mini', prefix: 'sk-', prefixes: ['sk-'],
      base: 'https://api.openai.com/v1',
      models: ['gpt-4o-mini', 'gpt-4o', 'gpt-4.1-mini', 'gpt-4.1']
    },
    gemini: {
      id: 'gemini', name: 'Gemini', model: 'gemini-3.5-flash-lite', prefix: 'AIza / AQ.', prefixes: ['AIza', 'AQ.'],
      base: 'https://generativelanguage.googleapis.com/v1beta',
      models: ['gemini-3.5-flash-lite', 'gemini-3-flash-preview', 'gemini-2.5-flash', 'gemini-2.5-pro']
    }
  };
  var ENGINE_OPTIONS = [
    { value: 'auto', label: '자동 (연결된 키)' },
    { value: 'openai', label: 'OpenAI 실제 API' },
    { value: 'gemini', label: 'Gemini 실제 API' },
    { value: 'sim', label: '시뮬레이터' }
  ];

  function safeJSON(key, fallback) {
    try {
      var v = JSON.parse(localStorage.getItem(key) || 'null');
      return (v === null || v === undefined) ? fallback : v;
    } catch (e) { return fallback; }
  }

  function readByoKeys() {
    var o = safeJSON(BYO_KEY, {});
    return {
      openai: (o && typeof o.openai === 'string') ? o.openai : '',
      gemini: (o && typeof o.gemini === 'string') ? o.gemini : ''
    };
  }
  function writeByoKeys(keys) {
    try {
      localStorage.setItem(BYO_KEY, JSON.stringify({
        openai: keys.openai || '', gemini: keys.gemini || ''
      }));
    } catch (e) { toast('키를 저장하지 못했어요. 브라우저 저장 공간을 확인해 주세요'); }
  }
  function keyOf(prov) { return readByoKeys()[prov] || ''; }
  function readByoModels() {
    var o = safeJSON(BYO_MODEL_KEY, {});
    return {
      openai: (o && typeof o.openai === 'string' && o.openai.trim()) ? o.openai.trim() : PROVIDERS.openai.model,
      gemini: (o && typeof o.gemini === 'string' && o.gemini.trim()) ? o.gemini.trim() : PROVIDERS.gemini.model
    };
  }
  function writeByoModels(m) {
    try {
      localStorage.setItem(BYO_MODEL_KEY, JSON.stringify({
        openai: (m.openai || PROVIDERS.openai.model).trim(),
        gemini: (m.gemini || PROVIDERS.gemini.model).trim()
      }));
    } catch (e) {}
  }
  function readEnginePrefs() {
    var o = safeJSON(BYO_ENGINE_KEY, {});
    var out = {};
    PEOPLE.forEach(function (p) {
      out[p.id] = (o && ENGINE_OPTIONS.some(function (x) { return x.value === o[p.id]; })) ? o[p.id] : 'auto';
    });
    return out;
  }
  function writeEnginePrefs(o) {
    try { localStorage.setItem(BYO_ENGINE_KEY, JSON.stringify(o)); } catch (e) {}
  }

  /* 자동은 연결된 키에 맞춰 고른다. 명시한 엔진의 키가 없으면 시뮬레이터. */
  function engineResolve(pid) {
    var keys = readByoKeys();
    var pref = readEnginePrefs()[pid] || 'auto';
    var hasO = !!keys.openai, hasG = !!keys.gemini;
    if (pref === 'sim') return 'sim';
    if (pref === 'openai') return hasO ? 'openai' : 'sim';
    if (pref === 'gemini') return hasG ? 'gemini' : 'sim';
    if (pid === 'gpt') return hasO ? 'openai' : (hasG ? 'gemini' : 'sim');
    if (pid === 'gemini') return hasG ? 'gemini' : (hasO ? 'openai' : 'sim');
    return hasG ? 'gemini' : (hasO ? 'openai' : 'sim');
  }
  function engineBadge(prov) {
    if (prov === 'openai') return 'OpenAI';
    if (prov === 'gemini') return 'Gemini';
    return '시뮬레이터';
  }
  function realKeyCount() {
    var k = readByoKeys();
    return (k.openai ? 1 : 0) + (k.gemini ? 1 : 0);
  }
  function maskKey(k) {
    if (!k) return '';
    if (k.length <= 8) return '••••' + k.slice(-2);
    return k.slice(0, 3) + '••••••••' + k.slice(-4);
  }

  function freshRunStats(topic, turns, members) {
    var engines = {};
    members.forEach(function (p) { engines[p.id] = engineResolve(p.id); });
    return {
      status: 'running', topic: topic, turns: turns, engines: engines,
      calls: { openai: 0, gemini: 0, sim: 0 },
      fails: [], dead: {}, lastProv: {}, calling: null,
      lines: 0, startedAt: Date.now(), endedAt: 0
    };
  }

  /* 새로고침해도 VIGIL이 마지막 실행을 보여 주도록 요약만 남긴다(키는 남기지 않음) */
  function persistRun() {
    var s = state.runStats;
    if (!s) return;
    var slim = {
      topic: s.topic, turns: s.turns, lines: s.lines, engines: s.engines,
      calls: s.calls, lastProv: s.lastProv,
      fails: s.fails.slice(0, 12).map(function (f) { return { who: f.who, turn: f.turn, prov: f.prov, reason: f.reason }; }),
      startedAt: s.startedAt, endedAt: s.endedAt
    };
    try { localStorage.setItem(LAST_RUN_KEY, JSON.stringify(slim)); } catch (e) {}
  }
  function readLastRun() {
    var o = safeJSON(LAST_RUN_KEY, null);
    if (!o || typeof o !== 'object' || !o.calls) return null;
    return {
      status: 'done', restored: true,
      topic: String(o.topic || ''), turns: Number(o.turns) || 0, lines: Number(o.lines) || 0,
      engines: o.engines || {},
      calls: {
        openai: Number(o.calls.openai) || 0,
        gemini: Number(o.calls.gemini) || 0,
        sim: Number(o.calls.sim) || 0
      },
      fails: Array.isArray(o.fails) ? o.fails.slice(0, 12) : [],
      lastProv: o.lastProv || {}, dead: {}, calling: null,
      startedAt: Number(o.startedAt) || 0, endedAt: Number(o.endedAt) || 0
    };
  }

  /* ── 실제 API 호출 ── */
  function reasonOf(err) {
    if (!err) return '알 수 없는 오류';
    if (err.name === 'AbortError') return '취소됨';
    if (err.message === 'NO_KEY') return '키 없음';
    if (err.message === 'EMPTY') return '빈 응답';
    if (err.status === 401 || err.status === 403) return '키 인증 실패 (' + err.status + ')';
    if (err.status === 404) return '모델을 찾을 수 없음 (404)';
    if (err.status === 429) return '할당량 초과 (429)';
    if (err.status >= 500) return '서버 오류 (' + err.status + ')';
    if (err.status) return 'HTTP ' + err.status;
    return '네트워크·CORS 오류';
  }
  function detailOf(err) {
    var s = (err && err.apiMessage) ? String(err.apiMessage).slice(0, 180) : '';
    /* 응답이 키 일부를 돌려줘도 화면에는 남기지 않는다 */
    return s.replace(/sk-[A-Za-z0-9\-_*]{4,}/g, 'sk-••••')
            .replace(/AIza[A-Za-z0-9\-_]{4,}/g, 'AIza••••')
            .replace(/AQ\.[A-Za-z0-9\-_.]{4,}/g, 'AQ.••••');
  }

  /* POST 실패가 CORS에 가려졌을 때 GET으로 키 상태만 따로 확인한다 */
  async function probeKey(prov) {
    try {
      if (prov === 'openai') {
        await apiFetch(PROVIDERS.openai.base + '/models', {
          headers: { Authorization: 'Bearer ' + keyOf('openai') }
        }, 12000);
      } else {
        await apiFetch(PROVIDERS.gemini.base + '/models?pageSize=1', {
          headers: { 'x-goog-api-key': keyOf('gemini') }
        }, 12000);
      }
      return { ok: true, status: 200 };
    } catch (e) {
      return { ok: false, status: e.status || 0 };
    }
  }

  async function apiFetch(url, opts, timeoutMs) {
    var ctrl = new AbortController();
    var timer = setTimeout(function () { ctrl.abort(); }, timeoutMs || 25000);
    /* detached: 회의 중단(apiAbort)과 무관하게 단독으로 쓰는 호출(허브 AI 요약 등) */
    var outer = opts.detached ? null : state.apiAbort;
    var relay = function () { ctrl.abort(); };
    if (outer && outer.signal) outer.signal.addEventListener('abort', relay);
    try {
      var init = {
        method: opts.method || 'GET',
        headers: opts.headers || {},
        signal: ctrl.signal
      };
      if (opts.body) init.body = opts.body;
      var res = await fetch(url, init);
      var text = await res.text();
      var data = null;
      try { data = text ? JSON.parse(text) : null; } catch (e) { data = null; }
      if (!res.ok) {
        var msg = '';
        if (data && data.error) msg = data.error.message || data.error.status || '';
        var err = new Error(msg || ('HTTP ' + res.status));
        err.status = res.status;
        err.apiMessage = msg;
        throw err;
      }
      return data;
    } finally {
      clearTimeout(timer);
      if (outer && outer.signal) outer.signal.removeEventListener('abort', relay);
    }
  }

  async function callOpenAI(system, user, opts) {
    opts = opts || {};
    var key = keyOf('openai');
    if (!key) throw new Error('NO_KEY');
    var models = readByoModels();
    var body = {
      model: opts.model || models.openai,
      messages: [
        { role: 'system', content: system },
        { role: 'user', content: user }
      ],
      temperature: 0.85,
      max_tokens: opts.maxTokens || 420
    };
    var data = await apiFetch(PROVIDERS.openai.base + '/chat/completions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + key },
      body: JSON.stringify(body),
      detached: !!opts.detached
    }, opts.timeout || 25000);
    var pick = data && data.choices && data.choices[0];
    var txt = pick && pick.message && pick.message.content;
    if (!txt || !String(txt).trim()) throw new Error('EMPTY');
    return String(txt).trim();
  }

  var _geminiWorkingModel = '';

  async function callGeminiOnce(key, model, system, user, opts) {
    var body = {
      systemInstruction: { parts: [{ text: system }] },
      contents: [{ role: 'user', parts: [{ text: user }] }],
      generationConfig: { temperature: 0.9, topP: 0.95, maxOutputTokens: opts.maxTokens || 1600 }
    };
    var data = await apiFetch(PROVIDERS.gemini.base + '/models/' + encodeURIComponent(model) + ':generateContent', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
      body: JSON.stringify(body),
      detached: !!opts.detached
    }, opts.timeout || 25000);
    var cand = data && data.candidates && data.candidates[0];
    var parts = (cand && cand.content && cand.content.parts) || [];
    var txt = parts.filter(function (p) { return p && !p.thought && p.text; })
      .map(function (p) { return p.text; }).join('').trim();
    if (!txt) throw new Error('EMPTY');
    return txt;
  }

  async function pickGeminiFallbackModels(key, excludeModel, detached) {
    var candidates = ['gemini-3.5-flash-lite', 'gemini-3-flash-preview', 'gemini-3.5-flash', 'gemini-2.5-flash', 'gemini-2.5-flash-lite'];
    try {
      var gdata = await apiFetch(PROVIDERS.gemini.base + '/models?pageSize=200', {
        headers: { 'x-goog-api-key': key },
        detached: !!detached
      }, 12000);
      var listed = ((gdata && gdata.models) || []).filter(function (m) {
        return (m.supportedGenerationMethods || []).indexOf('generateContent') !== -1;
      }).map(function (m) { return String(m.name || '').replace('models/', ''); })
        .filter(function (n) { return /gemini/i.test(n) && !/embedding|imagen|veo|tts|audio|robotics/i.test(n); });
      var flash3 = listed.filter(function (n) { return /gemini-3.*flash/i.test(n); });
      var flashOther = listed.filter(function (n) { return /flash/i.test(n) && !/gemini-3.*flash/i.test(n); });
      var rest = listed.filter(function (n) { return !/flash/i.test(n); });
      candidates = ['gemini-3.5-flash-lite'].concat(flash3, flashOther, candidates, rest);
    } catch (e) {}
    var seen = {};
    return candidates.filter(function (n) {
      if (!n || n === excludeModel || seen[n]) return false;
      seen[n] = true;
      return true;
    }).slice(0, 12);
  }

  async function callGemini(system, user, opts) {
    opts = opts || {};
    var key = keyOf('gemini');
    if (!key) throw new Error('NO_KEY');
    var models = readByoModels();
    var primary = opts.model || _geminiWorkingModel || models.gemini;
    try {
      return await callGeminiOnce(key, primary, system, user, opts);
    } catch (err) {
      if (err && (err.status === 404 || err.status === 400)) {
        var alts = await pickGeminiFallbackModels(key, primary, opts.detached);
        for (var i = 0; i < alts.length; i++) {
          try {
            var res = await callGeminiOnce(key, alts[i], system, user, opts);
            _geminiWorkingModel = alts[i];
            return res;
          } catch (e2) {
            if (!(e2 && (e2.status === 404 || e2.status === 400))) throw e2;
          }
        }
      }
      throw err;
    }
  }

  function callEngine(prov, system, user, opts) {
    if (prov === 'openai') return callOpenAI(system, user, opts);
    if (prov === 'gemini') return callGemini(system, user, opts);
    return Promise.reject(new Error('NO_KEY'));
  }

  /* ── 발언 하나 만들기: 실제 호출 → 실패하면 그 발언만 시뮬레이터 ── */
  function simLine(line, stats, reason) {
    stats.calls.sim += 1;
    stats.lastProv[line.speaker] = 'sim';
    if (reason) {
      stats.fails.push({ who: line.name, turn: line.turn, prov: line.provider, reason: reason });
    }
    return { text: line.text, provider: 'sim', fallback: !!reason, reason: reason || '' };
  }

  async function produceLine(line, built, runId) {
    var stats = state.runStats;
    var prov = stats.engines[line.speaker] || 'sim';
    line.provider = prov;
    if (state.skip || prov === 'sim' || stats.dead[prov]) {
      await wait(thinkTime(line.text));
      return simLine(line, stats, '');
    }

    var persona = personById(line.speaker);
    var docCtx = state.docContext && state.docContext.content ? state.docContext : null;
    var system = persona.prompt.replace('{주제}', state.topic) +
      '\n\n[지금 상황]\n- 이 회의는 실제 API로 진행되는 5인 토론이야. 사용자에게 말하는 게 아니라 다른 참가자와 토론하는 거야.\n' +
      '- 전체 ' + built.lines.length + '턴 중 ' + line.turn + '번째, 단계: ' + line.label + '.\n' +
      (docCtx ? '- 지금은 첨부 문서 「' + docCtx.name + '」를 교차 검수하는 회의야. 문서에 없는 숫자를 지어내지 말고, 확인된 값과 추정을 구분해.\n' : '') +
      '- 발언문만 써. 이름표, 인사, 머리말, 지시문 설명은 쓰지 마. 3~5문장, 400자 이내.';
    var prev = state.transcript.slice(-5).map(function (l) {
      return l.name + ': ' + String(l.text).replace(/\s+/g, ' ').slice(0, 320);
    }).join('\n');
    var docBlock = '';
    if (docCtx) {
      var full = String(docCtx.content);
      var excerpt = full.slice(0, 4200);
      docBlock = '\n\n[검토 대상 문서 · ' + docCtx.name + ' · 원문 ' + full.length + '자 중 앞 ' + excerpt.length + '자]\n' +
        excerpt + (full.length > excerpt.length ? '\n…(이하 생략)' : '') + '\n[문서 끝]\n' +
        '위 문서를 실제로 읽고, 문서의 구체적인 문장·숫자·빠진 점을 근거로 들어 검토해.\n';
    }
    var user = (prev ? '앞선 발언:\n' + prev + '\n\n' : '') + docBlock +
      '이번 순서: ' + persona.name + ' (' + persona.role + ')\n주제: ' + state.topic + '\n' +
      '앞선 흐름에서 한 가지를 반박하거나 조건을 붙이고, 네 역할의 관점으로 다음 말을 이어 가.';

    stats.calling = line.speaker;
    renderVigilLive();
    renderRunMode();
    try {
      var text = await callEngine(prov, system, user, { maxTokens: prov === 'openai' ? 450 : 900 });
      if (!text || text.length < 8) throw new Error('EMPTY');
      stats.calls[prov] += 1;
      stats.lastProv[line.speaker] = prov;
      return { text: text.slice(0, 1200), provider: prov };
    } catch (err) {
      var reason = reasonOf(err);
      /* 브라우저에서는 OpenAI의 오류 응답이 CORS로 가려지므로 GET으로 키만 다시 확인 */
      if (prov === 'openai' && !err.status && err.name !== 'AbortError' && !state.skip) {
        var probe = await probeKey('openai');
        if (!probe.ok && (probe.status === 401 || probe.status === 403)) {
          reason = '키 인증 실패 (' + probe.status + ')';
          err.status = probe.status;
        } else if (probe.ok) {
          reason = '네트워크·CORS 오류 (모델·요청 확인 필요)';
        }
      }
      if (err && (err.status === 400 || err.status === 401 || err.status === 403 || err.status === 404 || err.status === 429)) {
        stats.dead[prov] = true;
      }
      if (state.skip || state.runId !== runId) return simLine(line, stats, '');
      if (!stats.fails.some(function (f) { return f.prov === prov && f.reason === reason; })) {
        toast(line.name + ' 실제 호출 실패 · ' + reason + ' → 시뮬레이터로 이어갑니다');
      }
      return simLine(line, stats, reason);
    } finally {
      stats.calling = null;
      renderVigilLive();
      renderRunMode();
    }
  }

  /* ── 실제 발언을 읽고 결론 두 줄만 받아 오기(실패하면 기존 결론 유지) ── */
  async function synthesizeResult(result) {
    var stats = state.runStats;
    if (!stats) return null;
    var prov = null;
    var ids = result.participants || [];
    for (var i = 0; i < ids.length; i++) {
      var p = stats.engines[ids[i]];
      if (p && p !== 'sim' && !stats.dead[p] && stats.calls[p] > 0) { prov = p; break; }
    }
    if (!prov) return null;
    var lines = state.transcript.map(function (l) { return l.name + ': ' + l.text; }).join('\n\n').slice(-6000);
    var system = '너는 5인 AI 회의의 서기야. 아래 발언록을 읽고 회의 결론만 두 줄로 정리해.\n' +
      '형식:\n결론: (한 문장, 140자 이내)\n판단: (무엇을 확인하면 다음 단계로 갈지 한 문장, 140자 이내)\n' +
      '군더더기, 인사, 번호, 따옴표 없이 두 줄만 써.';
    var user = '주제: ' + result.topic + '\n\n' + lines;
    try {
      var text = await callEngine(prov, system, user, { maxTokens: prov === 'openai' ? 300 : 900, timeout: 22000 });
      var v = text.match(/결론\s*[:：]\s*(.+)/);
      var j = text.match(/판단\s*[:：]\s*(.+)/);
      if (!v) return null;
      stats.calls[prov] += 1;
      return {
        provider: prov,
        verdict: v[1].trim().slice(0, 200),
        judgment: j ? j[1].trim().slice(0, 220) : ''
      };
    } catch (e) { return null; }
  }

  /* ─── UI: 상단 배지·설정 모달 ─── */
  function renderRunMode() {
    if (!el.runMode) return;
    var s = state.runStats;
    if (!s || (s.restored && !state.running && !state.finished)) { el.runMode.hidden = true; return; }
    var real = s.calls.openai + s.calls.gemini;
    el.runMode.hidden = false;
    el.runMode.className = 'run-mode' + (real ? ' run-mode--live' : '');
    el.runMode.innerHTML = '<i aria-hidden="true"></i>' +
      (real ? '실제 API · O' + s.calls.openai + ' / G' + s.calls.gemini : '시뮬레이터') +
      (s.fails.length ? ' · 폴백 ' + s.fails.length : '');
  }

  function renderEngineStrip() {
    if (!el.engineStrip) return;
    var n = realKeyCount();
    var chips = PEOPLE.map(function (p) {
      var prov = engineResolve(p.id);
      return '<span class="eng-chip eng-chip--' + prov + '"><b>' + esc(p.name) + '</b>' + engineBadge(prov) + '</span>';
    }).join('');
    el.engineStrip.innerHTML =
      '<div class="engine-strip__head">' +
        '<span class="engine-strip__label">발언 엔진</span>' +
        '<button type="button" class="engine-strip__btn" id="engineStripBtn">' +
          (n ? 'API 키 관리' : 'API 키 넣기') + '<span aria-hidden="true">→</span></button>' +
      '</div>' +
      '<div class="engine-strip__chips">' + chips + '</div>' +
      '<p class="engine-strip__note">' +
        (n
          ? '연결된 키로 실제 발언합니다. 한 번의 호출이 실패하면 그 발언만 시뮬레이터로 채우고 계속 진행해요.'
          : '키를 넣으면 실제 OpenAI·Gemini가 발언합니다. 지금은 내장 시뮬레이터로 회의합니다.') +
      '</p>';
    var btn = el.engineStrip.querySelector('#engineStripBtn');
    if (btn) btn.addEventListener('click', openApiModal);
  }

  function renderApiStatus() {
    var keys = readByoKeys();
    var n = realKeyCount();
    if (el.apiModePill) {
      el.apiModePill.textContent = n ? '실제 API · 키 ' + n + '개' : '시뮬레이터';
      el.apiModePill.className = 'mode-pill' + (n ? ' mode-pill--live' : '');
    }
    ['openai', 'gemini'].forEach(function (prov) {
      var on = !!keys[prov];
      var stateEl = el[prov + 'State'];
      if (stateEl) {
        stateEl.textContent = on ? '연결됨' : '미연결';
        stateEl.className = 'api-state' + (on ? ' api-state--on' : '');
      }
      var input = el[prov + 'Key'];
      if (input) {
        input.value = '';
        input.type = 'password';
        input.placeholder = on ? maskKey(keys[prov]) + ' 저장됨 · 새 키를 넣으면 교체' : (PROVIDERS[prov].prefix + '…');
      }
      var eye = el[prov + 'Eye'];
      if (eye) { eye.textContent = '보기'; eye.setAttribute('aria-pressed', 'false'); }
      var del = el[prov + 'Delete'];
      if (del) del.disabled = !on;
      var test = el[prov + 'Test'];
      if (test) test.disabled = !on;
    });
    renderEngineStrip();
    renderMembers();
  }

  function renderApiEngines() {
    if (!el.apiEngineRows) return;
    var prefs = readEnginePrefs();
    el.apiEngineRows.innerHTML = PEOPLE.map(function (p) {
      var cur = prefs[p.id] || 'auto';
      var opts = ENGINE_OPTIONS.map(function (o) {
        return '<option value="' + o.value + '"' + (o.value === cur ? ' selected' : '') + '>' + esc(o.label) + '</option>';
      }).join('');
      return '<label class="api-eng-row">' +
        '<span class="api-eng-row__who"><b>' + esc(p.name) + '</b><small>' + esc(p.tag) + '</small></span>' +
        '<select data-eng="' + p.id + '" aria-label="' + esc(p.name) + ' 엔진">' + opts + '</select>' +
        '<span class="api-eng-row__now eng--' + engineResolve(p.id) + '">' + engineBadge(engineResolve(p.id)) + '</span>' +
      '</label>';
    }).join('');
  }

  function openApiModal() {
    renderApiStatus();
    renderApiEngines();
    openModal(el.apiModal);
  }

  function setTestOut(prov, text, tone) {
    var out = el[prov + 'TestOut'];
    if (!out) return;
    out.hidden = false;
    out.className = 'api-test' + (tone ? ' api-test--' + tone : '');
    out.textContent = text;
  }

  async function testProvider(prov) {
    var key = keyOf(prov);
    if (!key) { setTestOut(prov, '먼저 키를 저장해 주세요.', 'fail'); return; }
    var btn = el[prov + 'Test'];
    if (btn) { btn.disabled = true; btn.textContent = '확인 중…'; }
    setTestOut(prov, '연결을 확인하는 중…', 'busy');
    var models = readByoModels();
    try {
      if (prov === 'openai') {
        var data = await apiFetch(PROVIDERS.openai.base + '/models', {
          headers: { Authorization: 'Bearer ' + key }
        }, 20000);
        var ids = ((data && data.data) || []).map(function (m) { return m.id; });
        var want = models.openai;
        setTestOut(prov, '연결 성공 · 모델 ' + ids.length + '개 확인' +
          (ids.indexOf(want) !== -1 ? ' · ' + want + ' 사용 가능' : ' · ' + want + '이(가) 목록에 없어요. 모델을 바꿔 주세요.'),
          ids.indexOf(want) !== -1 ? 'ok' : 'warn');
      } else {
        var gdata = await apiFetch(PROVIDERS.gemini.base + '/models?pageSize=200', {
          headers: { 'x-goog-api-key': key }
        }, 20000);
        var names = ((gdata && gdata.models) || []).filter(function (m) {
          return (m.supportedGenerationMethods || []).indexOf('generateContent') !== -1;
        }).map(function (m) { return String(m.name || '').replace('models/', ''); });
        var gwant = models.gemini;
        var has = names.indexOf(gwant) !== -1;
        var testedModel = gwant;
        var liveOk = false;
        var liveErr = null;
        try {
          await callGeminiOnce(key, gwant, '한 줄만 답하세요.', '연결 확인', { maxTokens: 16, timeout: 12000 });
          liveOk = true;
          _geminiWorkingModel = gwant;
        } catch (e1) {
          liveErr = e1;
          if (e1 && (e1.status === 404 || e1.status === 400)) {
            var alts = await pickGeminiFallbackModels(key, gwant);
            for (var gi = 0; gi < alts.length; gi++) {
              try {
                await callGeminiOnce(key, alts[gi], '한 줄만 답하세요.', '연결 확인', { maxTokens: 16, timeout: 12000 });
                testedModel = alts[gi];
                liveOk = true;
                _geminiWorkingModel = testedModel;
                if (el.geminiModel) el.geminiModel.value = testedModel;
                var curModels = readByoModels();
                curModels.gemini = testedModel;
                writeByoModels(curModels);
                break;
              } catch (e2) {}
            }
          }
        }
        if (liveOk) {
          setTestOut(prov, '연결 성공 · ' + testedModel + ' 실제 생성 확인 완료! (사용 가능 모델 ' + names.length + '개)', 'ok');
        } else {
          setTestOut(prov, '모델 목록(' + names.length + '개)은 열렸지만 생성 호출 실패 · ' + reasonOf(liveErr || {}) + (detailOf(liveErr || {}) ? ' — ' + detailOf(liveErr || {}) : ''), 'fail');
        }
      }
    } catch (err) {
      setTestOut(prov, '연결 실패 · ' + reasonOf(err) + (detailOf(err) ? ' — ' + detailOf(err) : ''), 'fail');
    } finally {
      if (btn) { btn.disabled = false; btn.textContent = '연결 테스트'; }
    }
  }

  function saveProvider(prov) {
    var input = el[prov + 'Key'];
    if (!input) return;
    var val = String(input.value || '').trim();
    if (!val) { toast('키를 입력해 주세요'); input.focus(); return; }
    if (val.length < 20) { toast('키가 너무 짧아요. 다시 확인해 주세요'); input.focus(); return; }
    var allowed = PROVIDERS[prov].prefixes || [PROVIDERS[prov].prefix];
    if (!allowed.some(function (p) { return val.indexOf(p) === 0; })) {
      toast(PROVIDERS[prov].name + ' 키는 ' + PROVIDERS[prov].prefix + '로 시작해요');
      input.focus();
      return;
    }
    var keys = readByoKeys();
    keys[prov] = val;
    writeByoKeys(keys);
    writeByoModels({
      openai: el.openaiModel ? el.openaiModel.value : '',
      gemini: el.geminiModel ? el.geminiModel.value : ''
    });
    input.value = '';
    setTestOut(prov, '저장했어요. ‘연결 테스트’로 확인해 보세요.', 'ok');
    renderApiStatus();
    renderApiEngines();
    toast(PROVIDERS[prov].name + ' 키를 이 브라우저에만 저장했어요');
  }

  function deleteProvider(prov) {
    var keys = readByoKeys();
    if (!keys[prov]) return;
    if (!window.confirm(PROVIDERS[prov].name + ' 키를 이 브라우저에서 지울까요?')) return;
    keys[prov] = '';
    writeByoKeys(keys);
    if (el[prov + 'TestOut']) el[prov + 'TestOut'].hidden = true;
    renderApiStatus();
    renderApiEngines();
    toast(PROVIDERS[prov].name + ' 키를 지웠어요');
  }

  function toggleKeyView(prov) {
    var input = el[prov + 'Key'];
    var eye = el[prov + 'Eye'];
    if (!input) return;
    var saved = keyOf(prov);
    if (input.type === 'password') {
      if (!input.value && saved) input.value = saved;
      if (!input.value) { toast('저장된 키가 없어요'); return; }
      input.type = 'text';
      if (eye) { eye.textContent = '숨기기'; eye.setAttribute('aria-pressed', 'true'); }
    } else {
      input.type = 'password';
      if (input.value === saved) input.value = '';
      if (eye) { eye.textContent = '보기'; eye.setAttribute('aria-pressed', 'false'); }
    }
  }

  function initApi() {
    el.apiModal = $('#apiModal');
    el.apiBtn = $('#apiBtn');
    el.apiModePill = $('#apiModePill');
    el.apiEngineRows = $('#apiEngineRows');
    el.openaiKey = $('#openaiKey');
    el.geminiKey = $('#geminiKey');
    el.openaiEye = $('#openaiEye');
    el.geminiEye = $('#geminiEye');
    el.openaiState = $('#openaiState');
    el.geminiState = $('#geminiState');
    el.openaiTestOut = $('#openaiTestOut');
    el.geminiTestOut = $('#geminiTestOut');
    el.openaiTest = $('#openaiTest');
    el.geminiTest = $('#geminiTest');
    el.openaiDelete = $('#openaiDelete');
    el.geminiDelete = $('#geminiDelete');
    el.openaiModel = $('#openaiModel');
    el.geminiModel = $('#geminiModel');

    var models = readByoModels();
    if (el.openaiModel) el.openaiModel.value = models.openai;
    if (el.geminiModel) el.geminiModel.value = models.gemini;

    if (el.apiBtn) el.apiBtn.addEventListener('click', openApiModal);
    if (el.apiModal) {
      el.apiModal.addEventListener('click', function (e) {
        if (e.target.closest && e.target.closest('[data-close]')) {
          setTimeout(function () { renderApiStatus(); }, 60);
        }
      });
    }
    ['openai', 'gemini'].forEach(function (prov) {
      var save = $('#save-' + prov);
      var del = el[prov + 'Delete'];
      var test = el[prov + 'Test'];
      if (save) save.addEventListener('click', function () { saveProvider(prov); });
      if (del) del.addEventListener('click', function () { deleteProvider(prov); });
      if (test) test.addEventListener('click', function () { testProvider(prov); });
      var eye = el[prov + 'Eye'];
      if (eye) eye.addEventListener('click', function () { toggleKeyView(prov); });
      var input = el[prov + 'Key'];
      if (input) input.addEventListener('keydown', function (e) {
        if (e.key === 'Enter') { e.preventDefault(); saveProvider(prov); }
      });
    });
    if (el.openaiModel) el.openaiModel.addEventListener('change', function () {
      writeByoModels({ openai: el.openaiModel.value, gemini: el.geminiModel.value });
    });
    if (el.geminiModel) el.geminiModel.addEventListener('change', function () {
      writeByoModels({ openai: el.openaiModel.value, gemini: el.geminiModel.value });
    });
    if (el.apiEngineRows) el.apiEngineRows.addEventListener('change', function (e) {
      var sel = e.target.closest('[data-eng]');
      if (!sel) return;
      var prefs = readEnginePrefs();
      prefs[sel.getAttribute('data-eng')] = sel.value;
      writeEnginePrefs(prefs);
      renderApiEngines();
      renderApiStatus();
    });
    var clearAll = $('#apiClearAll');
    if (clearAll) clearAll.addEventListener('click', function () {
      if (!realKeyCount()) { toast('저장된 키가 없어요'); return; }
      if (!window.confirm('이 브라우저에 저장된 OpenAI·Gemini 키를 모두 지울까요?')) return;
      writeByoKeys({ openai: '', gemini: '' });
      renderApiStatus();
      renderApiEngines();
      toast('저장된 키를 모두 지웠어요');
    });

    renderApiStatus();
    renderApiEngines();
  }

  /* ─────────────────────────────────────────
     1-D. 내 차례 · 오늘의 하이라이트(D-day)
     사용자가 직접 추가·완료·삭제하는 개인 보드.
     기본 항목은 예시이고, 한 번이라도 손대면 이 브라우저에 저장된다.
     ───────────────────────────────────────── */
  var DESK_KEY = 'lila-desk-v1';
  var DESK_TASKS_DEFAULT = [
    { id: 'dt-1', text: '크몽 전자책 v1.1 판매용 ZIP 최종 검수', done: false },
    { id: 'dt-2', text: 'Gemini·OpenAI 키 연결 테스트 결과 확인', done: false },
    { id: 'dt-3', text: '5인 회의실 새 화면 배포 확인', done: true }
  ];
  var DESK_DAYS_DEFAULT = [
    { id: 'dd-1', text: '피닉스 장중 점검', offset: 0 },
    { id: 'dd-2', text: '자동차세 글 발행', offset: 1 },
    { id: 'dd-3', text: 'KB 계좌 확인', offset: 5 }
  ];

  function dateFromOffset(offset) {
    var d = new Date();
    d.setHours(0, 0, 0, 0);
    d.setDate(d.getDate() + offset);
    return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  }
  function daysUntil(iso) {
    var parts = String(iso || '').split('-');
    if (parts.length !== 3) return null;
    var today = new Date();
    today.setHours(0, 0, 0, 0);
    var target = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
    if (isNaN(target.getTime())) return null;
    return Math.round((target.getTime() - today.getTime()) / 86400000);
  }
  function deskSeed() {
    return {
      tasks: DESK_TASKS_DEFAULT.map(function (t) {
        return { id: t.id, text: t.text, done: !!t.done, sample: true };
      }),
      days: DESK_DAYS_DEFAULT.map(function (d) {
        return { id: d.id, text: d.text, date: dateFromOffset(d.offset), done: false, sample: true };
      })
    };
  }
  function readDesk() {
    var raw = safeJSON(DESK_KEY, null);
    if (!raw || typeof raw !== 'object' || !Array.isArray(raw.tasks) || !Array.isArray(raw.days)) {
      return deskSeed();
    }
    return {
      tasks: raw.tasks.filter(function (t) { return t && t.text; }).map(function (t) {
        return { id: String(t.id || ''), text: String(t.text).slice(0, 80), done: !!t.done, sample: !!t.sample };
      }).slice(0, 40),
      days: raw.days.filter(function (d) { return d && d.text; }).map(function (d) {
        return { id: String(d.id || ''), text: String(d.text).slice(0, 70), date: String(d.date || todayISO()).slice(0, 10), done: !!d.done, sample: !!d.sample };
      }).slice(0, 40)
    };
  }
  function writeDesk(desk) {
    try { localStorage.setItem(DESK_KEY, JSON.stringify(desk)); } catch (e) {}
  }
  function deskNewId(prefix) { return prefix + '-' + Date.now().toString(36) + Math.floor(Math.random() * 90 + 10); }

  function ddayLabel(n) {
    if (n === null) return '—';
    if (n === 0) return 'D-0';
    if (n > 0) return 'D-' + n;
    return 'D+' + Math.abs(n);
  }
  function ddayTone(n) {
    if (n === null) return 'muted';
    if (n <= 0) return 'now';
    if (n <= 3) return 'soon';
    if (n <= 7) return 'week';
    return 'later';
  }
  function shortDayLabel(iso) {
    var parts = String(iso || '').split('-');
    if (parts.length !== 3) return '';
    var d = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
    if (isNaN(d.getTime())) return '';
    var wd = ['일', '월', '화', '수', '목', '금', '토'][d.getDay()];
    return (d.getMonth() + 1) + '월 ' + d.getDate() + '일 (' + wd + ')';
  }

  function renderDesk() {
    if (!el.deskTasks) return;
    var desk = readDesk();
    var pending = desk.tasks.filter(function (t) { return !t.done; }).length;

    var tasks = desk.tasks.slice().sort(function (a, b) {
      if (a.done !== b.done) return a.done ? 1 : -1;
      return 0;
    });
    el.deskTasks.innerHTML = tasks.length ? tasks.map(function (t) {
      return '<li class="desk__row' + (t.done ? ' is-done' : '') + '">' +
        '<button type="button" class="desk__check" data-task-toggle="' + esc(t.id) + '" role="checkbox" aria-checked="' + (t.done ? 'true' : 'false') + '" aria-label="' + (t.done ? '완료 취소' : '완료 표시') + '">' +
          '<span aria-hidden="true">✓</span></button>' +
        '<span class="desk__text">' + esc(t.text) + (t.sample ? '<i class="desk__sample">기본</i>' : '') + '</span>' +
        '<button type="button" class="desk__del" data-task-del="' + esc(t.id) + '" aria-label="삭제">✕</button>' +
      '</li>';
    }).join('') : '<li class="desk__empty">확인할 일이 없어요. 아래에 적어 두면 여기 쌓입니다.</li>';

    if (el.deskTaskCount) {
      el.deskTaskCount.textContent = pending ? String(pending) : '0';
      el.deskTaskCount.className = 'desk__count' + (pending ? ' is-on' : '');
    }
    if (el.deskBadge) {
      el.deskBadge.textContent = String(pending);
      el.deskBadge.hidden = pending === 0;
    }

    var days = desk.days.slice().sort(function (a, b) {
      if (a.done !== b.done) return a.done ? 1 : -1;
      return a.date < b.date ? -1 : (a.date > b.date ? 1 : 0);
    });
    el.deskDays.innerHTML = days.length ? days.map(function (d) {
      var n = daysUntil(d.date);
      return '<li class="desk__row desk__row--day is-' + ddayTone(n) + (d.done ? ' is-done' : '') + '">' +
        '<button type="button" class="desk__check" data-day-toggle="' + esc(d.id) + '" role="checkbox" aria-checked="' + (d.done ? 'true' : 'false') + '" aria-label="' + (d.done ? '완료 취소' : '완료 표시') + '">' +
          '<span aria-hidden="true">✓</span></button>' +
        '<span class="desk__text">' + esc(d.text) +
          '<small>' + esc(shortDayLabel(d.date)) + (d.sample ? '<i class="desk__sample">기본</i>' : '') + '</small></span>' +
        '<span class="desk__dday">' + ddayLabel(n) + '</span>' +
        '<button type="button" class="desk__del" data-day-del="' + esc(d.id) + '" aria-label="삭제">✕</button>' +
      '</li>';
    }).join('') : '<li class="desk__empty">다가오는 일정이 없어요. 날짜와 함께 적어 두세요.</li>';
  }

  function toggleDeskTask(id) {
    var desk = readDesk();
    desk.tasks.forEach(function (t) { if (t.id === id) { t.done = !t.done; t.sample = false; } });
    writeDesk(desk);
    renderDesk();
  }
  function deleteDeskTask(id) {
    var desk = readDesk();
    desk.tasks = desk.tasks.filter(function (t) { return t.id !== id; });
    writeDesk(desk);
    renderDesk();
    toast('내 차례에서 지웠어요');
  }
  function addDeskTask(text) {
    var v = String(text || '').trim();
    if (!v) return;
    var desk = readDesk();
    desk.tasks.push({ id: deskNewId('dt'), text: v.slice(0, 80), done: false, sample: false });
    writeDesk(desk);
    renderDesk();
    toast('내 차례에 추가했어요');
  }
  function toggleDeskDay(id) {
    var desk = readDesk();
    desk.days.forEach(function (d) { if (d.id === id) { d.done = !d.done; d.sample = false; } });
    writeDesk(desk);
    renderDesk();
  }
  function deleteDeskDay(id) {
    var desk = readDesk();
    desk.days = desk.days.filter(function (d) { return d.id !== id; });
    writeDesk(desk);
    renderDesk();
    toast('하이라이트에서 지웠어요');
  }
  function addDeskDay(text, date) {
    var v = String(text || '').trim();
    if (!v) { toast('일정 이름을 적어 주세요'); return; }
    var day = String(date || '').trim() || todayISO();
    var desk = readDesk();
    desk.days.push({ id: deskNewId('dd'), text: v.slice(0, 70), date: day, done: false, sample: false });
    writeDesk(desk);
    renderDesk();
    toast('오늘의 하이라이트에 추가했어요');
  }

  function initDesk() {
    el.deskTasks = $('#deskTasks');
    el.deskDays = $('#deskDays');
    el.deskTaskCount = $('#deskTaskCount');
    el.deskBadge = $('#deskBadge');
    el.deskTaskForm = $('#deskTaskForm');
    el.deskTaskInput = $('#deskTaskInput');
    el.deskDayForm = $('#deskDayForm');
    el.deskDayInput = $('#deskDayInput');
    el.deskDayDate = $('#deskDayDate');
    if (el.deskDayDate) el.deskDayDate.value = todayISO();

    renderDesk();

    if (el.deskTasks) {
      el.deskTasks.addEventListener('click', function (e) {
        var t = e.target.closest('[data-task-toggle]');
        if (t) { toggleDeskTask(t.getAttribute('data-task-toggle')); return; }
        var del = e.target.closest('[data-task-del]');
        if (del) deleteDeskTask(del.getAttribute('data-task-del'));
      });
    }
    if (el.deskDays) {
      el.deskDays.addEventListener('click', function (e) {
        var t = e.target.closest('[data-day-toggle]');
        if (t) { toggleDeskDay(t.getAttribute('data-day-toggle')); return; }
        var del = e.target.closest('[data-day-del]');
        if (del) deleteDeskDay(del.getAttribute('data-day-del'));
      });
    }
    if (el.deskTaskForm) {
      el.deskTaskForm.addEventListener('submit', function (e) {
        e.preventDefault();
        addDeskTask(el.deskTaskInput.value);
        el.deskTaskInput.value = '';
      });
    }
    if (el.deskDayForm) {
      el.deskDayForm.addEventListener('submit', function (e) {
        e.preventDefault();
        addDeskDay(el.deskDayInput.value, el.deskDayDate.value);
        el.deskDayInput.value = '';
        el.deskDayDate.value = todayISO();
      });
    }
  }

  /* ─────────────────────────────────────────
     1-B. 미니 캐릭터 (인라인 SVG)
     자리·말풍선·목록 어디서나 같은 그림을 쓴다. 64×64 한 칸 안에
     굵은 선과 큰 눈으로 그려서, 자리 위 30px이든 목록 속 25px이든
     형태가 남도록 했다.
     ───────────────────────────────────────── */
  var CHARACTERS = {
    /* 릴라 — 피클 초록 'ㄹ' 몸체 + 헤드셋 */
    lila:
      '<svg viewBox="9 9 46 47" class="char" aria-hidden="true" focusable="false">' +
        '<path d="M14 30.6a18 18 0 0 1 36 0" fill="none" stroke="#0b3a2b" stroke-width="3.6" stroke-linecap="round"/>' +
        '<rect x="15.5" y="17" width="33" height="39" rx="16.5" fill="#1cc38f"/>' +
        '<path d="M21.6 28.6c.4-3.4 2.6-6.2 5.6-7.4" fill="none" stroke="#a9f8dc" stroke-width="3" stroke-linecap="round" opacity=".8"/>' +
        '<rect x="10.4" y="26.4" width="6.2" height="11.2" rx="3.1" fill="#0b3a2b"/>' +
        '<rect x="47.4" y="26.4" width="6.2" height="11.2" rx="3.1" fill="#0b3a2b"/>' +
        '<ellipse cx="26" cy="31.2" rx="2.9" ry="3.5" fill="#07251c"/>' +
        '<ellipse cx="38" cy="31.2" rx="2.9" ry="3.5" fill="#07251c"/>' +
        '<circle cx="27.2" cy="29.8" r="1.05" fill="#eafff7"/>' +
        '<circle cx="39.2" cy="29.8" r="1.05" fill="#eafff7"/>' +
        '<path d="M28.4 38.6c1.7 2.2 5.5 2.2 7.2 0" fill="none" stroke="#07251c" stroke-width="2.3" stroke-linecap="round"/>' +
        '<path d="M26 43.6h12.4v3.6H28.6v3.6h9.8" fill="none" stroke="#bdfbe6" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" opacity=".9"/>' +
      '</svg>',

    /* 루나 — 코랄 톤 독자 감성 캐릭터 + 하트 */
    luna:
      '<svg viewBox="9 9 46 47" class="char" aria-hidden="true" focusable="false">' +
        '<path d="M48.4 12.6c-1.2-1.8-4.1-1.1-4.1 1.2 0 1.8 2.2 3.1 4.1 4.4 1.9-1.3 4.1-2.6 4.1-4.4 0-2.3-2.9-3-4.1-1.2z" fill="#ff4f6b"/>' +
        '<path d="M13.5 11.5l1 2.4 2.4 1-2.4 1-1 2.4-1-2.4-2.4-1 2.4-1z" fill="#ffd76a"/>' +
        '<rect x="15.5" y="19.5" width="33" height="36" rx="16" fill="#f4728f"/>' +
        '<path d="M26.6 20.2c.4-4.2 4.2-6 7.2-4" fill="none" stroke="#c23e60" stroke-width="3.2" stroke-linecap="round"/>' +
        '<path d="M21.4 29c.5-3 2.4-5.4 5-6.6" fill="none" stroke="#ffc2d2" stroke-width="3" stroke-linecap="round" opacity=".85"/>' +
        '<ellipse cx="26" cy="32.4" rx="2.8" ry="3.3" fill="#3a0c1a"/>' +
        '<ellipse cx="38" cy="32.4" rx="2.8" ry="3.3" fill="#3a0c1a"/>' +
        '<circle cx="27.1" cy="31.1" r="1" fill="#fff5f8"/>' +
        '<circle cx="39.1" cy="31.1" r="1" fill="#fff5f8"/>' +
        '<ellipse cx="22.2" cy="38.8" rx="3.1" ry="2.1" fill="#ffb0c4"/>' +
        '<ellipse cx="41.8" cy="38.8" rx="3.1" ry="2.1" fill="#ffb0c4"/>' +
        '<path d="M28.8 38.4c1.6 2.4 4.8 2.4 6.4 0" fill="none" stroke="#3a0c1a" stroke-width="2.2" stroke-linecap="round"/>' +
      '</svg>',

    /* 뮤즈 — 보라 크리에이터, 별빛 눈 + 스파크 */
    muse:
      '<svg viewBox="9 9 46 47" class="char" aria-hidden="true" focusable="false">' +
        '<path d="M48.6 10.8l1.5 3.5 3.5 1.5-3.5 1.5-1.5 3.5-1.5-3.5-3.5-1.5 3.5-1.5z" fill="#ffd76a"/>' +
        '<path d="M14.4 15.6l1 2.3 2.3 1-2.3 1-1 2.3-1-2.3-2.3-1 2.3-1z" fill="#ffffff" opacity=".85"/>' +
        '<rect x="15.5" y="17.5" width="33" height="38" rx="15" fill="#7c6cf5"/>' +
        '<path d="M21.6 28.8c.5-3.4 2.8-6.2 5.8-7.4" fill="none" stroke="#c3bbff" stroke-width="3" stroke-linecap="round" opacity=".8"/>' +
        '<ellipse cx="26" cy="31.2" rx="3.1" ry="3.7" fill="#2b1a5c"/>' +
        '<ellipse cx="38" cy="31.2" rx="3.1" ry="3.7" fill="#2b1a5c"/>' +
        '<path d="M24.4 27.4l.9 2.1 2.1.9-2.1.9-.9 2.1-.9-2.1-2.1-.9 2.1-.9z" fill="#ffffff"/>' +
        '<path d="M36.4 27.4l.9 2.1 2.1.9-2.1.9-.9 2.1-.9-2.1-2.1-.9 2.1-.9z" fill="#ffffff"/>' +
        '<path d="M28.4 38.6c1.7 2.4 5.5 2.4 7.2 0" fill="none" stroke="#2b1a5c" stroke-width="2.3" stroke-linecap="round"/>' +
        '<path d="M30.6 43.6c.9 1.3 2.4 1.3 3.3 0" fill="none" stroke="#c3bbff" stroke-width="2" stroke-linecap="round" opacity=".75"/>' +
      '</svg>',

    /* 챗GPT — 에메랄드/민트 미니 로봇, 기하학 바이저 + 도면 눈금 */
    gpt:
      '<svg viewBox="9 9 46 47" class="char" aria-hidden="true" focusable="false">' +
        '<path d="M32 20.6v-6.2" fill="none" stroke="#08402d" stroke-width="2.6" stroke-linecap="round"/>' +
        '<circle cx="32" cy="12.4" r="3" fill="#0f6a4d"/>' +
        '<circle cx="33" cy="11.4" r=".95" fill="#9ff7d5"/>' +
        '<rect x="9.6" y="31.4" width="5.2" height="10.4" rx="2.6" fill="#0a4a35"/>' +
        '<rect x="49.2" y="31.4" width="5.2" height="10.4" rx="2.6" fill="#0a4a35"/>' +
        '<rect x="13.6" y="20.4" width="36.8" height="33.6" rx="11.6" fill="#dcfbef" stroke="#0a4a35" stroke-width="2.4"/>' +
        '<rect x="19" y="28.6" width="26" height="10.4" rx="5.2" fill="#0a3a2b"/>' +
        '<circle cx="26" cy="33.8" r="2.2" fill="#5cf5bf"/>' +
        '<circle cx="38" cy="33.8" r="2.2" fill="#5cf5bf"/>' +
        '<circle cx="26.8" cy="33" r=".7" fill="#eafff7"/>' +
        '<circle cx="38.8" cy="33" r=".7" fill="#eafff7"/>' +
        '<path d="M28.6 44.4h6.8" fill="none" stroke="#0a4a35" stroke-width="2.2" stroke-linecap="round"/>' +
        '<path d="M23.4 48.8h17.2M23.4 51.8h8.6" fill="none" stroke="#0a4a35" stroke-width="1.4" stroke-linecap="round" opacity=".3"/>' +
      '</svg>',

    /* 제미나이 — 스카이블루 리서처, 쌍둥이 별빛 + 탐색 렌즈 */
    gemini:
      '<svg viewBox="9 9 46 47" class="char" aria-hidden="true" focusable="false">' +
        '<path d="M17 11.4l1.6 3.8 3.8 1.6-3.8 1.6-1.6 3.8-1.6-3.8-3.8-1.6 3.8-1.6z" fill="#ffd76a"/>' +
        '<path d="M45.6 15.2l1 2.4 2.4 1-2.4 1-1 2.4-1-2.4-2.4-1 2.4-1z" fill="#bfe9ff"/>' +
        '<rect x="15.5" y="20.4" width="33" height="35" rx="15" fill="#3ea9e0"/>' +
        '<path d="M21.6 30.6c.5-3.2 2.6-5.8 5.4-7" fill="none" stroke="#b8e8ff" stroke-width="3" stroke-linecap="round" opacity=".8"/>' +
        '<circle cx="42.6" cy="42.4" r="5.4" fill="#ffffff" fill-opacity=".3" stroke="#062a3d" stroke-width="2.3"/>' +
        '<path d="M46.4 46.6l3.6 3.6" fill="none" stroke="#062a3d" stroke-width="2.6" stroke-linecap="round"/>' +
        '<ellipse cx="25.4" cy="32.6" rx="2.7" ry="3.2" fill="#062a3d"/>' +
        '<ellipse cx="37" cy="32.6" rx="2.7" ry="3.2" fill="#062a3d"/>' +
        '<circle cx="26.4" cy="31.4" r=".95" fill="#eafaff"/>' +
        '<circle cx="38" cy="31.4" r=".95" fill="#eafaff"/>' +
        '<path d="M27.2 38.6c1.6 2.3 4.6 2.3 6.2 0" fill="none" stroke="#062a3d" stroke-width="2.2" stroke-linecap="round"/>' +
        '<circle cx="40.8" cy="40.4" r="1.6" fill="#ffffff" opacity=".8"/>' +
      '</svg>'
  };

  function charSVG(id) { return CHARACTERS[id] || ''; }

  var HOST_PROMPT = "아래 주제로 5인 AI 회의실을 열어. 5턴 / 10턴 / 15턴 중 하나로 진행해.\n\n[참가자와 역할]\n- 릴라(Pickle): 실행·비용·숫자 검증\n- 뮤즈(Meta Muse): 전략·포지셔닝·확장\n- 루나(Luna): 사용자 감정·불편·이탈\n- 챗GPT: 구조·단계·리스크\n- 제미나이(Gemini): 트렌드·외부 사례\n\n[진행 순서]\n1. 릴라가 주제와 조건을 정리한다.\n2. 다섯이 이 순서로 돌아가며 발언하고, 매 턴 앞사람 주장을 한 번은 반박한다.\n3. 마지막 턴에서 ①핵심 결론 1문장 ②3단계 실행 로드맵 ③체크포인트 3개 ④합의되지 않은 것 ⑤5인 각자의 한 줄 조언을 정리한다.\n\n[주제]\n{주제}";

  /* ─────────────────────────────────────────
     2. 지식 라이브러리
       m     : 추적 지표     cost : 투입 상한
       risk  : 무너지는 지점  quick: 첫 주 최소 액션
       kpi   : 도달 목표선    shrink: 줄이는 방법
       who   : 실제 쓰는 사람 feel : 그 사람이 겪는 불편
       doubt : 처음 품는 의심  frame: 구조 담당의 3단 프레임
       trend : 전략 담당의 흐름 ref  : 자료 담당의 외부 레퍼런스
       idea / lever / exp / short
     ───────────────────────────────────────── */
  var DOMAINS = [
    {
      id: 'blog',
      keys: ['블로그', '애드포스트', '포스팅', '글쓰기', '원고', '티스토리', '워드프레스', '수익화', '글감'],
      m: ['월 발행 편수', '검색 유입 키워드 수', '애드포스트 클릭률'],
      cost: '주 3편 × 2시간 = 주 6시간',
      risk: '검색 유입은 알고리즘이 한 번 흔들리면 한 달 만에 반토막이 나는 구조',
      quick: '이미 쓴 글 3편의 제목과 첫 문단만 검색 키워드에 맞춰 다시 뽑기',
      kpi: '90일 안에 월 방문 5,000과 애드포스트 첫 정산',
      shrink: '주 2편으로 줄이고 반응이 온 주제만 남기기',
      who: '퇴근하고 글을 쓰는 40대 직장인',
      feel: '검색으로 들어온 사람이 30초 만에 나가는 게 숫자로 다 보여서, 쓰는 재미가 빨리 식는다',
      doubt: '그 정보 유튜브에도 있는데 왜 내 글을 읽지?',
      frame: '검색 의도 → 글 구조(제목·첫 문단·표) → 전환 3단으로 나누고, 단계마다 통과 기준을 둔다',
      trend: 'AI 요약 검색이 정보형 글의 클릭을 먹고 있어서, 경험과 숫자가 들어간 글만 살아남는 흐름',
      ref: 'AI 요약 검색이 정보형 클릭을 가져간 지 2년째 — 살아남은 글은 경험·숫자가 들어간 글뿐이야',
      idea: '한 주제를 8편 시리즈로 쪼개 검색 1개·저장 1개·공유 1개를 동시에 노리는 구성',
      lever: '"퇴근 후 2시간"이라는 직장인 서사는 그 자체로 브랜드가 돼서 같은 정보도 세 배로 읽히게 만들어',
      exp: '블로그 → 뉴스레터 → 전자책으로 같은 독자를 세 번 만나는 구조',
      short: '직장인 서사를 축으로 한 경험형 시리즈'
    },
    {
      id: 'invest',
      keys: ['주식', '자동매매', '투자', '종목', '피닉스', '수익률', '매매', 'ETF', '비트코인', '코인', '포트폴리오', '리스크 관리'],
      m: ['최대 낙폭(MDD)', '월 손익비와 승률', '전략별 실현 손익'],
      cost: '검증에 드는 최소 3개월과 그동안 묶이는 시드',
      risk: '백테스트와 실전의 슬리피지 차이, 그리고 한 번의 큰 손실이 전부를 되돌리는 구조',
      quick: '전략 하나만 골라 종이매매 20회를 기록하기 (돈 0원)',
      kpi: '20회 매매 승률·손익비 기록과 최대 낙폭 10% 이내',
      shrink: '자동매매는 끄고 기록만 남기기',
      who: '퇴근 후 자동매매 프로그램을 직접 만져 보는 개인 투자자',
      feel: '손실 난 날 화면을 계속 열어 보게 되고, 그 불안이 다음 매매 판단을 흔든다',
      doubt: '백테스트는 잘 나왔는데 왜 실전에서 무너졌지?',
      frame: '전략 정의 → 검증(백테스트·종이매매) → 실전 소액, 세 게이트를 통과해야 다음으로 간다',
      trend: '개인 자동매매가 흔해지면서 전략보다 리스크 관리 기록이 차별점이 되는 흐름',
      ref: '요즘 개인 자동매매 글은 수익률 인증보다 손실 구간 공개가 더 신뢰를 얻어',
      idea: '전략별 생존 카드를 만들어 손실 구간을 어떻게 버텼는지 기록하고, 그걸 콘텐츠로도 쓰는 것',
      lever: '직접 만든 프로그램의 실패 로그는 아무도 베낄 수 없는 자산이야',
      exp: '검증 기록 → 블로그 연재 → 유료 리포트까지 이어지는 구조',
      short: '리스크 기록을 자산으로 바꾸는 검증형 접근'
    },
    {
      id: 'ebook',
      keys: ['전자책', '크몽', '지식', '강의', '판매', '클래스', '원고료', '템플릿'],
      m: ['판매 건수', '조회 대비 구매 전환율', '목차별 이탈 지점'],
      cost: '기획·집필 2주와 표지·편집 외주비 5만원 선',
      risk: '첫 책이 안 팔리면 다음 책을 못 쓰는 심리적 손실이 제일 커',
      quick: '목차만 먼저 쓰고 10명에게 "이 목차면 사겠냐"고 물어보기',
      kpi: '30일 안에 판매 20건과 전환율 2% 이상',
      shrink: '책 대신 5,000원짜리 짧은 가이드로 내리기',
      who: '전자책을 처음 사 보는 30~40대 직장인',
      feel: '목차만 봐도 뭐가 달라지는지 몰라서 결제 직전에 창을 닫는다',
      doubt: '이거 무료 블로그에도 있는 내용 아닌가?',
      frame: '목차(약속) → 샘플 3장(증명) → 후기·보장(위험 제거), 세 단 퍼널로 본다',
      trend: '정보는 무료가 넘치는데 정리된 순서는 돈을 내는 시장으로 굳어지는 흐름',
      ref: '정보는 무료가 넘치고, 순서와 체크리스트에 돈을 내는 시장이 이미 굳었어',
      idea: '한 사람의 문제를 7단계로 끊어 주는 체크리스트형 전자책',
      lever: '직장인과 AI 도구를 같이 쓰는 사람이라는 조합 자체가 검색되는 키워드야',
      exp: '전자책 → 강의 → 템플릿 판매로 확장하는 구조',
      short: '작은 문제 하나를 7단계로 정리하는 체크리스트형 상품'
    },
    {
      id: 'commerce',
      keys: ['쇼핑몰', '스마트스토어', '판매', '상품', '재고', '배송', '커머스', '구매', '마진', '쿠팡'],
      m: ['전환율', '객단가', '재고 회전일'],
      cost: '첫 재고와 배송·포장 비용',
      risk: '팔려도 남는 게 없는 마진 구조와 반품',
      quick: '경쟁 3곳의 가격·배송·리뷰를 표로 정리해 우리 자리를 확인하기',
      kpi: '전환율 2%와 재고 회전 30일 이내',
      shrink: '상품 수를 5개로 줄이고 1개만 밀기',
      who: '상세페이지를 3초 보고 뒤로 가는 첫 구매자',
      feel: '사진은 예쁜데 나한테 맞는지 모르겠고, 반품이 귀찮아서 그냥 나간다',
      doubt: '리뷰가 다 좋은데 진짜야?',
      frame: '유입 → 상세(불안 제거) → 재구매 3단으로 나누고, 상세 이탈률을 먼저 본다',
      trend: '가격 경쟁은 끝났고 누가 파는가가 남는 시장으로 이동하는 흐름',
      ref: '가격 비교는 끝났고 누가 파는지가 남았어 — 셀러 얼굴과 후기가 전환을 갈라',
      idea: '상세페이지를 후기 콘텐츠로 바꿔 검색과 신뢰를 동시에 잡는 구성',
      lever: '직접 써 본 사람만 쓸 수 있는 문장이 전환율을 바꿔',
      exp: '상세페이지 → 리뷰 콘텐츠 → 재구매 쿠폰으로 이어지는 구조',
      short: '후기 중심 상세페이지와 좁은 상품군'
    },
    {
      id: 'youtube',
      keys: ['유튜브', '쇼츠', '영상', '채널', '구독자', '조회수', '썸네일', '편집', '롱폼'],
      m: ['평균 시청 지속시간', '썸네일 클릭률', '구독 전환율'],
      cost: '편집에 드는 회당 3~5시간',
      risk: '알고리즘 추천에 의존해서 한 편 뜨고 다음이 안 뜨는 구조',
      quick: '같은 영상의 썸네일 3개를 만들어 클릭률을 비교하기',
      kpi: '10편 안에 클릭률 4%와 평균 시청 50%',
      shrink: '길이를 3분으로 줄여 완주율부터 올리기',
      who: '쇼츠를 보다 채널에 들어와 롱폼을 하나 보는 사람',
      feel: '첫 3초에 뭐 하는 채널인지 몰라서 바로 넘긴다',
      doubt: '이 사람 말을 왜 30분이나 듣지?',
      frame: '썸네일·3초 훅 → 본문(정보 밀도) → 다음 영상 유도, 세 단으로 설계한다',
      trend: '짧은 영상으로 유입하고 긴 영상으로 신뢰를 쌓는 2단 구조가 표준이 된 흐름',
      ref: '짧은 영상으로 유입, 긴 영상으로 신뢰 — 2단 구조가 이미 표준이야',
      idea: '한 편을 롱폼·쇼츠·카드뉴스로 쪼개 같은 소재를 세 번 쓰는 구성',
      lever: '얼굴 없이 가는 채널은 정보 밀도가 유일한 무기야',
      exp: '쇼츠 → 롱폼 → 멤버십·전자책으로 이어지는 구조',
      short: '한 소재를 세 번 쓰는 정보 밀도형 채널'
    },
    {
      id: 'app',
      keys: ['앱', '웹앱', '서비스', '개발', '사이트', '기능', '배포', 'MVP', '프로그램', '깃허브', '깃헙'],
      m: ['첫 주 사용자 수', '재방문율', '핵심 기능 도달률'],
      cost: '개발 시간과 배포 후 유지보수 시간',
      risk: '기능을 늘리다가 첫 사용자가 뭘 해야 할지 모르는 제품이 되는 것',
      quick: '핵심 기능 하나만 있는 화면을 오늘 배포하고 지인 5명에게 보여 주기',
      kpi: '첫 주 사용자 20명과 재방문 30%',
      shrink: '기능을 3개로 고정하고 나머지는 보류 목록으로 내리기',
      who: '링크를 받아 처음 열어 본 지인',
      feel: '뭘 눌러야 하는지 몰라서 첫 화면에서 10초 만에 닫는다',
      doubt: '이거 매일 쓸 이유가 있나?',
      frame: '첫 화면(10초 가치) → 핵심 기능 1개 → 재방문 트리거, 세 단으로 고정한다',
      trend: 'AI로 누구나 만들 수 있게 되면서 만들었는가보다 계속 쓰는가가 기준이 된 흐름',
      ref: 'AI로 누구나 만들 수 있게 되면서 "만들었나"보다 "계속 쓰나"가 기준이 됐어',
      idea: '첫 화면에서 10초 안에 가치를 보여 주는 원버튼 체험 설계',
      lever: '직접 쓰는 사람이 만든 도구는 설명이 필요 없다는 게 강점이야',
      exp: '웹앱 → 사용 기록 → 유료 기능으로 이어지는 구조',
      short: '한 기능 원버튼 체험과 사용 기록'
    },
    {
      id: 'marketing',
      keys: ['마케팅', '광고', 'SNS', '인스타', '홍보', '브랜딩', '팔로워', '콘텐츠', '노출', '전환'],
      m: ['저장·공유 수', '프로필 방문 대비 팔로우 전환', '게시물당 문의 수'],
      cost: '주 5회 콘텐츠 제작 시간과 최소 광고비',
      risk: '팔로워는 늘는데 문의가 없는 구경만 하는 계정이 되는 것',
      quick: '지난 게시물 중 저장이 가장 많았던 1개를 다른 형식으로 다시 만들기',
      kpi: '30일 안에 문의 10건과 저장률 3%',
      shrink: '게시 횟수를 주 3회로 줄이고 저장이 잘 되는 형식만 남기기',
      who: '인스타에서 저장만 하고 문의는 안 하는 팔로워',
      feel: '좋아 보이긴 하는데 내 상황엔 안 맞는 것 같아서 문의를 안 한다',
      doubt: '이거 광고 같은데?',
      frame: '노출(형식) → 신뢰(케이스) → 문의(한 문장), 세 단으로 나눠서 본다',
      trend: '노출은 플랫폼이 주지만 전환은 한 사람의 언어가 만드는 흐름',
      ref: '실패담과 과정 공개가 성공담보다 저장이 잘 되는 흐름이 이어지고 있어',
      idea: '한 명의 고객을 4주간 따라가는 케이스 시리즈',
      lever: '실패담이 성공담보다 저장이 두 배 잘 되는 시대야',
      exp: '케이스 시리즈 → 뉴스레터 → 상담으로 이어지는 구조',
      short: '한 고객 케이스 시리즈'
    },
    {
      id: 'career',
      keys: ['이직', '커리어', '면접', '연봉', '직장', '부업', '퇴사', '이력서', '자소서'],
      m: ['지원 대비 서류 통과율', '면접 전환율', '주당 준비 시간'],
      cost: '주 6시간 준비와 연차 사용',
      risk: '준비 없이 지원해서 탈락 이력만 쌓이는 것',
      quick: '이력서 한 장을 채용 공고 3개에 맞춰 다시 쓰기',
      kpi: '8주 안에 서류 통과 2건과 면접 1건',
      shrink: '지원 수를 주 1건으로 줄이고 한 곳만 파기',
      who: '채용 공고를 보다가 이력서 창을 닫는 지원자',
      feel: '내 경력이 뭘 끝냈는지 말로 못 해서 서류에서 잘린다',
      doubt: '이 회사가 나를 뽑을 이유가 뭐지?',
      frame: '성과 3개(숫자) → 한 장 포트폴리오 → 지원 3곳, 세 단으로 좁힌다',
      trend: '경력의 길이보다 무엇을 끝냈는가를 보는 채용으로 이동하는 흐름',
      ref: '채용은 경력 길이보다 "무엇을 끝냈나"로 옮겨 간 지 오래야',
      idea: '성과 3개를 숫자로 정리한 한 장 포트폴리오',
      lever: '지금 회사에서의 성과를 기록해 두는 사람이 결국 이직도 잘해',
      exp: '성과 기록 → 한 장 포트폴리오 → 지원으로 이어지는 구조',
      short: '숫자로 정리한 한 장 포트폴리오'
    },
    {
      id: 'health',
      keys: ['건강', '운동', '다이어트', '식단', '체중', '수면', '혈압', '헬스', '걷기'],
      m: ['주 3회 운동 달성률', '체중·허리 변화', '수면 시간'],
      cost: '주 3회 × 40분',
      risk: '3주째에 의욕이 꺾여 원상복구되는 사이클',
      quick: '오늘 20분 걷기 1회 하고 기록 남기기',
      kpi: '8주에 체중 3kg 감량과 주 3회 달성률 70%',
      shrink: '운동 시간을 15분으로 줄이고 매일로 바꾸기',
      who: '3주째 운동을 멈춘 사람',
      feel: '한 번 빠지면 다시 시작이 너무 어려워서 그냥 포기한다',
      doubt: '이거 또 작심삼일 아니야?',
      frame: '최소 루틴(매일 15분) → 기록 → 주간 점검, 세 단으로 간다',
      trend: '강도 높은 운동보다 매일 가능한 최소 루틴이 살아남는 흐름',
      ref: '고강도보다 매일 가능한 최소 루틴이 살아남는 흐름이 굳었어',
      idea: '식단·수면·운동을 한 장에 기록하는 하루 카드',
      lever: '기록이 쌓이면 그 자체가 동기부여가 돼',
      exp: '기록 → 사진 비교 → 루틴 공유로 이어지는 구조',
      short: '매일 15분 최소 루틴과 하루 카드 기록'
    },
    {
      id: 'travel',
      keys: ['여행', '숙소', '항공', '일정', '제주', '삿포로', '트립', '호텔', '예약'],
      m: ['총예산 대비 실제 지출', '이동 시간', '예약 변경 위험'],
      cost: '예약금과 변경 수수료',
      risk: '일정을 꽉 채우면 한 곳도 제대로 못 보는 것',
      quick: '하루 3곳으로 압축한 초안 일정과 예산표 만들기',
      kpi: '예산 ±10% 안에서 하루 3곳과 이동 1시간 이내',
      shrink: '일정을 하루 2곳으로 줄이기',
      who: '일정표를 짜다 지친 여행자',
      feel: '이동만 하다 하루가 끝나서 정작 기억에 남는 게 없다',
      doubt: '이 일정 진짜 다 소화 가능해?',
      frame: '하루 3곳 → 이동 1시간 → 예산 ±10%, 세 기준으로 자른다',
      trend: '많이 보는 여행보다 한 곳에 오래 머무는 여행이 늘어난 흐름',
      ref: '많이 보는 여행보다 한 곳에 오래 머무는 여행이 늘었어',
      idea: '한 동네를 3일 사는 생활형 일정',
      lever: '직접 걸어 본 동선은 검색으로 안 나와',
      exp: '일정표 → 사진 → 후기 콘텐츠로 이어지는 구조',
      short: '한 동네에 오래 머무는 생활형 일정'
    },
    {
      id: 'study',
      keys: ['공부', '자격증', '시험', '학습', '독서', '영어', '스터디', '인강'],
      m: ['주당 학습 시간', '모의 점수', '복습 완료율'],
      cost: '평일 1시간과 주말 3시간',
      risk: '진도만 나가고 복습이 밀려 시험 때 처음 보는 느낌',
      quick: '기출 1회를 시간 재고 풀어 현재 위치 확인하기',
      kpi: '8주 안에 모의 점수 20% 상승',
      shrink: '분량을 절반으로 줄이고 복습만 남기기',
      who: '인강을 결제하고 3강에서 멈춘 수험생',
      feel: '진도는 나가는데 시험장에서 처음 보는 문제 같다',
      doubt: '이 강의 끝까지 들을 수 있을까?',
      frame: '기출 1회(현재 위치) → 오답 카드 → 모의고사, 세 단으로 돌린다',
      trend: '인강을 끝까지 보는 것보다 틀린 문제만 다시 보는 방식이 성과를 내는 흐름',
      ref: '인강 완주보다 틀린 문제만 다시 보는 쪽이 성과를 내는 흐름이야',
      idea: '오답 노트를 카드로 만들어 5분 복습 루틴으로 쓰는 것',
      lever: '꾸준한 기록이 결국 재능을 이겨',
      exp: '오답 카드 → 모의고사 → 요약 노트 판매로 이어지는 구조',
      short: '오답 카드 중심의 5분 복습'
    },
    {
      id: 'realestate',
      keys: ['부동산', '청약', '전세', '매매', '아파트', '임장', '집값', '관리비'],
      m: ['자금 계획표', '청약 가점', '지역 시세 흐름'],
      cost: '계약금과 취득세 같은 초기 현금',
      risk: '감정이 앞서서 자금 계획 없이 계약하는 것',
      quick: '가점 계산과 필요 현금 총액을 한 장으로 정리하기',
      kpi: '3개월 안에 후보 3곳 압축과 자금 계획 확정',
      shrink: '지역을 1곳으로 좁혀 임장만 다니기',
      who: '임장 전에 검색만 반복하는 예비 수요자',
      feel: '숫자로만 비교하니 어디서 살아야 할지 감이 안 온다',
      doubt: '지금이 사야 할 때야?',
      frame: '가점·현금 총액 → 후보 3곳 → 임장 2회, 세 단으로 압축한다',
      trend: '가격보다 생활 반경으로 집을 고르는 흐름',
      ref: '가격표보다 생활 반경으로 집을 고르는 흐름이 자리 잡았어',
      idea: '평일 저녁과 주말 낮 두 번 임장해 동선을 비교하기',
      lever: '발로 걸은 기록이 가장 정확한 데이터야',
      exp: '임장 기록 → 후보 압축 → 자금 계획으로 이어지는 구조',
      short: '생활 반경 기준 임장과 자금 계획'
    },
    {
      id: 'saving',
      keys: ['절약', '생활비', '가계부', '구독', '요금', '난방', '고정지출', '할인', '카드값'],
      m: ['고정지출 총액', '유지 중인 구독 개수', '월 카드 사용액'],
      cost: '정리하는 데 드는 반나절',
      risk: '한 번 줄이고 다시 늘어나는 요요',
      quick: '카드 명세서에서 안 쓰는 구독 3개 찾아 해지하기',
      kpi: '3개월 안에 고정지출 15% 감소',
      shrink: '한 달 1회 점검하는 루틴으로 바꾸기',
      who: '구독 결제 알림을 그냥 넘기는 사람',
      feel: '얼마 나가는지 몰라서 줄일 대상도 모른다',
      doubt: '이거 줄이면 진짜 15% 줄어?',
      frame: '고정지출 전수조사 → 상위 3개 → 3개월 유지, 세 단으로 본다',
      trend: '작은 구독이 큰 고정지출이 된 시대',
      ref: '작은 구독이 큰 고정지출이 된 지 오래고, 정리 콘텐츠가 계속 나와',
      idea: '구독·요금·보험을 한 장에 모은 생활비 대시보드',
      lever: '숫자를 보는 것만으로 새는 돈이 보여',
      exp: '대시보드 → 3개월 기록 → 절약 후기로 이어지는 구조',
      short: '생활비 대시보드와 구독 정리'
    },
    {
      id: 'ai',
      keys: ['AI', '챗지피티', '제미나이', '프롬프트', '자동화', '에이전트', 'GPT', '클로드'],
      m: ['자동화로 줄어든 시간', '결과물 품질 점수', '재작업 비율'],
      cost: '도구 학습 5시간과 월 구독료',
      risk: '도구만 늘고 실제로 남는 결과물이 없는 상태',
      quick: '매일 반복하는 일 1개를 프롬프트 하나로 자동화해 보기',
      kpi: '4주 안에 반복 업무 3시간 절감',
      shrink: '도구를 1개로 줄이고 그것만 깊게 파기',
      who: 'AI를 켜 놓고 뭘 시킬지 몰라 닫는 사람',
      feel: '도구는 늘었는데 손에 남는 결과물이 없다',
      doubt: '이거 내 일에 진짜 쓸모 있어?',
      frame: '반복 업무 1개 → 프롬프트 1개 → 검수 규칙, 세 단으로 좁힌다',
      trend: '여러 AI를 역할로 나눠 쓰는 멀티 에이전트 방식이 자리 잡는 흐름',
      ref: '여러 AI를 역할로 나눠 쓰는 멀티 에이전트 방식이 이미 자리 잡았어',
      idea: '역할이 다른 AI 2개를 붙여 서로 검수하게 하는 구조',
      lever: '무엇을 시킬지 아는 사람이 결국 이겨',
      exp: '프롬프트 1개 → 업무 1개 자동화 → 기록 공유로 이어지는 구조',
      short: '역할 분담형 AI 운용과 1개 자동화'
    },
    {
      id: 'default',
      keys: [],
      m: ['첫 결과물 완성 여부', '주당 투입 시간', '실제로 들어간 돈'],
      cost: '주 4시간과 소액의 비용',
      risk: '목표가 흐려져 3주쯤 지나면 손이 멈추는 것',
      quick: '이번 주 안에 눈에 보이는 결과물 1개 끝내기',
      kpi: '4주 안에 결과물 3개와 기록 4주치',
      shrink: '주 1회 30분 최소 유지로 바꾸기',
      who: '일단 시작은 했는데 3주째 손이 멈춘 사람',
      feel: '목표가 흐려져서 오늘 뭘 해야 할지 모르겠다',
      doubt: '이거 결국 나만 힘들고 안 남는 거 아냐?',
      frame: '결과물 1개 → 기록 → 다음 한 걸음, 세 단으로만 움직인다',
      trend: '완벽한 계획보다 빠른 첫 결과물이 기회를 잡는 흐름',
      ref: '완벽한 계획보다 빠른 첫 결과물이 기회를 잡는 흐름이 오래 이어졌어',
      idea: '작은 결과물을 시리즈로 묶어 하나의 이야기로 만드는 것',
      lever: '꾸준히 남긴 기록이 결국 차별점이 돼',
      exp: '결과물 → 기록 → 공유로 이어지는 구조',
      short: '작은 결과물을 시리즈로 묶는 방식'
    }
  ];

  /* ─────────────────────────────────────────
     3. 회의 단계와 턴 구성
     가족(family)은 발언의 화법 단위이고,
     각 참가자는 가족별로 자기 목소리를 가진다.
     ───────────────────────────────────────── */
  var PHASES = {
    open:      { label: '프레임 제안', family: 'open' },
    challenge: { label: '정면 반박', family: 'challenge' },
    voice:     { label: '사용자 체감', family: 'people' },
    structure: { label: '구조 설계', family: 'structure' },
    trend:     { label: '트렌드·자료', family: 'data' },
    plan:      { label: '실행 계획', family: 'plan' },
    verify:    { label: '비용·검증', family: 'plan' },
    expand:    { label: '확장 설계', family: 'plan' },
    friction:  { label: '불편 점검', family: 'people' },
    risk:      { label: '리스크 점검', family: 'structure' },
    pilot:     { label: '파일럿 설계', family: 'plan' },
    bridge:    { label: '자료 연결', family: 'data' },
    deal:      { label: '조건부 합의', family: 'plan' },
    stretch:   { label: '재사용 설계', family: 'plan' },
    close:     { label: '최종 합의', family: 'close' }
  };

  var PLANS = {
    5:  ['open', 'challenge', 'voice', 'structure', 'close'],
    10: ['open', 'challenge', 'voice', 'structure', 'trend', 'plan', 'expand', 'friction', 'risk', 'close'],
    15: ['open', 'challenge', 'voice', 'structure', 'trend', 'verify', 'expand', 'friction', 'pilot', 'bridge', 'deal', 'stretch', 'friction', 'risk', 'close']
  };

  var POINTS = {
    open: 'quick', challenge: 'idea', voice: 'feel', structure: 'frame',
    trend: 'ref', plan: 'quick', verify: 'm', expand: 'exp', friction: 'doubt',
    risk: 'shrink', pilot: 'quick', bridge: 'ref', deal: 'quick',
    stretch: 'exp', close: 'kpi'
  };
  function pointOf(phase, d) {
    var key = POINTS[phase];
    if (key === 'm') return d.m[0];
    return d[key];
  }
  function trimPoint(text) {
    var s = String(text || '');
    return s.length > 42 ? s.slice(0, 40) + '…' : s;
  }

  /* ─────────────────────────────────────────
     4. 참가자별 발언
     ───────────────────────────────────────── */
  var VOICES = {
    /* ── 릴라 · 실행 ── */
    lila: {
      open: [
        function (c) {
          return '좋아, 「' + c.t + '」. 오늘은 상상 말고 실험으로 정리하자.\n\n'
            + '기준은 세 개 — ' + c.d.m[0] + ', ' + c.d.m[1] + ', 그리고 내가 실제로 쓸 수 있는 시간. 첫 액션은 **' + c.d.quick + '**. 투입 상한은 ' + c.d.cost + '이고, 이 선을 넘는 제안은 오늘 안건에서 빼.\n\n'
            + c.next + ', 이 조건에서 네가 보는 문 하나만 말해 줘.';
        },
        function (c) {
          return '시작하자. 「' + c.t + '」는 하고 싶은 일이 아니라 **이번 달에 검증할 실험**으로 다뤄야 해.\n\n'
            + '확인할 숫자는 ' + josa(c.d.m[0], 'gwa') + ' ' + c.d.m[1] + '. 첫 액션은 ' + c.d.quick + ', 여기까지는 내가 책임질 수 있어. 문제는 그다음이야. ' + c.d.risk + '.\n\n'
            + c.next + ', 그래서 확장은 숫자가 나온 뒤로 미루자. 이 순서에 반대야?';
        }
      ],
      challenge: [
        function (c) {
          return c.prev + ' 말, 계산은 맞아. 근데 그거 다 하려면 ' + c.d.cost + '만큼이 더 들어. 내 주 168시간에서 그걸 어디서 빼올 건데?\n\n'
            + '그래서 순서를 바꾸자. 「' + c.prevPoint + '」부터 1주 안에 끝내고, 그 결과 위에 얹는 거야. ' + c.d.risk + ' — 이게 터지면 계획이 아니라 후회가 남아.\n\n'
            + c.next + ', 이 순서에서 네가 먼저 포기할 건 뭐야?';
        }
      ],
      people: [
        function (c) {
          return '잠깐, ' + c.d.who + ' 입장에서 한 번만 보자. ' + c.d.feel + '. 이걸 빼고 숫자만 맞추면 예쁜 계획이 돼.\n\n'
            + '그래서 첫 액션에 한 칸을 더 넣자. 먼저 ' + c.d.quick + '. 그다음 실제로 한 사람에게 보여 주고 반응 한 줄을 받아. 비용은 0원이야.\n\n'
            + c.next + ', 그 반응을 어디서 받을지 정해 줄 수 있어?';
        }
      ],
      structure: [
        function (c) {
          return '정리하자. ① 이번 주 ' + c.d.quick + ' ② ' + c.d.m[0] + '·' + c.d.m[1] + ' 기록 ③ 2주 뒤 판정. 이 세 칸만 채우면 회의가 실행이 돼.\n\n'
            + '게이트도 걸자 — ' + josa(c.d.m[1], 'i') + ' 2주 연속 안 움직이면 ' + c.d.shrink + '. 미련 없이.\n\n'
            + c.next + ', 이 세 칸 중에 빠진 칸 있어?';
        }
      ],
      data: [
        function (c) {
          return '숫자 하나만 다시 확인하자. ' + josa(c.d.cost, 'i') + ' 실제로 그만큼 드는지, 지난 기록부터 보자. 추정으로 세운 계획은 추정으로 무너져.\n\n'
            + '목표선은 ' + c.d.kpi + '. 여기까지 가는 데 필요한 건 더 큰 계획이 아니라 이번 주에 끝나는 한 조각이야.\n\n'
            + c.next + ', 이 목표선에서 동의 못 하는 숫자 있어?';
        }
      ],
      plan: [
        function (c) {
          return '그럼 이렇게 굴리자. 1주차 ' + c.d.quick + ', 2~3주차 최소 버전 한 번, 4주차 기록 판정. 투입 상한 ' + c.d.cost + ', 추가 시간은 주 1시간.\n\n'
            + '하나라도 2주 연속 어긋나면 다음 회의에서 이 계획을 다시 깎아. 살 붙이는 건 그다음이야.\n\n'
            + c.next + ', 이 조건 받아?';
        },
        function (c) {
          return '내 몫은 계산해 뒀어. ' + c.d.quick + '에 1시간, ' + c.d.m[0] + ' 기록에 주 10분. 합쳐서 주 2시간 안쪽이야.\n\n'
            + '이 안에서 못 하는 건 오늘 결정하지 말자. 대신 첫 주에 결과물 하나는 무조건 나오게 만들 거야.\n\n'
            + c.next + ', 네 몫은 몇 시간으로 잡을 수 있어?';
        }
      ],
      close: [
        function (c) {
          return '받아. 그럼 결론은 이렇게 남기자. 「' + c.t + '」는 거창한 도전이 아니라 **작게 시작해서 기록으로 키우는 프로젝트**야.\n\n'
            + '첫 결과물은 1주 안에, 확장은 숫자가 나온 뒤에. 지금 합의한 건 계획이 아니라 다음 회의에 가져갈 데이터야.';
        }
      ]
    },

    /* ── 뮤즈 · 전략 ── */
    muse: {
      open: [
        function (c) {
          return '「' + c.t + '」 — 시작 전에 하나만 짚자. 이건 "무엇을 할까"가 아니라 **어디에 서 있을 것인가**의 문제야.\n\n'
            + c.d.trend + '. 그래서 첫 프레임은 ' + c.d.idea + ' 쪽으로 잡고 싶어. 예산을 늘리는 게 아니라 이미 가진 걸 재배치하는 방식.\n\n'
            + c.next + ', 이 프레임에서 네가 제일 먼저 반박할 지점은 뭐야?';
        }
      ],
      challenge: [
        function (c) {
          return c.prev + ' 프레임, 숫자는 맞는데 사람이 안 남아. 「' + c.t + '」에서 값이 붙는 지점은 효율이 아니라 **포지션**이야.\n\n'
            + c.d.trend + '. 같은 노력에 두 배를 붙이는 건 이 흐름을 타는 쪽이야. 구체적으로는 ' + c.d.idea + '. 게다가 ' + c.d.lever + '.\n\n'
            + c.next + ', 네 기준으로 이게 언제 무너지는지 알려 줘. 거기만 피하면 돼.';
        }
      ],
      people: [
        function (c) {
          return josa(c.d.who, 'eul') + ' 상상해 보자. ' + c.d.feel + '. 이 감정이 계획에서 빠지면 우리가 좋아하는 걸 만드는 거야.\n\n'
            + '차별점은 여기서 잡자 — ' + c.d.lever + '. 예산으로 못 사고 시간으로만 쌓이는 자산이야.\n\n'
            + c.next + ', 이걸 사람들이 알아보게 만드는 장치가 뭐라고 봐?';
        }
      ],
      structure: [
        function (c) {
          return '구조로 보면 세 단계야. ① ' + josa(c.d.quick, 'ro') + ' 증거 하나 ② ' + josa(c.d.m[0], 'i') + ' 움직이는지 확인 ③ 그 위에 ' + josa(c.d.exp, 'eul') + ' 얹기.\n\n'
            + '순서를 바꾸면 비용이 두 배가 돼. 구조는 재료보다 순서가 중요하거든.\n\n'
            + c.next + ', 세 번째를 지금 넣으면 뭐가 깨져?';
        }
      ],
      data: [
        function (c) {
          return '흐름 하나 붙이자. ' + c.d.trend + '. 내 감이 아니라 이미 보이는 신호야.\n\n'
            + '그래서 ' + c.d.m[1] + '만 보면 늦어. ' + josa(c.d.m[0], 'gwa') + ' 같이 봐야 방향이 보여. 두 숫자가 엇갈릴 때가 제일 많은 걸 알려 줘.\n\n'
            + c.next + ', 이 흐름에 우리가 올라탈 자리 어디라고 봐?';
        }
      ],
      plan: [
        function (c) {
          return '실행은 세 단계로 나누자. ① 이번 주에 첫 증거 — ' + c.d.quick + '. ② 다음 주에 최소 버전 하나, 핵심은 ' + c.d.idea + '. ③ 그다음에 재사용 — ' + c.d.exp + '.\n\n'
            + '추가 예산은 0원. 시간만 재배치하면 돼.\n\n'
            + c.next + ', 이 세 단계 중에 네가 책임질 수 없는 단계는 어디야?';
        },
        function (c) {
          return '순서만 바꿔 보자. 첫 주에 증거 하나 만들고, 둘째 주엔 그걸 다른 형식으로 한 번 더 써. 같은 재료, 두 번 쓰는 거야.\n\n'
            + '그 한 번이 반응이 좋으면 그때 구조를 세우면 돼. 처음부터 구조를 세우면 대개 아무것도 안 나와.\n\n'
            + c.next + ', 이 재사용이 가능하려면 처음부터 뭘 남겨 둬야 해?';
        }
      ],
      close: [
        function (c) {
          return '좋아, 이렇게 닫자. 「' + c.t + '」의 승부는 규모가 아니라 **한 번 만든 걸 몇 번 쓰는가**에서 갈려.\n\n'
            + '1주 안에 ' + c.d.quick + ', 그다음 ' + josa(c.d.idea, 'eul') + ' 최소 버전으로. 기록이 오면 확장은 따라와. 남은 이견 하나는 안고 가자 — 그게 다음 회의 안건이야.';
        }
      ]
    },

    /* ── 루나 · 사용자 ── */
    luna: {
      open: [
        function (c) {
          return '시작 전에 사람부터 보자. 「' + c.t + '」를 실제로 쓸 사람은 ' + c.d.who + '야.\n\n'
            + c.d.feel + '. 이 불편이 그대로면 우리 계획이 아무리 좋아도 세 번 쓰고 끝나.\n\n'
            + c.next + ', 이 사람이 처음 10초에 뭘 보고 계속할지 생각해 본 적 있어?';
        }
      ],
      challenge: [
        function (c) {
          return c.prev + ' 말대로 하면 사람은 어디에 서 있어? ' + c.d.feel + ' — 이걸 안 건드리면 숫자는 올라도 다시 안 와.\n\n'
            + '솔직히 나라면 「' + c.d.doubt + '」라고 물을 거야. 이 질문에 답이 없으면 계획은 우리끼리만 좋은 거야.\n\n'
            + c.next + ', 그 질문에 뭐라고 답할 거야?';
        }
      ],
      people: [
        function (c) {
          return '내가 느끼는 건 두 개야. 하나는 ' + c.d.feel + '. 다른 하나는 「' + c.d.doubt + '」라는 의심.\n\n'
            + '둘 다 없애려면 기능을 늘리는 게 아니라 첫 경험 10초를 바꿔야 해. 순서의 문제야.\n\n'
            + c.prev + ', 그 10초를 뭘로 채울 생각이야?';
        },
        function (c) {
          return '조금 다르게 말해 볼게. ' + josa(c.d.who, 'eun') + ' 우리 계획서를 읽지 않아. 화면에서 한 번 겪고 판단해.\n\n'
            + c.d.feel + '. 그래서 "왜 좋은지"를 설명하는 대신, 겪게 만드는 한 장면이 필요해.\n\n'
            + c.next + ', 첫 장면을 뭘로 잡을까?';
        },
        function (c) {
          return '한 가지만 물어볼게. ' + josa(c.d.who, 'i') + ' 이걸 처음 열었을 때, 첫 문장이 뭐라고 쓰여 있을까?\n\n'
            + '지금 우리 계획엔 그 문장이 없어. 「' + c.d.doubt + '」라는 의심을 먼저 지우는 문장이 필요해.\n\n'
            + c.next + ', 그 첫 문장을 우리가 쓸 수 있어?';
        }
      ],
      structure: [
        function (c) {
          return '경험 순서로 나누면 이렇게 느껴져. ① 처음 10초에 뭘 보여 줄지 ② 첫 성공을 언제 겪게 할지 ③ 다시 올 이유를 뭐로 남길지.\n\n'
            + '이 셋이 순서대로 안 맞으면 사람은 조용히 나가. 이탈은 항의가 아니라 무응답으로 와.\n\n'
            + c.next + ', 우리 계획에서 2번은 몇 주째야?';
        }
      ],
      data: [
        function (c) {
          return '숫자 하나만 사람 쪽에서 보자. ' + josa(c.d.m[0], 'i') + ' 올라도 ' + josa(c.d.m[1], 'i') + ' 그대로면 그건 구경 온 사람이야.\n\n'
            + c.d.feel + '. 이 감정이 남아 있는 한 재방문은 안 와. 그래서 "몇 명 왔나"보다 "누가 다시 왔나"를 봐야 해.\n\n'
            + c.next + ', 다시 온 사람을 우리가 어떻게 알아볼 수 있어?';
        }
      ],
      plan: [
        function (c) {
          return '첫 주는 이렇게 하자. ' + c.d.quick + ', 그리고 그 결과를 실제 한 사람에게 보여 주고 표정을 보는 것. 제일 싼 검증이야.\n\n'
            + '반응이 "그럴듯하다"면 아직 부족해. "나 이거 쓸래"가 나와야 성공이야.\n\n'
            + c.prev + ', 그 한 사람은 언제 만날 수 있어?';
        }
      ],
      close: [
        function (c) {
          return '좋아. 마지막으로 사람 쪽만 남기자. ' + josa('「' + c.t + '」', 'i') + ' 살아남는 기준은 우리가 만족했는지가 아니라 ' + josa(c.d.who, 'i') + ' 다시 왔는지야.\n\n'
            + '첫 결과물을 보여 줄 사람 한 명을 정해 두자. 그 한 명의 반응이 우리 첫 데이터야.';
        }
      ]
    },

    /* ── 챗GPT · 구조 ── */
    gpt: {
      open: [
        function (c) {
          return '좋아, 구조부터 잡고 가자. 「' + c.t + '」는 세 층으로 나눠. ① 무엇을 검증할지 ② 어떤 지표로 판정할지 ③ 언제 멈출지.\n\n'
            + '검증 대상은 ' + c.d.quick + '. 지표는 ' + josa(c.d.m[0], 'gwa') + ' ' + c.d.m[1] + '. 중단 기준은 ' + c.d.m[1] + ' 2주 연속 하락.\n\n'
            + c.next + ', 이 세 층에서 빠진 층 있어?';
        }
      ],
      challenge: [
        function (c) {
          return c.prev + ' 제안은 논리는 맞는데 검증 순서가 비어 있어. 지금 그 아이디어를 바로 넣으면 실패했을 때 원인을 못 가려.\n\n'
            + '그래서 변수를 하나로 줄이자. ' + c.d.quick + ' 한 번, 그다음에 확장. 결과가 안 좋을 때 어디를 고칠지 알아야 해.\n\n'
            + c.next + ', 이 순서에서 되돌릴 수 없는 단계는 어디야?';
        }
      ],
      people: [
        function (c) {
          return '사용자 관점을 구조로 옮기면 진입 → 첫 성공 → 재방문, 세 단계야. 각 단계마다 이탈 기준이 있어.\n\n'
            + c.d.feel + ' — 이건 진입 단계의 문제야. 진입에서 새면 뒤 단계는 볼 기회도 없어.\n\n'
            + c.next + ', 우리 계획은 어느 단계부터 손대고 있어?';
        }
      ],
      structure: [
        function (c) {
          return '정리하면 이 프레임이야. ' + c.d.frame + '.\n\n'
            + '각 단계에 통과 기준을 붙여. 1단계는 이번 주 안에 결과물 1개, 2단계는 ' + c.d.m[0] + ' 기록 2회, 3단계는 ' + c.d.kpi + '. 통과 못 하면 다음으로 안 넘어가.\n\n'
            + c.next + ', 이 게이트 중에 너무 빡빡한 게 있어?';
        },
        function (c) {
          return '프레임은 ' + c.d.frame + '. 여기에 검증표를 붙이자. 가설 / 지표 / 통과 기준 / 중단 기준, 네 칸이야.\n\n'
            + c.d.risk + ' — 이 리스크는 중단 기준이 없어서 커지는 거야. 숫자로 미리 정해 두면 판단이 감정에서 떨어져.\n\n'
            + c.next + ', 중단 기준을 뭐로 잡을까?';
        }
      ],
      data: [
        function (c) {
          return '숫자를 붙이자. 이 계획의 리스크는 ' + c.d.risk + '. 확률 문제가 아니라 구조 문제야 — 한 번 크게 잃으면 회복 계산이 안 나와.\n\n'
            + '그래서 지표는 두 개로 제한해. ' + josa(c.d.m[0], 'gwa') + ' ' + c.d.m[1] + '. 셋을 넘으면 아무도 안 봐.\n\n'
            + c.next + ', 이 둘 중에 조작 가능한 건 어느 쪽이야?';
        }
      ],
      plan: [
        function (c) {
          return '실행은 이렇게. 1주차 ' + c.d.quick + ', 2주차 기록과 회고, 3주차 최소 확장, 4주차 판정. 각 주에 산출물이 하나씩 있어야 해.\n\n'
            + '산출물 없는 주는 계획에서 빼는 게 맞아. 빼고 나면 남는 게 이 계획의 진짜 크기야.\n\n'
            + c.next + ', 4주차 판정에서 볼 숫자는 뭐라고 봐?';
        },
        function (c) {
          return '일정표로 바꿔 보자. 1주차 산출물 1개, 2주차 기록과 회고, 3주차 확장 여부 결정, 4주차 정리. 판정 기준은 처음에 정한 ' + c.d.m[0] + '.\n\n'
            + '주마다 끝났는지 아닌지가 분명해야 해. "조금 했다"는 이 표에서 인정하지 않아.\n\n'
            + c.next + ', 이 일정에서 무리한 주는 몇 주차야?';
        }
      ],
      close: [
        function (c) {
          return '정리하자. 결론은 ' + josa('「' + c.t + '」', 'eul') + ' **검증 가능한 실험**으로 바꾸는 것. ① ' + c.d.quick + ' ② ' + c.d.m[0] + '·' + c.d.m[1] + ' 기록 ③ 2주 뒤 게이트 판정.\n\n'
            + '이 세 줄이 회의록의 본문이야. 나머지는 부록으로 내려도 돼.';
        }
      ]
    },

    /* ── 제미나이 · 트렌드·자료 ── */
    gemini: {
      open: [
        function (c) {
          return '「' + c.t + '」 — 바깥부터 보자. ' + c.d.ref + '.\n\n'
            + '그래서 지금은 ' + c.d.m[0] + '보다 "누가 먼저 이 흐름에 올라탔나"가 중요해. 검색과 사례로 보면 이미 답이 나온 부분이 있어.\n\n'
            + c.next + ', 이 흐름에서 우리가 베끼면 안 되는 부분은 뭐라고 봐?';
        }
      ],
      challenge: [
        function (c) {
          return c.prev + ' 안, 자료로 보면 한 군데가 어긋나. ' + c.d.ref + ' — 그 방식으로 간 사례들이 대개 3개월 안에 멈췄어.\n\n'
            + '대신 살아 있는 흐름은 이쪽이야. ' + c.d.idea + '. 같은 노력인데 방향만 바꾸는 거야.\n\n'
            + c.next + ', 이 방향으로 갈 때 필요한 자료가 뭐가 있을까?';
        }
      ],
      people: [
        function (c) {
          return '사람 쪽 자료를 하나 붙이자. 「' + c.d.doubt + '」 — 이 질문은 검색창에도 그대로 남아 있어. 사람들은 이미 이렇게 묻고 있어.\n\n'
            + c.d.feel + '. 그러니까 우리가 답해야 할 건 기능이 아니라 이 질문이야.\n\n'
            + c.next + ', 우리 답을 한 문장으로 만들면 뭐야?';
        }
      ],
      structure: [
        function (c) {
          return '구조를 사례로 검증해 보자. 비슷한 시도들은 ① 한 채널만 함 ② 지표를 안 봄 ③ 3개월에 접음 — 이 셋에서 무너졌어.\n\n'
            + '우리는 반대로 가면 돼. ' + c.d.frame + '.\n\n'
            + c.next + ', 이 구조에서 우리가 이미 가진 자산은 뭐야?';
        }
      ],
      data: [
        function (c) {
          return '숫자와 흐름 정리. ' + c.d.ref + '. 여기에 ' + c.d.m[0] + ' 지표를 붙이면 방향이 보여.\n\n'
            + '주의할 건, 이 흐름에도 이미 포화된 구간이 있다는 거야. 그 구간은 피하고 아직 비어 있는 각도부터 들어가자.\n\n'
            + c.next + ', 어느 각도가 아직 비어 있다고 봐?';
        },
        function (c) {
          return '바깥 숫자부터. 이 주제는 검색량보다 "다시 찾는 사람"이 많은 쪽이 오래가. ' + c.d.ref + '.\n\n'
            + '그래서 ' + josa(c.d.m[1], 'i') + ' 떨어지는데 ' + josa(c.d.m[0], 'i') + ' 오르면 한 번 보고 마는 구조야. 그때는 각도를 바꿔야 해.\n\n'
            + c.next + ', 각도를 바꿀 여지를 지금 남겨 둘 수 있어?';
        }
      ],
      plan: [
        function (c) {
          return '실행에 자료를 붙이자. 1주차엔 ' + c.d.quick + '부터 시작해 현재 위치를 확인하고, 2주차엔 경쟁·사례 3개 정리, 3주차엔 최소 실험 공개.\n\n'
            + '사례 정리는 나중에 그대로 콘텐츠가 돼. 두 번 쓰는 구조야.\n\n'
            + c.next + ', 사례 3개는 어디서 찾을까?';
        },
        function (c) {
          return '자료를 실행 순서에 붙이면 이렇게 돼. 먼저 ' + c.d.quick + ', 그다음 같은 주제로 이미 나온 글·영상 3개를 모아 비교, 마지막으로 우리 각도가 뭔지 한 문장으로 정리.\n\n'
            + '비교표는 다음 회의 자료가 되고, 한 문장은 그대로 첫 문장이 돼. 한 번 일하고 두 번 써.\n\n'
            + c.next + ', 비교할 대상 3개는 네가 정해 줄 수 있어?';
        }
      ],
      close: [
        function (c) {
          return '마지막으로 바깥 시선. ' + c.d.ref + '.\n\n'
            + '그러니까 우리 결론은 흐름을 따라가는 게 아니라 **비어 있는 각도 하나를 선점하는 것**이야. ① ' + c.d.quick + ' ② 사례 3개 정리 ③ ' + c.d.m[0] + ' 기록. 이 세 줄이면 다음 회의에서 바깥 자료와 비교할 수 있어.';
        }
      ]
    }
  };

  /* ─────────────────────────────────────────
     5. 유틸
     ───────────────────────────────────────── */
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  function esc(str) {
    return String(str)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function fmt(text) {
    return esc(text).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  }
  /* 조사 선택 — 받침에 따라 은/는·이/가·을/를·(으)로·과/와 */
  function jongIndex(ch) {
    var code = ch.charCodeAt(0);
    if (code < 0xAC00 || code > 0xD7A3) return 0;
    return (code - 0xAC00) % 28;
  }
  function josa(word, kind) {
    var s = String(word == null ? '' : word);
    var t = s.replace(/[」』”’"'\s)\]]+$/, '');
    var idx = t ? jongIndex(t.charAt(t.length - 1)) : 0;
    if (kind === 'eun') return s + (idx ? '은' : '는');
    if (kind === 'i') return s + (idx ? '이' : '가');
    if (kind === 'eul') return s + (idx ? '을' : '를');
    if (kind === 'gwa') return s + (idx ? '과' : '와');
    return s + (idx && idx !== 8 ? '으로' : '로');
  }
  function numKo(n) {
    var names = { 2: '두 명', 3: '세 명', 4: '네 명', 5: '다섯 명' };
    return names[n] || (n + '명');
  }
  function hash(str) {
    var h = 2166136261;
    for (var i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = (h * 16777619) >>> 0;
    }
    return h;
  }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function clock(ms) {
    var s = Math.floor(ms / 1000);
    return pad(Math.floor(s / 60)) + ':' + pad(s % 60);
  }
  function elapsedLabel(ms) {
    var s = Math.round(ms / 1000);
    if (s < 60) return s + '초';
    return Math.floor(s / 60) + '분 ' + (s % 60) + '초';
  }
  function dateLabel(d) {
    var w = ['일', '월', '화', '수', '목', '금', '토'][d.getDay()];
    return d.getFullYear() + '. ' + (d.getMonth() + 1) + '. ' + d.getDate() + '. (' + w + ') ' + pad(d.getHours()) + ':' + pad(d.getMinutes());
  }
  function shortDate(d) {
    return d.getFullYear() + pad(d.getMonth() + 1) + pad(d.getDate());
  }
  function detectDomain(topic) {
    var t = String(topic).toLowerCase();
    var best = DOMAINS[DOMAINS.length - 1], bestScore = 0;
    for (var i = 0; i < DOMAINS.length; i++) {
      var d = DOMAINS[i], score = 0;
      for (var k = 0; k < d.keys.length; k++) {
        var key = d.keys[k];
        if (key && t.indexOf(key.toLowerCase()) !== -1) score += key.length;
      }
      if (score > bestScore) { bestScore = score; best = d; }
    }
    return best;
  }
  function personById(id) {
    for (var i = 0; i < PEOPLE.length; i++) if (PEOPLE[i].id === id) return PEOPLE[i];
    return PEOPLE[0];
  }
  function pickMembers(ids) {
    var list = [];
    for (var i = 0; i < PEOPLE.length; i++) {
      if (ids.indexOf(PEOPLE[i].id) !== -1) list.push(PEOPLE[i]);
    }
    return list.length >= 2 ? list : PEOPLE.slice(0, 2);
  }

  /* ─────────────────────────────────────────
     6. 대본 조립
     ───────────────────────────────────────── */
  function buildScript(topic, turns, memberIds, extraText) {
    var domain = detectDomain(topic + ' ' + String(extraText || '').slice(0, 2500));
    var plan = PLANS[turns] || PLANS[10];
    var members = pickMembers(memberIds || []);
    var seed = hash(topic + '|' + turns + '|' + members.map(function (p) { return p.id; }).join(','));
    var used = {};
    var out = [];
    for (var i = 0; i < plan.length; i++) {
      var phaseKey = plan[i];
      var phase = PHASES[phaseKey];
      var me = members[i % members.length];
      var prev = i > 0 ? out[i - 1] : null;
      var next = members[(i + 1) % members.length];
      var prevPhase = i > 0 ? plan[i - 1] : null;
      var ctx = {
        t: topic,
        d: domain,
        prev: prev ? prev.name : '앞사람',
        next: next ? next.name : '다음 사람',
        prevPoint: prevPhase ? trimPoint(pointOf(prevPhase, domain)) : domain.quick
      };
      var variants = (VOICES[me.id] && VOICES[me.id][phase.family]) || VOICES[me.id].open;
      var key = me.id + ':' + phase.family;
      var nth = used[key] || 0;
      used[key] = nth + 1;
      var fn = variants[(nth + (seed % variants.length)) % variants.length];
      out.push({
        speaker: me.id,
        name: me.name,
        role: me.tag,
        phase: phaseKey,
        label: phase.label,
        turn: i + 1,
        text: fn(ctx)
      });
    }
    return { lines: out, domain: domain, members: members };
  }

  /* ─────────────────────────────────────────
     7. 결과(결론) 조립
     ───────────────────────────────────────── */
  var ADVICE = {
    lila: function (c) {
      return '이번 주에 ' + c.d.quick + ' 하나만 끝내. 목표선은 ' + c.d.kpi + ', 2주 연속 안 오르면 ' + c.d.shrink + '.';
    },
    muse: function (c) {
      return '한 번 만든 걸 세 번 써 — ' + c.d.exp + '. 차별점은 ' + c.d.lever + '.';
    },
    luna: function (c) {
      return josa(c.d.who, 'i') + ' 다시 올 이유 하나만 남겨. "' + c.d.doubt + '"에 답이 되면 성공이야.';
    },
    gpt: function (c) {
      return '① ' + c.d.quick + ' ② ' + c.d.m[0] + '·' + c.d.m[1] + ' 기록 ③ 2주 뒤 게이트 판정. 이 세 줄이면 충분해.';
    },
    gemini: function (c) {
      return c.d.ref + '. 사례 3개를 정리해 두면 다음 회의가 두 배 빨라져.';
    }
  };

  function buildResult(topic, turns, domain, elapsedMs, when, members) {
    var m0 = domain.m[0], m1 = domain.m[1];
    var ids = members.map(function (p) { return p.id; });
    var has = function (id) { return ids.indexOf(id) !== -1; };
    var first = members[0];
    var step1Owner = has('lila') ? personById('lila') : first;
    var step2Owner = has('gpt') ? personById('gpt') : (has('muse') ? personById('muse') : first);

    var advice = members.map(function (p) {
      return { id: p.id, name: p.name, role: p.tag, text: ADVICE[p.id]({ d: domain }) };
    });

    var dissensusPool = [
      { id: 'lila', text: '릴라 — 속도를 위해 규모를 줄이는 데까지만 동의. ' + josa(m0, 'i') + ' 안 오르면 확장은 중단.' },
      { id: 'muse', text: '뮤즈 — 중단보다 형식 바꾸기를 먼저 제안. 투입을 늘리지 않는 선에서 한 번 더.' },
      { id: 'luna', text: '루나 — 기록보다 "다시 올 이유"가 먼저. 지표로 안 잡히는 부분이 남아 있다.' },
      { id: 'gpt', text: '챗GPT — 4주 판정 전에 중간 게이트를 하나 더 두자고 했지만, 2주 기록 판정으로 합의.' },
      { id: 'gemini', text: '제미나이 — 사례 3개를 먼저 봐야 방향이 확정된다는 입장. 지금은 가설 단계.' }
    ];
    var dissensus = dissensusPool
      .filter(function (x) { return has(x.id); })
      .map(function (x) { return x.text; })
      .slice(0, 3);

    var result = {
      topic: topic,
      turns: turns,
      domain: domain.id,
      when: when.toISOString(),
      elapsedMs: elapsedMs,
      participants: ids,
      verdict: '「' + topic + '」. 방향은 ' + domain.short + ' 쪽으로 잡는다. 첫 결과물은 1주 안에 꺼내고, 확장 여부는 ' + m0 + '·' + m1 + ' 기록이 결정한다.',
      verdictSub: '핵심 판단 — ' + domain.kpi + '까지 가는 데 필요한 건 더 큰 계획이 아니라 이번 주에 끝나는 한 조각이었다. ' + domain.who + '의 반응 한 줄이 다음 회의의 첫 안건이 된다.',
      roadmap: [
        {
          no: 1, title: '작게 시작 — 첫 결과물 하나', period: '1주차',
          owner: step1Owner.id, ownerName: step1Owner.name,
          detail: domain.quick + '. 비용은 0원에 가깝게, 끝나면 ' + m0 + '의 기준선을 기록한다.'
        },
        {
          no: 2, title: '구조 세우기 — 검증표와 게이트', period: '2~3주차',
          owner: step2Owner.id, ownerName: step2Owner.name,
          detail: domain.frame + '. 첫 실험 결과를 이 표에 넣고, 통과 못 하면 확장은 미룬다. 추가 시간은 주 1시간.'
        },
        {
          no: 3, title: '기록으로 판정 — 남길 것과 접을 것', period: '4~6주차',
          owner: 'all', ownerName: numKo(members.length),
          detail: m0 + '·' + m1 + ' 두 지표가 2주 연속 상승하면 확장한다 — ' + domain.exp + '. 반대로 ' + josa(m1, 'i') + ' 2주 연속 떨어지면 ' + domain.shrink + '. 목표선은 ' + domain.kpi + '.'
        }
      ],
      checkpoints: [
        '매주 같은 요일에 두 지표(' + m0 + ', ' + m1 + ')를 기록한다 — 기록이 없으면 다음 판정도 없다',
        domain.risk + ' — 이 신호가 보이면 ' + josa(domain.shrink, 'ro') + ' 정한다',
        '투입 상한(' + domain.cost + ')을 넘기면 계획을 다시 깎는다',
        domain.who + '에게 첫 결과물을 보여 주고 반응 한 줄을 받는다'
      ],
      advice: advice,
      dissensus: dissensus
    };
    return result;
  }

  /* ─────────────────────────────────────────
     8. 회의록 (마크다운)
     ───────────────────────────────────────── */
  function toMinutes(entry) {
    var r = entry.result;
    var d = new Date(r.when);
    var members = pickMembers(r.participants || ['lila', 'muse']);
    var out = [];
    out.push('# 📋 5인 회의록 — ' + r.topic);
    out.push('');
    out.push('- 일시: ' + dateLabel(d));
    out.push('- 참석: ' + members.map(function (p) { return p.name + ' (' + p.en + ' · ' + p.role + ')'; }).join(' / '));
    out.push('- 진행: ' + r.turns + '턴 · 소요 ' + elapsedLabel(r.elapsedMs));
    if (entry.stats) {
      var st = entry.stats;
      out.push('- 엔진: ' + members.map(function (p) {
        return p.name + ' ' + engineBadge((st.engines && st.engines[p.id]) || 'sim');
      }).join(' / '));
      out.push('- 호출: 실제 ' + ((st.openai || 0) + (st.gemini || 0)) + '건 (OpenAI ' + (st.openai || 0) +
        ' · Gemini ' + (st.gemini || 0) + ') · 시뮬레이터 ' + (st.sim || 0) + '건 · 폴백 ' + (st.fallback || 0) + '건');
    }
    out.push('- 주최: KYU');
    out.push('');
    out.push('## 🎉 결론');
    out.push('');
    out.push('> ' + r.verdict);
    out.push('');
    out.push(r.verdictSub);
    out.push('');
    out.push('## 🧭 3단계 실행 로드맵');
    out.push('');
    for (var i = 0; i < r.roadmap.length; i++) {
      var s = r.roadmap[i];
      out.push((i + 1) + '. **' + s.title + '** (' + s.period + ' · ' + s.ownerName + ') — ' + s.detail);
    }
    out.push('');
    out.push('## ✅ 체크포인트');
    out.push('');
    for (var j = 0; j < r.checkpoints.length; j++) out.push('- ' + r.checkpoints[j]);
    out.push('');
    out.push('## 💬 ' + members.length + '인 한 줄 조언');
    out.push('');
    for (var k = 0; k < (r.advice || []).length; k++) {
      var a = r.advice[k];
      out.push('- **' + a.name + '** (' + a.role + ') — ' + a.text);
    }
    out.push('');
    out.push('## ⚔️ 합의되지 않은 것');
    out.push('');
    for (var q = 0; q < (r.dissensus || []).length; q++) out.push('- ' + r.dissensus[q]);
    out.push('');
    out.push('---');
    out.push('');
    out.push('## 🗣 회의 전문');
    out.push('');
    var lines = entry.transcript || [];
    for (var p = 0; p < lines.length; p++) {
      var ln = lines[p];
      out.push('### ' + ln.turn + '턴 · ' + ln.label + ' — ' + ln.name + ' · ' + engineBadge(ln.provider || 'sim'));
      out.push('');
      out.push(ln.text);
      out.push('');
    }
    out.push('---');
    out.push('');
    out.push('_5인 AI 회의실 (릴라 · 뮤즈 · 루나 · 챗GPT · 제미나이) · https://hongyangkyu-sys.github.io/lila-muse-meeting-room/_');
    return out.join('\n');
  }

  /* ─────────────────────────────────────────
     9. 상태
     ───────────────────────────────────────── */
  var STORE_KEY = 'lila-room-history-v2';
  var LEGACY_KEY = 'lila-muse-history-v1';
  var PREF_KEY = 'lila-room-prefs-v2';
  var ALL_IDS = PEOPLE.map(function (p) { return p.id; });

  var state = {
    runId: 0,
    running: false,
    finished: false,
    skip: false,
    timers: [],
    topic: '',
    turns: 10,
    pace: 'calm',
    view: 'basic',
    motion: true,
    members: ALL_IDS.slice(),
    transcript: [],
    speaking: null,
    spoken: {},
    result: null,
    startedAt: 0,
    entryId: null,
    apiAbort: null,
    runStats: null,
    docContext: null
  };

  var el = {};
  var EMPTY_HTML = '';

  function prefs() {
    try { return JSON.parse(localStorage.getItem(PREF_KEY) || '{}'); } catch (e) { return {}; }
  }
  function savePrefs() {
    try {
      localStorage.setItem(PREF_KEY, JSON.stringify({
        turns: state.turns, pace: state.pace, members: state.members,
        view: state.view, motion: state.motion
      }));
    } catch (e) {}
  }
  function readHistory() {
    try {
      var raw = JSON.parse(localStorage.getItem(STORE_KEY) || '[]');
      if (Array.isArray(raw) && raw.length) return raw;
      if (Array.isArray(raw) && raw.length === 0) {
        var legacy = JSON.parse(localStorage.getItem(LEGACY_KEY) || '[]');
        if (Array.isArray(legacy) && legacy.length) {
          var migrated = legacy.map(migrateEntry);
          try { localStorage.setItem(STORE_KEY, JSON.stringify(migrated.slice(0, 15))); } catch (e) {}
          return migrated;
        }
      }
      return Array.isArray(raw) ? raw : [];
    } catch (e) { return []; }
  }
  function writeHistory(list) {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(list.slice(0, 15))); } catch (e) {}
  }
  function migrateEntry(item) {
    var r = item.result || {};
    if (!r.participants) r.participants = ['lila', 'muse'];
    if (!r.advice) {
      r.advice = [
        { id: 'lila', name: '릴라', role: '실행·비용', text: (r.lilaTips || [])[0] || '' },
        { id: 'muse', name: '뮤즈', role: '전략·확장', text: (r.museIdeas || [])[0] || '' }
      ];
    }
    if (r.roadmap) {
      r.roadmap.forEach(function (s) { if (s.owner === 'both') { s.owner = 'all'; s.ownerName = '두 명'; } });
    }
    return { id: item.id, topic: item.topic, turns: item.turns, when: item.when, result: r, transcript: item.transcript || [] };
  }

  /* ─────────────────────────────────────────
     10. 렌더링
     ───────────────────────────────────────── */
  function toast(msg) {
    var t = el.toast;
    t.textContent = msg;
    t.hidden = false;
    clearTimeout(t._t);
    t._t = setTimeout(function () { t.hidden = true; }, 2400);
  }

  function setMeter(index, total, label) {
    el.turnNow.textContent = String(index);
    el.turnTotal.textContent = String(total);
    el.meterLabel.textContent = label || '대기 중';
    el.meterFill.style.width = total ? Math.min(100, (index / total) * 100) + '%' : '0%';
    updateOfficeProgress(index, total, label);
  }

  function setSpeaking(speaker) {
    state.speaking = speaker || null;
    PEOPLE.forEach(function (p) {
      var node = el.personMap[p.id];
      if (node) node.classList.toggle('is-speaking', p.id === speaker);
      var seat = el.seatMap && el.seatMap[p.id];
      if (seat) seat.classList.toggle('is-speaking', p.id === speaker);
    });
    if (el.officeSeats) el.officeSeats.classList.toggle('is-talking', !!speaker);
    refreshSeatStates();
  }

  function markParticipants(ids) {
    PEOPLE.forEach(function (p) {
      var node = el.personMap[p.id];
      if (node) node.classList.toggle('is-out', ids.indexOf(p.id) === -1);
      var seat = el.seatMap && el.seatMap[p.id];
      if (seat) seat.classList.toggle('is-out', ids.indexOf(p.id) === -1);
    });
  }

  function avatarHTML(speaker, size) {
    var p = personById(speaker);
    return '<span class="avatar avatar--' + p.id + (size ? ' avatar--' + size : '') + '" aria-hidden="true">' + charSVG(p.id) + '</span>';
  }

  function nearBottom() {
    var t = el.thread;
    return t.scrollHeight - t.scrollTop - t.clientHeight < 160;
  }
  function atPageBottom() {
    var doc = document.documentElement;
    return window.innerHeight + window.scrollY >= doc.scrollHeight - 320;
  }
  function scrollDown(force) {
    var t = el.thread;
    var inner = t.scrollHeight - t.clientHeight > 4;
    if (inner) {
      if (force || nearBottom()) t.scrollTop = t.scrollHeight;
      return;
    }
    /* 오피스 뷰에서는 무대를 보고 있으므로 페이지를 채팅 쪽으로 끌어내리지 않는다 */
    if (state.view === 'office') return;
    if (force || atPageBottom()) {
      var last = t.lastElementChild;
      if (last && last.scrollIntoView) last.scrollIntoView({ behavior: 'smooth', block: 'end' });
    }
  }

  function scrollSheetTop(node) {
    if (!node) return;
    var top = node.getBoundingClientRect().top + window.scrollY - 74;
    try { window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' }); }
    catch (e) { window.scrollTo(0, Math.max(0, top)); }
  }

  function addSystem(text) {
    var node = document.createElement('div');
    node.className = 'thread__sys';
    node.textContent = text;
    el.thread.appendChild(node);
    scrollDown();
    return node;
  }

  function addTyping(speaker) {
    var node = document.createElement('div');
    node.className = 'msg msg--' + speaker;
    node.innerHTML = avatarHTML(speaker) +
      '<div class="bubble typing-bubble"><div class="typing"><i></i><i></i><i></i></div></div>';
    el.thread.appendChild(node);
    scrollDown(true);
    return node;
  }

  function addMessage(line) {
    var paras = String(line.text).split(/\n{2,}/).map(function (p) {
      return '<p>' + fmt(p.replace(/\n/g, ' ')) + '</p>';
    }).join('');
    var node = document.createElement('div');
    node.className = 'msg msg--' + line.speaker;
    node.innerHTML = avatarHTML(line.speaker) +
      '<div class="bubble">' +
        '<div class="bubble__head">' +
          '<span class="bubble__name">' + esc(line.name) + '</span>' +
          '<span class="bubble__role">' + esc(line.role || '') + '</span>' +
          '<span class="bubble__tag">' + line.turn + '턴 · ' + esc(line.label) + '</span>' +
          '<span class="bubble__engine eng--' + (line.provider || 'sim') + '"' +
            (line.reason ? ' title="' + esc(line.reason) + ' → 시뮬레이터로 대체"' : '') + '>' +
            engineBadge(line.provider || 'sim') + (line.fallback ? ' · 폴백' : '') + '</span>' +
          '<span class="bubble__time">' + clock(Date.now() - state.startedAt) + '</span>' +
        '</div>' +
        '<div class="bubble__body">' + paras + '</div>' +
      '</div>';
    el.thread.appendChild(node);
    scrollDown();
    return node;
  }

  function resetRoom() {
    el.thread.innerHTML = EMPTY_HTML;
    el.roomFoot.hidden = true;
    el.skipBtn.hidden = true;
    setMeter(0, state.turns, '대기 중');
    setSpeaking(null);
    markParticipants(PEOPLE.map(function (p) { return p.id; }));
    state.transcript = [];
    state.result = null;
    state.finished = false;
    state.skip = false;
    officeHome();
  }

  function wait(ms) {
    return new Promise(function (resolve) {
      if (state.skip) { setTimeout(resolve, 20); return; }
      var id = setTimeout(function () {
        state.timers = state.timers.filter(function (t) { return t.id !== id; });
        resolve();
      }, ms);
      state.timers.push({ id: id, resolve: resolve });
    });
  }

  function skipAll() {
    if (!state.running || state.skip) return;
    state.skip = true;
    el.skipBtn.disabled = true;
    el.skipBtn.textContent = '마무리 중…';
    state.timers.forEach(function (t) { clearTimeout(t.id); t.resolve(); });
    state.timers = [];
    if (state.apiAbort) { try { state.apiAbort.abort(); } catch (e) {} }
  }

  function thinkTime(text) {
    var base = state.pace === 'fast' ? 200 : 700;
    var per = state.pace === 'fast' ? 2 : 5;
    return Math.min(state.pace === 'fast' ? 650 : 2200, base + text.length * per);
  }

  /* ─────────────────────────────────────────
     10-B. 오피스 뷰
     좌표는 assets/office-bg.png (1045×733) 안의 % 비율 — 배경과 같은 비율의
     무대 위에 절대 배치하므로 화면 폭이 바뀜도 자리가 어긋나지 않는다.
     ───────────────────────────────────────── */
  var OFFICE_ZONES = [
    { id: 'lila',   room: '지휘실',     x: 31.6, y: 59.3, idle: '준비 완료', done: '결론 정리' },
    { id: 'muse',   room: '전략실',     x: 63.2, y: 42.5, idle: '주제만 줘', done: '방향 확정' },
    { id: 'luna',   room: '독자라운지', x: 80.5, y: 57.5, idle: '사람부터', done: '다시 올 이유' },
    { id: 'gpt',    room: '설계실',     x: 42.5, y: 43.0, idle: '구조 준비', done: '게이트 셋' },
    { id: 'gemini', room: '자료실',     x: 47.8, y: 81.0, idle: '자료 준비', done: '외부 흐름' }
  ];

  function zoneOf(id) {
    for (var i = 0; i < OFFICE_ZONES.length; i++) {
      if (OFFICE_ZONES[i].id === id) return OFFICE_ZONES[i];
    }
    return OFFICE_ZONES[0];
  }

  /* 자리 상태 — t3-deck 상태 보드(Attention/Working/Done/Offline)를
     오피스 자리에 그대로 옮긴 것. 색은 data-state 하나로 돌린다. */
  var SEAT_STATES = {
    working: { label: '발언 중' },
    ready:   { label: '대기' },
    done:    { label: '완료' },
    offline: { label: '자리 비움' }
  };

  function renderOffice() {
    if (!el.officeSeats) return;
    el.officeSeats.innerHTML = OFFICE_ZONES.map(function (z) {
      var p = personById(z.id);
      return '<div class="seat seat--' + z.id + '" data-seat="' + z.id + '" data-state="ready" role="button" tabindex="0" ' +
          'title="' + esc(p.name + ' · ' + z.room + ' ARCHIVE 기록 보기') + '" ' +
          'style="--x:' + z.x + '%;--y:' + z.y + '%" aria-label="' + esc(z.room + ' · ' + p.name + ' 기록 보기') + '">' +
        '<span class="seat__glow" aria-hidden="true"></span>' +
        '<span class="seat__bubble" aria-hidden="true">' +
          '<b class="seat__tag" hidden></b>' +
          '<span class="seat__text"></span>' +
        '</span>' +
        '<span class="seat__room" aria-hidden="true"><i></i>' + esc(z.room) + '</span>' +
        '<span class="seat__figure">' +
          '<span class="avatar avatar--' + p.id + '">' + charSVG(p.id) + '</span>' +
          '<span class="seat__status" aria-hidden="true"></span>' +
        '</span>' +
        '<span class="seat__name">' +
          '<span class="seat__name-main">' + esc(p.name) + '</span>' +
          '<span class="seat__name-room">' + esc(z.room) + '</span>' +
          '<span class="seat__name-state">' + esc(SEAT_STATES.ready.label) + '</span>' +
          '<span class="seat__name-out">자리 비움</span>' +
        '</span>' +
      '</div>';
    }).join('');
    el.seatMap = {};
    $$('.seat', el.officeSeats).forEach(function (node) {
      el.seatMap[node.getAttribute('data-seat')] = node;
    });
  }

  function seatStateOf(id) {
    if (state.members.indexOf(id) === -1) return 'offline';
    if (state.speaking === id) return 'working';
    if (state.finished) return 'done';
    if (state.running && state.spoken[id]) return 'done';
    return 'ready';
  }

  function refreshSeatStates() {
    var counts = { working: 0, ready: 0, done: 0, offline: 0 };
    OFFICE_ZONES.forEach(function (z) {
      var kind = seatStateOf(z.id);
      counts[kind] += 1;
      var node = el.seatMap && el.seatMap[z.id];
      if (!node) return;
      if (node.getAttribute('data-state') === kind) return;
      node.setAttribute('data-state', kind);
      var label = node.querySelector('.seat__name-state');
      if (label) label.textContent = SEAT_STATES[kind].label;
    });
    renderOfficeLegend(counts);
  }

  function renderOfficeLegend(counts) {
    if (!el.officeLegend) return;
    $$('.legend__item', el.officeLegend).forEach(function (item) {
      var kind = item.getAttribute('data-legend');
      var n = counts[kind] || 0;
      var num = item.querySelector('b');
      if (num) num.textContent = String(n);
      item.classList.toggle('is-empty', n === 0);
    });
  }

  function seatBubble(id) {
    var node = el.seatMap && el.seatMap[id];
    return node ? node.querySelector('.seat__bubble') : null;
  }

  function setSeatBubble(id, tag, text, show) {
    var node = el.seatMap && el.seatMap[id];
    var bubble = seatBubble(id);
    if (!node || !bubble) return;
    var tagEl = bubble.querySelector('.seat__tag');
    var textEl = bubble.querySelector('.seat__text');
    if (tagEl) { tagEl.textContent = tag || ''; tagEl.hidden = !tag; }
    if (textEl) textEl.textContent = text || '';
    node.classList.toggle('is-show', !!show);
  }

  function seatIdle(id) {
    var node = el.seatMap && el.seatMap[id];
    if (!node) return;
    node.classList.remove('is-speaking', 'is-typing', 'is-done');
    setSeatBubble(id, '', zoneOf(id).idle, true);
  }

  function hideSeatBubbles(exceptId) {
    OFFICE_ZONES.forEach(function (z) {
      if (z.id === exceptId) return;
      var node = el.seatMap && el.seatMap[z.id];
      if (node) node.classList.remove('is-show', 'is-typing');
    });
  }

  function seatTyping(id) {
    var node = el.seatMap && el.seatMap[id];
    var bubble = seatBubble(id);
    if (!node || !bubble) return;
    hideSeatBubbles(id);
    var tagEl = bubble.querySelector('.seat__tag');
    var textEl = bubble.querySelector('.seat__text');
    if (tagEl) { tagEl.textContent = ''; tagEl.hidden = true; }
    if (textEl) textEl.innerHTML = '<span class="typing"><i></i><i></i><i></i></span>';
    node.classList.remove('is-typing', 'is-done');
    void node.offsetWidth;
    node.classList.add('is-show', 'is-typing');
  }

  function seatSay(line) {
    var node = el.seatMap && el.seatMap[line.speaker];
    if (!node) return;
    hideSeatBubbles(line.speaker);
    node.classList.remove('is-typing');
    node.classList.remove('is-done');
    node.classList.add('is-show');
    setSeatBubble(line.speaker, line.turn + '턴 · ' + line.label, shortLine(line.text), true);
    /* 발언을 마치면 그 자리는 '완료'로 넘기고, 다음 발언자가 '발언 중'이 된다 */
    state.spoken[line.speaker] = true;
    setSpeaking(null);
  }

  function shortLine(text) {
    var t = String(text || '').replace(/\*\*/g, '').replace(/\s+/g, ' ').trim();
    var m = t.match(/^[\s\S]{6,120}?(?:다\.|\.|!|\?)(?=\s|$)/);
    var s = m ? m[0] : t;
    if (s.length > 96) s = s.slice(0, 94).replace(/[\s,·、]+$/, '') + '…';
    return s;
  }

  function syncSeats() {
    OFFICE_ZONES.forEach(function (z) {
      var node = el.seatMap && el.seatMap[z.id];
      if (!node) return;
      var on = state.members.indexOf(z.id) !== -1;
      node.classList.toggle('is-out', !on);
      if (!on) {
        node.classList.remove('is-show', 'is-speaking', 'is-typing');
        return;
      }
      if (!state.running && !state.finished) seatIdle(z.id);
    });
    updateOfficeSub();
    refreshSeatStates();
  }

  function updateOfficeSub() {
    if (!el.officeSub) return;
    var n = state.members.length;
    el.officeSub.textContent = 'KYU님의 5인 AI 오피스 · ' +
      (state.running ? '회의 중' : (state.finished ? '회의 종료' : n + '명 근무 중')) + ' · CAM 01';
  }

  function updateOfficeProgress(index, total, label) {
    if (!el.officeProgress) return;
    var m = /^(\d+)턴/.exec(label || '');
    var n = m ? Number(m[1]) : index;
    var phase = (label || '').replace(/^\d+턴\s*·\s*/, '');
    el.officeProgress.textContent = n + '/' + total + '턴 · ' + (phase || '대기 중');
  }

  function officeBegin(topic, turns) {
    document.body.classList.add('is-live');
    if (el.officeSeats) el.officeSeats.classList.remove('is-talking');
    state.spoken = {};
    state.speaking = null;
    OFFICE_ZONES.forEach(function (z) { seatIdle(z.id); });
    if (el.officeTopic) el.officeTopic.textContent = '안건 · ' + topic;
    updateOfficeProgress(0, turns, '회의 시작');
    updateOfficeSub();
    refreshSeatStates();
  }

  function officeDone() {
    if (el.officeSeats) el.officeSeats.classList.remove('is-talking');
    state.speaking = null;
    OFFICE_ZONES.forEach(function (z) {
      var node = el.seatMap && el.seatMap[z.id];
      if (!node || node.classList.contains('is-out')) return;
      node.classList.remove('is-speaking', 'is-typing');
      node.classList.add('is-done');
      setSeatBubble(z.id, '결론', z.done, true);
    });
    updateOfficeSub();
    refreshSeatStates();
  }

  function officeHome() {
    document.body.classList.remove('is-live');
    if (el.officeSeats) el.officeSeats.classList.remove('is-talking');
    state.spoken = {};
    state.speaking = null;
    syncSeats();
    updateOfficeProgress(0, state.turns, '대기 중');
    if (el.officeTopic) el.officeTopic.textContent = '안건을 입력하고 회의를 시작해 보세요';
  }

  function officeClockTick() {
    if (!el.officeClock) return;
    var d = new Date();
    el.officeClock.textContent = d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()) +
      ' ' + pad(d.getHours()) + ':' + pad(d.getMinutes()) + ':' + pad(d.getSeconds());
  }

  var VIEWS = ['basic', 'office', 'vigil', 'archive', 'hub'];
  function setView(view) {
    state.view = VIEWS.indexOf(view) !== -1 ? view : 'basic';
    var office = state.view === 'office';
    if (el.office) el.office.hidden = !office;
    if (el.vigil) el.vigil.hidden = state.view !== 'vigil';
    if (el.archive) el.archive.hidden = state.view !== 'archive';
    if (el.hub) el.hub.hidden = state.view !== 'hub';
    document.body.classList.toggle('view-office', office);
    document.body.classList.toggle('view-vigil', state.view === 'vigil');
    document.body.classList.toggle('view-archive', state.view === 'archive');
    document.body.classList.toggle('view-hub', state.view === 'hub');
    $$('.viewswitch__btn').forEach(function (btn) {
      var on = btn.getAttribute('data-view') === state.view;
      btn.classList.toggle('is-on', on);
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    if (state.view === 'vigil') { vigilBoard = readVigil(); renderVigil(); renderVigilLive(); }
    if (state.view === 'archive') { archiveOps = readArchive(); renderArchive(); }
    if (state.view === 'hub') renderHub();
    savePrefs();
  }

  function setMotion(on) {
    state.motion = !!on;
    document.body.classList.toggle('motion-off', !state.motion);
    if (el.motionBtn) el.motionBtn.setAttribute('aria-pressed', state.motion ? 'true' : 'false');
    if (el.motionLabel) el.motionLabel.textContent = state.motion ? '모션 ON' : '모션 OFF';
    savePrefs();
  }

  /* ─────────────────────────────────────────
     11. 회의 실행
     ───────────────────────────────────────── */
  async function runMeeting(topic, turns, memberIds) {
    var runId = ++state.runId;
    state.running = true;
    state.finished = false;
    state.skip = false;
    state.topic = topic;
    state.turns = turns;
    state.startedAt = Date.now();
    state.transcript = [];
    state.entryId = String(Date.now());

    el.setup.hidden = true;
    el.startBtn.disabled = true;
    el.skipBtn.hidden = false;
    el.skipBtn.disabled = false;
    el.skipBtn.textContent = '건너뛰기';
    el.thread.innerHTML = '';
    el.roomFoot.hidden = true;
    setMeter(0, turns, '회의 시작');
    if (state.view === 'office') {
      scrollSheetTop(el.office);
    } else {
      el.room.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    var built = buildScript(topic, turns, memberIds, state.docContext ? state.docContext.content : '');
    state.members = built.members.map(function (p) { return p.id; });
    state.runStats = freshRunStats(topic, turns, built.members);
    state.apiAbort = (typeof AbortController !== 'undefined') ? new AbortController() : null;
    markParticipants(state.members);
    officeBegin(topic, turns);
    var realN = built.members.filter(function (p) { return state.runStats.engines[p.id] !== 'sim'; }).length;
    addSystem('회의 개시 · ' + turns + '턴 · 참석 ' + built.members.length + '명 · 안건 「' + topic + '」');
    addSystem('엔진 · ' + (realN
      ? '실제 API ' + realN + '명 (' + built.members.map(function (p) {
          return p.name + ' ' + engineBadge(state.runStats.engines[p.id]);
        }).join(' · ') + ')'
      : '전원 시뮬레이터 (API 키 없음)'));
    if (state.docContext) {
      addSystem('📄 첨부 문서 · ' + state.docContext.name + ' (' + state.docContext.content.length.toLocaleString() + '자) — 이 문서를 바탕으로 교차 검수합니다');
    }
    renderVigilLive();
    renderRunMode();

    for (var i = 0; i < built.lines.length; i++) {
      var line = built.lines[i];
      setMeter(i, turns, line.turn + '턴 · ' + line.label);
      setSpeaking(line.speaker);
      seatTyping(line.speaker);
      var bubble = addTyping(line.speaker);
      var out = await produceLine(line, built, runId);
      if (state.runId !== runId) return;
      bubble.remove();
      line.text = out.text;
      line.provider = out.provider;
      line.fallback = out.fallback;
      line.reason = out.reason;
      addMessage(line);
      state.transcript.push(line);
      state.runStats.lines += 1;
      seatSay(line);
      renderVigilLive();
      renderRunMode();
      /* 발언 직후 말풍선을 잠깐 보여 주고 다음 사람으로 넘어간다 */
      await wait(state.pace === 'fast' ? 420 : 780);
      if (state.runId !== runId) return;
    }

    var elapsed = Date.now() - state.startedAt;
    setSpeaking(null);
    setMeter(turns, turns, '회의 종료');
    addSystem('⏱ ' + elapsedLabel(elapsed) + ' · ' + built.members.length + '인 합의 도출');

    state.result = buildResult(topic, turns, built.domain, elapsed, new Date(), built.members);

    /* 실제 발언이 있었으면 그 발언록으로 결론 두 줄을 다시 받아 온다 */
    if (!state.skip) {
      var synth = await synthesizeResult(state.result);
      if (synth) {
        state.result.verdict = synth.verdict;
        if (synth.judgment) state.result.verdictSub = synth.judgment;
        state.result.summaryProvider = synth.provider;
        addSystem('결론 요약 · ' + engineBadge(synth.provider) + ' 실제 호출');
      }
    }
    state.runStats.status = 'done';
    state.runStats.endedAt = Date.now();
    persistRun();
    renderVigilLive();
    renderRunMode();

    state.entryId = String(Date.now());
    var entry = {
      id: state.entryId,
      topic: topic,
      turns: turns,
      when: state.result.when,
      result: state.result,
      transcript: state.transcript,
      stats: runStatsSnapshot()
    };
    var list = readHistory();
    list.unshift(entry);
    writeHistory(list);
    renderHistoryCount();
    archiveMeeting(entry);

    state.running = false;
    state.finished = true;
    el.startBtn.disabled = false;
    el.skipBtn.hidden = true;
    el.roomFoot.hidden = false;
    el.footNote.textContent = turns + '턴 회의 완료 · ' + elapsedLabel(elapsed);
    officeDone();

    await wait(320);
    if (state.runId !== runId) return;
    openResult(state.result, state.transcript, { celebrate: true });
  }

  /* ─────────────────────────────────────────
     12. 결과 모달
     ───────────────────────────────────────── */
  function openResult(result, transcript, opts) {
    opts = opts || {};
    var d = new Date(result.when);
    var members = pickMembers(result.participants || ALL_IDS);

    el.resultTopic.textContent = '「' + result.topic + '」';
    el.resultTitle.textContent = members.length + '명의 목소리가 하나로 모였습니다';
    el.adviceTitle.textContent = members.length + '인 각자의 한 줄 조언';
    el.resultMeta.innerHTML = [
      '<li>' + dateLabel(d) + '</li>',
      '<li>' + result.turns + '턴</li>',
      '<li>소요 ' + elapsedLabel(result.elapsedMs) + '</li>',
      '<li>참석 ' + members.length + '명</li>'
    ].join('');

    el.verdictText.textContent = result.verdict;
    el.verdictSub.textContent = result.verdictSub;

    el.roadmap.innerHTML = result.roadmap.map(function (s) {
      return '<li class="step">' +
        '<span class="step__no">' + s.no + '</span>' +
        '<div class="step__body">' +
          '<div class="step__top">' +
            '<span class="step__title">' + esc(s.title) + '</span>' +
            '<span class="step__period">' + esc(s.period) + '</span>' +
            '<span class="step__owner step__owner--' + esc(s.owner) + '">' + esc(s.ownerName) + '</span>' +
          '</div>' +
          '<p class="step__detail">' + esc(s.detail) + '</p>' +
        '</div>' +
      '</li>';
    }).join('');

    el.checkpoints.innerHTML = (result.checkpoints || []).map(function (t) {
      return '<li>' + esc(t) + '</li>';
    }).join('');
    el.dissensus.innerHTML = (result.dissensus || []).map(function (t) {
      return '<li>' + esc(t) + '</li>';
    }).join('');

    el.adviceList.innerHTML = (result.advice || []).map(function (a) {
      return '<li class="advice__row advice__row--' + esc(a.id) + '">' +
        avatarHTML(a.id, 'sm') +
        '<div class="advice__body">' +
          '<span class="advice__who"><strong>' + esc(a.name) + '</strong><small>' + esc(a.role || '') + '</small></span>' +
          '<p class="advice__text">' + esc(a.text) + '</p>' +
        '</div>' +
      '</li>';
    }).join('');

    state.result = result;
    state.transcript = transcript || [];
    openModal(el.resultModal);
    if (opts.celebrate) confetti();
  }

  function currentEntry() {
    return {
      topic: state.result.topic,
      result: state.result,
      transcript: state.transcript
    };
  }

  function copyMinutes(btn) {
    if (!state.result) return;
    var text = toMinutes(currentEntry());
    var done = function () {
      if (btn) flashCopy(btn);
      toast('회의록을 복사했어요');
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, function () { fallbackCopy(text, done); });
    } else {
      fallbackCopy(text, done);
    }
  }

  function fallbackCopy(text, done) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.cssText = 'position:fixed;left:-9999px;top:0;opacity:0';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); done(); } catch (e) { toast('복사가 막혔어요. 마크다운 저장을 써 주세요'); }
    document.body.removeChild(ta);
  }

  function flashCopy(btn) {
    var original = btn.textContent;
    btn.textContent = '복사됨 ✓';
    btn.classList.add('is-done');
    setTimeout(function () {
      btn.textContent = original;
      btn.classList.remove('is-done');
    }, 1600);
  }

  function downloadMinutes() {
    if (!state.result) return;
    var text = toMinutes(currentEntry());
    var name = '5인회의록_' + state.result.topic.replace(/[\\/:*?"<>|\n]/g, ' ').trim().slice(0, 28) + '_' + shortDate(new Date(state.result.when)) + '.md';
    var blob = new Blob([text], { type: 'text/markdown;charset=utf-8' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = name;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 1200);
    toast('마크다운으로 저장했어요');
  }

  /* ─────────────────────────────────────────
     13. 모달 공통
     ───────────────────────────────────────── */
  function openModal(modal) {
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    var scroller = modal.querySelector('.modal__scroll');
    if (scroller) scroller.scrollTop = 0;
    var panel = modal.querySelector('.modal__panel');
    if (panel) {
      panel.setAttribute('tabindex', '-1');
      setTimeout(function () {
        try { panel.focus({ preventScroll: true }); } catch (e) { panel.focus(); }
      }, 60);
    }
  }
  function closeModal(modal) {
    modal.hidden = true;
    if (!$$('.modal').some(function (m) { return !m.hidden; })) {
      document.body.style.overflow = '';
    }
  }
  function anyModalOpen() {
    return $$('.modal').some(function (m) { return !m.hidden; });
  }

  function confetti() {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var host = el.confetti;
    host.innerHTML = '';
    var colors = ['#34e0a1', '#8b7bff', '#ff7f9e', '#3ddc84', '#4cc9f0', '#ffd479', '#ffffff'];
    for (var i = 0; i < 72; i++) {
      var s = document.createElement('i');
      s.style.left = (Math.random() * 100) + '%';
      s.style.background = colors[i % colors.length];
      s.style.setProperty('--dx', (Math.random() * 180 - 90).toFixed(0) + 'px');
      s.style.animationDuration = (1.5 + Math.random() * 1.6).toFixed(2) + 's';
      s.style.animationDelay = (Math.random() * 0.5).toFixed(2) + 's';
      s.style.opacity = 0.65 + Math.random() * 0.35;
      s.style.width = (4 + Math.random() * 5).toFixed(0) + 'px';
      s.style.height = (8 + Math.random() * 8).toFixed(0) + 'px';
      host.appendChild(s);
    }
    setTimeout(function () { host.innerHTML = ''; }, 4200);
  }

  /* ─────────────────────────────────────────
     14. 지난 회의
     ───────────────────────────────────────── */
  function renderHistoryCount() {
    var n = readHistory().length;
    el.historyCount.textContent = String(n);
    el.historyCount.hidden = n === 0;
  }

  function renderHistory() {
    var list = readHistory();
    if (!list.length) {
      el.historyList.innerHTML = '<li class="history-empty">아직 저장된 회의가 없어요. 첫 회의를 열어 보세요.</li>';
      el.clearHistoryBtn.hidden = true;
      return;
    }
    el.clearHistoryBtn.hidden = false;
    el.historyList.innerHTML = list.map(function (item) {
      var d = new Date(item.when);
      var count = (item.result && item.result.participants) ? item.result.participants.length : 2;
      return '<li class="history-row">' +
        '<button type="button" class="history-item" data-id="' + esc(item.id) + '">' +
          '<span class="history-item__main">' +
            '<span class="history-item__topic">' + esc(item.topic) + '</span>' +
            '<span class="history-item__meta">' + dateLabel(d) + ' · ' + count + '명 · ' + item.turns + '턴</span>' +
          '</span>' +
        '</button>' +
        '<button type="button" class="history-item__del" data-del="' + esc(item.id) + '" aria-label="이 회의 삭제">✕</button>' +
      '</li>';
    }).join('');
  }

  function loadHistoryEntry(id) {
    var list = readHistory();
    var found = list.filter(function (x) { return x.id === id; })[0];
    if (!found) return;
    closeModal(el.historyModal);
    openResult(found.result, found.transcript, {});
  }

  /* ─────────────────────────────────────────
     15. 참가자 UI
     ───────────────────────────────────────── */
  function renderPeople() {
    el.people.innerHTML = PEOPLE.map(function (p) {
      return '<div class="person person--' + p.id + '" data-person="' + p.id + '">' +
        '<span class="avatar avatar--' + p.id + '" aria-hidden="true">' + charSVG(p.id) + '</span>' +
        '<span class="person__meta">' +
          '<strong>' + esc(p.name) + '</strong>' +
          '<small>' + esc(p.en) + ' · ' + esc(p.role) + '</small>' +
        '</span>' +
      '</div>';
    }).join('');
    el.personMap = {};
    $$('.person', el.people).forEach(function (node) {
      el.personMap[node.getAttribute('data-person')] = node;
    });
  }

  function renderMembers() {
    el.membersEl.innerHTML = PEOPLE.map(function (p) {
      var on = state.members.indexOf(p.id) !== -1;
      var eng = engineResolve(p.id);
      return '<button type="button" class="member' + (on ? ' is-on' : '') + '" data-member="' + p.id + '" aria-pressed="' + on + '" ' +
        'title="' + esc(p.short) + ' · ' + engineBadge(eng) + '">' +
        '<span class="avatar avatar--' + p.id + ' avatar--xs" aria-hidden="true">' + charSVG(p.id) + '</span>' +
        '<span class="member__meta"><strong>' + esc(p.name) + '</strong><small>' + esc(p.tag) + '</small></span>' +
        '<span class="member__eng eng--' + eng + '">' + engineBadge(eng) + '</span>' +
        '<span class="member__check" aria-hidden="true">✓</span>' +
      '</button>';
    }).join('');
    updateStartLabel();
  }

  function updateStartLabel() {
    if (!el.startBtn) return;
    var label = el.startBtn.querySelector('span');
    if (label) label.textContent = state.members.length + '인 회의 시작';
  }

  function toggleMember(id) {
    var i = state.members.indexOf(id);
    if (i === -1) {
      state.members = ALL_IDS.filter(function (x) {
        return x === id || state.members.indexOf(x) !== -1;
      });
    } else {
      if (state.members.length <= 2) {
        toast('회의는 최소 두 명이 필요해요');
        return;
      }
      state.members = state.members.filter(function (x) { return x !== id; });
    }
    renderMembers();
    savePrefs();
    syncSeats();
  }

  /* ─────────────────────────────────────────
     16. 프롬프트 가이드
     ───────────────────────────────────────── */
  function renderGuide() {
    var cards = PEOPLE.map(function (p) {
      return '<section class="prompt-card prompt-card--' + p.id + '">' +
        '<div class="prompt-card__head">' +
          avatarHTML(p.id, 'sm') +
          '<div><strong>' + esc(p.name) + '에게</strong><small>' + esc(p.en) + ' · ' + esc(p.tag) + '</small></div>' +
          '<button type="button" class="copy-chip" data-copy="prompt-' + p.id + '">복사</button>' +
        '</div>' +
        '<pre class="prompt-body" id="prompt-' + p.id + '">' + esc(p.prompt) + '</pre>' +
      '</section>';
    }).join('');

    var host = '<section class="prompt-card prompt-card--host">' +
      '<div class="prompt-card__head">' +
        '<span class="avatar avatar--host avatar--sm" aria-hidden="true">나</span>' +
        '<div><strong>진행자(나)용</strong><small>회의를 여는 한 줄</small></div>' +
        '<button type="button" class="copy-chip" data-copy="prompt-host">복사</button>' +
      '</div>' +
      '<pre class="prompt-body" id="prompt-host">' + esc(HOST_PROMPT) + '</pre>' +
    '</section>';

    el.guideList.innerHTML = cards + host;

    $$('.copy-chip', el.guideList).forEach(function (chip) {
      chip.addEventListener('click', function () {
        var target = document.getElementById(chip.getAttribute('data-copy'));
        if (!target) return;
        var text = target.textContent;
        var done = function () { flashCopy(chip); toast('프롬프트를 복사했어요'); };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(done, function () { fallbackCopy(text, done); });
        } else {
          fallbackCopy(text, done);
        }
      });
    });
  }

  /* ─────────────────────────────────────────
     17. 초기화
     ───────────────────────────────────────── */
  var CHIPS = [
    '직장인 AI 블로그 수익화',
    '피닉스 자동매매 리스크 관리',
    '크몽 전자책 기획',
    '유튜브 쇼츠 채널 키우기',
    '12월 생활비 30% 줄이기',
    '5인 AI 회의실 2탄 기획'
  ];

  function startFromInput() {
    var raw = el.topic.value.trim();
    if (!raw) {
      el.topicForm.classList.add('shake');
      setTimeout(function () { el.topicForm.classList.remove('shake'); }, 600);
      el.topic.focus();
      toast('주제를 먼저 적어 주세요');
      return;
    }
    if (state.running) return;
    state.docContext = null;
    var checked = $('input[name="turns"]:checked');
    state.turns = checked ? Number(checked.value) : (state.turns || 10);
    savePrefs();
    runMeeting(raw.length > 90 ? raw.slice(0, 90) : raw, state.turns, state.members.slice());
  }

  function newMeeting() {
    state.runId++;
    state.skip = true;
    state.running = false;
    state.docContext = null;
    state.timers.forEach(function (t) { clearTimeout(t.id); t.resolve(); });
    state.timers = [];
    el.setup.hidden = false;
    el.startBtn.disabled = false;
    el.skipBtn.hidden = true;
    el.skipBtn.disabled = false;
    resetRoom();
    el.topic.disabled = false;
    el.topic.focus();
    el.topic.select();
    el.setup.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  /* ─────────────────────────────────────────
     10-C. VIGIL 상황판 · ARCHIVE 기록실
     ───────────────────────────────────────── */
  var VIGIL_KEY = 'lila-vigil-board-v1';
  var ARCHIVE_KEY = 'lila-archive-ops-v1';

  var VIGIL_STATUS = {
    working: { label: '작업중', tone: 'cyan' },
    waiting: { label: '대기', tone: 'amber' },
    inactive: { label: '비활성', tone: 'violet' }
  };
  var ARCHIVE_STATUS = {
    open: { label: '진행중', tone: 'cyan' },
    done: { label: '완료', tone: 'mint' },
    waiting: { label: '대기', tone: 'amber' },
    hold: { label: '보류', tone: 'muted' }
  };
  var ARCHIVE_WORKERS = ['릴라', '뮤즈', '루나', '챗GPT·코덱스', '제미나이'];

  var VIGIL_META_DEFAULT = {
    id: 'meta', name: '릴라 · KYU 지휘실', status: 'working',
    task: '5유닛 관제 중 · 다음 명령 대기',
    bars: [
      { label: '세션', pct: 64, cap: '12월 14일 오전 4:00 초기화' },
      { label: '토큰', pct: 38, cap: '이번 주 38% 사용 · 5시간 창 리셋 대기' }
    ]
  };

  var VIGIL_UNITS_DEFAULT = [
    {
      id: 'UNIT-01', pid: 'lila', name: '릴라', unit: 'Pickle 메인 비서 · 지휘/검수',
      status: 'working', task: 'VIGIL·ARCHIVE 상황판 업그레이드 검수 · 저녁 작업 지휘',
      bars: [
        { label: '세션', pct: 71, cap: '12월 14일 오전 4:00 초기화' },
        { label: '주간', pct: 58, cap: '12월 18일 오전 10:00 초기화' }
      ]
    },
    {
      id: 'UNIT-02', pid: 'muse', name: '뮤즈', unit: 'Meta Muse · 기획/브레인스토밍',
      status: 'waiting', task: '크몽 전자책 v1.1 패키징 마감 · 다음 브리프 대기',
      bars: [
        { label: '세션', pct: 46, cap: '12월 13일 오후 9:40 초기화' },
        { label: '주간', pct: 39, cap: '12월 18일 오전 10:00 초기화' }
      ]
    },
    {
      id: 'UNIT-03', pid: 'luna', name: '루나', unit: '루나 비서 · 병렬 협업/크로스체크',
      status: 'waiting', task: '병렬 협업 크로스체크 대기 · 다음 확인 요청 없음',
      bars: [
        { label: '세션', pct: 24, cap: '12월 13일 오후 7:20 초기화' },
        { label: '주간', pct: 44, cap: '12월 17일 오전 10:00 초기화' }
      ]
    },
    {
      id: 'UNIT-04', pid: 'gpt', name: '챗GPT · 코덱스', unit: '집 PC Codex CLI + gstack + teamlead',
      status: 'waiting', task: 'gstack 안전가드 설치 완료 · 첫 실행 훅 승인 대기',
      bars: [
        { label: '세션', pct: 57, cap: '12월 13일 오후 10:00 초기화' },
        { label: '주간', pct: 61, cap: '12월 18일 오전 10:00 초기화' }
      ]
    },
    {
      id: 'UNIT-05', pid: 'gemini', name: '제미나이', unit: '자판기/블로그/초안 생성',
      status: 'inactive', task: '자판기 v5.0 초안 생성 마감 · 다음 호출 대기',
      bars: [
        { label: '세션', pct: 12, cap: '12월 13일 오후 6:00 초기화' },
        { label: '주간', pct: 33, cap: '12월 16일 오전 10:00 초기화' }
      ]
    }
  ];

  var ARCHIVE_SEED = [
    {
      id: 'OP-261213-04', date: '2026-12-13', status: 'done', seed: true,
      title: '겨울 난방비 블로그 19편 발행·검수', workers: ['릴라', '제미나이'],
      summary: 'thanksalway 겨울 난방비 절약 글의 초안·실사 3컷·발행 검수를 마무리했습니다.',
      details: [
        '제미나이 — 글감·목차·본문 초안 생성',
        '릴라 — 공식 수칙 6가지 사실 검수, 실사 3컷 프롬프트 점검',
        '발행 후 메타 설명·내부 링크·색인 요청 확인'
      ]
    },
    {
      id: 'OP-261213-03', date: '2026-12-13', status: 'done', seed: true,
      title: '크몽 전자책 v1.1 올인원 패키징', workers: ['릴라', '루나', '뮤즈'],
      summary: '필명 사랑한데이 · 단일 상품(14,900원 → 얼리버드 10,000원) 기준으로 상세페이지·PDF·등록 ZIP을 묶었습니다.',
      details: [
        'A4 30쪽 PDF — 목차 18개 항목 쪽번호 대조 완료',
        '대표 썸네일 652×488 · 미리보기 5장 준비',
        '등록용 ZIP 289KB · 상세페이지 최종본 검수'
      ]
    },
    {
      id: 'OP-261213-02', date: '2026-12-13', status: 'done', seed: true,
      title: '집 PC Codex gstack 안전가드 설치', workers: ['릴라', '챗GPT·코덱스'],
      summary: '집 PC Codex CLI에 gstack 가드 훅과 context-mode 훅을 붙이고 첫 실행 신뢰 프롬프트를 정리했습니다.',
      details: [
        'Paseo 502 장애 뒤 재설치로 마무리',
        'Codex 첫 실행 시 "Trust all and continue" 1회 승인 필요',
        '훅 신뢰 승인 뒤 가드가 실제로 작동하는지 확인'
      ]
    },
    {
      id: 'OP-261213-01', date: '2026-12-13', status: 'done', seed: true,
      title: '블로그 자판기 스튜디오 v5.0 제작', workers: ['릴라', '제미나이'],
      summary: '블로그 자판기 스튜디오 v5.0을 완성하고 실제 API 키·실기기 확인 항목을 남겼습니다.',
      details: [
        '4단계 이미지 프롬프트 · 실사 3컷 생성 흐름 정리',
        '크몽 전자책 v1.1 기본 포함 버전으로 연결',
        '실제 API 키 입력·실기기 검증은 사용자 확인 대기'
      ]
    },
    {
      id: 'OP-261212-02', date: '2026-12-12', status: 'done', seed: true,
      title: 'Market Radar D3 R4-R1 1회 실행 PASS', workers: ['릴라', '루나', '챗GPT·코덱스'],
      summary: 'D3 Fixture Replay R4-R1을 1회 실행해 PASS를 확인했습니다.',
      details: [
        'D3 Fixture Replay · R4-R1 시나리오 1회 실행 PASS',
        '재현 로그 보관 · 이중 검증 절차 유지',
        'Phase 2 오프라인 프로비저닝 검증 흐름 계속'
      ]
    },
    {
      id: 'OP-261212-01', date: '2026-12-12', status: 'done', seed: true,
      title: '피닉스 자동매매 C 배포·기동 점검', workers: ['릴라', '챗GPT·코덱스'],
      summary: '피닉스 자동매매 C 경로를 배포하고 기동 점검·Control Center 검수를 마쳤습니다.',
      details: [
        'C 경로 배포 및 기동 로그 확인',
        'Control Center V646 · G드라이브 검수',
        '월요일 장중 READ_ONLY 점검 예약'
      ]
    }
  ];

  var vigilBoard = null;
  var vigilFilter = 'all';
  var archiveOps = [];
  var archiveOpen = {};
  var archiveFilter = { status: 'all', worker: 'all', q: '' };

  function isPct(v) {
    var n = Number(v);
    if (!isFinite(n)) return 0;
    return Math.max(0, Math.min(100, Math.round(n)));
  }

  function mergeVigil(base, saved) {
    var out = {
      id: base.id, pid: base.pid, name: base.name, unit: base.unit,
      status: base.status, task: base.task,
      sample: !(saved && saved.sample === false),
      bars: base.bars.map(function (b) { return { label: b.label, pct: b.pct, cap: b.cap }; })
    };
    if (!saved || typeof saved !== 'object') return out;
    if (VIGIL_STATUS[saved.status]) out.status = saved.status;
    if (typeof saved.task === 'string' && saved.task.trim()) out.task = saved.task.slice(0, 160);
    if (Array.isArray(saved.bars)) {
      out.bars.forEach(function (bar, i) {
        var s = saved.bars[i];
        if (!s) return;
        if (s.pct !== undefined) bar.pct = isPct(s.pct);
        if (typeof s.cap === 'string') bar.cap = s.cap.slice(0, 60);
      });
    }
    return out;
  }

  function readVigil() {
    var store = {};
    try { store = JSON.parse(localStorage.getItem(VIGIL_KEY) || '{}') || {}; } catch (e) { store = {}; }
    var meta = mergeVigil(VIGIL_META_DEFAULT, store.meta);
    meta.name = VIGIL_META_DEFAULT.name;
    return {
      meta: meta,
      units: VIGIL_UNITS_DEFAULT.map(function (u) {
        return mergeVigil(u, store.units && store.units[u.id]);
      })
    };
  }

  function slimVigil(x) {
    return {
      status: x.status, task: x.task, sample: x.sample === false ? false : true,
      bars: x.bars.map(function (b) { return { pct: b.pct, cap: b.cap }; })
    };
  }

  function saveVigil() {
    var payload = { meta: slimVigil(vigilBoard.meta), units: {} };
    vigilBoard.units.forEach(function (u) { payload.units[u.id] = slimVigil(u); });
    try { localStorage.setItem(VIGIL_KEY, JSON.stringify(payload)); } catch (e) {}
  }

  function hudBar(bar) {
    var pct = isPct(bar.pct);
    return '<div class="hud-bar">' +
      '<div class="hud-bar__top"><span>' + esc(bar.label) + '</span><b>' + pct + '%</b></div>' +
      '<div class="hud-bar__track" role="img" aria-label="' + esc(bar.label) + ' ' + pct + '%"><span style="width:' + pct + '%"></span></div>' +
      (bar.cap ? '<small>' + esc(bar.cap) + '</small>' : '') +
      '</div>';
  }

  function hudPill(statusMap, key) {
    var st = statusMap[key] || statusMap.waiting || statusMap.done;
    return '<span class="hud-pill' + (st.tone !== 'cyan' ? ' hud-pill--' + st.tone : '') + '">' +
      '<i aria-hidden="true"></i>' + st.label + '</span>';
  }

  function renderVigilMeta() {
    var m = vigilBoard.meta;
    var st = VIGIL_STATUS[m.status] || VIGIL_STATUS.waiting;
    el.vigilMetaTask.textContent = m.task;
    el.vigilMetaPill.className = 'hud-pill' + (st.tone !== 'cyan' ? ' hud-pill--' + st.tone : '');
    el.vigilMetaPill.innerHTML = '<i aria-hidden="true"></i>' + st.label;
    el.vigilMetaBars.innerHTML = (m.sample ? '<span class="sample-pill" title="연습용 예시 수치입니다. 편집하면 내 값으로 바뀝니다">샘플</span>' : '') +
      m.bars.map(hudBar).join('');
  }

  function vigilCard(u) {
    var st = VIGIL_STATUS[u.status] || VIGIL_STATUS.waiting;
    return '<article class="unit-card unit-card--' + st.tone + '" data-unit="' + esc(u.id) + '">' +
      '<div class="unit-card__art">' + (CHARACTERS[u.pid] || '') +
        '<span class="unit-card__id">' + esc(u.id) + '</span>' +
        hudPill(VIGIL_STATUS, u.status) +
      '</div>' +
      '<h3 class="unit-card__name">' + esc(u.name) +
        (u.sample ? '<span class="sample-pill" title="연습용 예시 수치입니다. 편집하면 내 값으로 바뀝니다">샘플</span>' : '') +
        '<small>' + esc(u.unit) + '</small></h3>' +
      '<p class="unit-card__task">' + esc(u.task) + '</p>' +
      '<div class="unit-card__bars">' + u.bars.map(hudBar).join('') + '</div>' +
      '<button type="button" class="hud-btn hud-btn--ghost unit-card__edit" data-vedit="' + esc(u.id) + '">편집</button>' +
      '</article>';
  }

  function renderVigil() {
    var counts = { working: 0, waiting: 0, inactive: 0 };
    vigilBoard.units.forEach(function (u) { if (counts[u.status] !== undefined) counts[u.status] += 1; });

    el.vigilStats.innerHTML = ['working', 'waiting', 'inactive'].map(function (k) {
      return '<li class="vigil__stat" data-status="' + k + '"><i aria-hidden="true"></i>' +
        VIGIL_STATUS[k].label + '<b>' + counts[k] + '</b></li>';
    }).join('');

    renderVigilMeta();

    var chips = [{ key: 'all', label: '전체', count: vigilBoard.units.length }].concat(
      ['working', 'waiting', 'inactive'].map(function (k) {
        return { key: k, label: VIGIL_STATUS[k].label, count: counts[k] };
      })
    );
    el.vigilFilters.innerHTML = chips.map(function (c) {
      var on = vigilFilter === c.key;
      var count = c.key === 'all' ? '(' + c.count + ')' : c.count;
      return '<button type="button" class="hud-chip' + (on ? ' is-on' : '') + '" data-vfilter="' + c.key + '" aria-pressed="' + on + '">' +
        c.label + ' <b>' + count + '</b></button>';
    }).join('');

    var list = vigilBoard.units.filter(function (u) { return vigilFilter === 'all' || u.status === vigilFilter; });
    el.vigilCards.innerHTML = list.map(vigilCard).join('');
    el.vigilEmpty.hidden = list.length > 0;
  }

  function findVigilTarget(id) {
    if (id === 'meta') return vigilBoard.meta;
    return vigilBoard.units.filter(function (u) { return u.id === id; })[0] || null;
  }

  function openVigilEditor(id) {
    var t = findVigilTarget(id);
    if (!t) return;
    el.vigilEditId.value = id;
    el.vigilEditName.textContent = id === 'meta' ? '지휘실 전체 상태 · 세션 / 토큰' : id + ' · ' + t.name;
    el.vigilModalTitle.textContent = id === 'meta' ? '지휘실 편집' : '유닛 편집';
    el.vigilStatus.value = t.status;
    el.vigilTask.value = t.task;
    el.vigilPct1.value = isPct(t.bars[0].pct);
    el.vigilPct2.value = isPct(t.bars[1].pct);
    el.vigilCap1.value = t.bars[0].cap || '';
    el.vigilCap2.value = t.bars[1].cap || '';
    el.vigilLabel1.textContent = t.bars[0].label;
    el.vigilLabel2.textContent = t.bars[1].label;
    openModal(el.vigilModal);
  }

  function saveVigilEditor(e) {
    e.preventDefault();
    var t = findVigilTarget(el.vigilEditId.value);
    if (!t) return;
    if (VIGIL_STATUS[el.vigilStatus.value]) t.status = el.vigilStatus.value;
    t.task = el.vigilTask.value.trim().slice(0, 160) || '—';
    t.bars[0].pct = isPct(el.vigilPct1.value);
    t.bars[1].pct = isPct(el.vigilPct2.value);
    t.bars[0].cap = el.vigilCap1.value.trim().slice(0, 60);
    t.bars[1].cap = el.vigilCap2.value.trim().slice(0, 60);
    t.sample = false;
    saveVigil();
    renderVigil();
    closeModal(el.vigilModal);
    toast('상황판을 업데이트했어요');
  }

  function resetVigilEditor() {
    var id = el.vigilEditId.value;
    var def = id === 'meta' ? VIGIL_META_DEFAULT : VIGIL_UNITS_DEFAULT.filter(function (u) { return u.id === id; })[0];
    if (!def) return;
    var fresh = mergeVigil(def, null);
    if (id === 'meta') {
      vigilBoard.meta = fresh;
    } else {
      vigilBoard.units = vigilBoard.units.map(function (u) { return u.id === id ? fresh : u; });
    }
    saveVigil();
    renderVigil();
    closeModal(el.vigilModal);
    toast('기본값으로 되돌렸어요');
  }

  function teamleadCommand() {
    var prompt = (el.vigilCmd.value || '').trim();
    if (!prompt) return '';
    return 'teamlead run "' + prompt.replace(/\\/g, '\\\\').replace(/"/g, '\\"') + '" --backend codex';
  }

  function updateCmdPreview() {
    var cmd = teamleadCommand();
    el.vigilCmdPreview.textContent = cmd || 'teamlead run "작업 지시" --backend codex';
    el.vigilCmdPreview.classList.toggle('is-placeholder', !cmd);
  }

  function copyTeamleadCmd() {
    var cmd = teamleadCommand();
    if (!cmd) {
      toast('넘길 명령을 먼저 적어 주세요');
      el.vigilCmd.focus();
      return;
    }
    var done = function () {
      var label = el.vigilCopyLabel;
      var original = label.textContent;
      label.textContent = '복사됨 ✓';
      el.vigilCopyBtn.classList.add('is-done');
      setTimeout(function () {
        label.textContent = original;
        el.vigilCopyBtn.classList.remove('is-done');
      }, 1600);
      toast('teamlead 명령을 복사했어요');
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(cmd).then(done, function () { fallbackCopy(cmd, done); });
    } else {
      fallbackCopy(cmd, done);
    }
  }

  /* ── ARCHIVE ── */
  function normalizeOp(r) {
    return {
      id: String(r.id || ''),
      date: String(r.date || ''),
      status: ARCHIVE_STATUS[r.status] ? r.status : 'done',
      title: String(r.title || '').slice(0, 80),
      workers: Array.isArray(r.workers) ? r.workers.filter(function (w) { return ARCHIVE_WORKERS.indexOf(w) !== -1; }) : [],
      summary: String(r.summary || '').slice(0, 300),
      details: Array.isArray(r.details) ? r.details.filter(Boolean).map(String).slice(0, 12) : [],
      source: r.source === 'meeting' ? 'meeting' : '',
      meetingId: r.meetingId ? String(r.meetingId) : '',
      seed: !!r.seed
    };
  }

  function readSavedOps() {
    try {
      var raw = JSON.parse(localStorage.getItem(ARCHIVE_KEY) || '[]');
      if (!Array.isArray(raw)) return [];
      return raw.filter(function (r) { return r && r.id && r.title; }).map(normalizeOp);
    } catch (e) { return []; }
  }

  function writeSavedOps(list) {
    try { localStorage.setItem(ARCHIVE_KEY, JSON.stringify(list.slice(0, 200))); } catch (e) {}
  }

  function readArchive() {
    return ARCHIVE_SEED.map(normalizeOp).concat(readSavedOps());
  }

  function sortOps(list) {
    return list.slice().sort(function (a, b) {
      if (a.date !== b.date) return a.date < b.date ? 1 : -1;
      if (a.id === b.id) return 0;
      return a.id < b.id ? 1 : -1;
    });
  }

  function statusOptions(current) {
    return ['open', 'done', 'waiting', 'hold'].map(function (k) {
      return '<option value="' + k + '"' + (k === current ? ' selected' : '') + '>' + ARCHIVE_STATUS[k].label + '</option>';
    }).join('');
  }

  function opCard(o) {
    var st = ARCHIVE_STATUS[o.status] || ARCHIVE_STATUS.done;
    var open = !!archiveOpen[o.id];
    var workers = o.workers.length ? o.workers : ['미지정'];
    var details = o.details.length ? o.details : ['상세 기록 없음'];
    return '<article class="op-card" data-op="' + esc(o.id) + '" data-status="' + o.status + '">' +
      '<div class="op-card__head">' +
        '<span class="op-card__id">' + esc(o.id) + '</span>' +
        (o.source === 'meeting' ? '<span class="op-card__tag">회의록</span>' : '') +
        '<time class="op-card__date" datetime="' + esc(o.date) + '">' + esc(o.date) + '</time>' +
        hudPill(ARCHIVE_STATUS, o.status) +
      '</div>' +
      '<h3 class="op-card__title">' + esc(o.title) + '</h3>' +
      '<ul class="op-card__workers">' + workers.map(function (w) { return '<li>' + esc(w) + '</li>'; }).join('') + '</ul>' +
      (o.summary ? '<p class="op-card__summary">' + esc(o.summary) + '</p>' : '') +
      '<button type="button" class="op-card__detail" data-opdetail="' + esc(o.id) + '" aria-expanded="' + open + '">DETAIL' +
        '<span class="op-card__caret' + (open ? ' is-open' : '') + '" aria-hidden="true"></span></button>' +
      '<div class="op-card__full"' + (open ? '' : ' hidden') + '>' +
        '<ul>' + details.map(function (d) { return '<li>' + esc(d) + '</li>'; }).join('') + '</ul>' +
        (o.seed
          ? '<p class="op-card__stamp">SEALED · 기본 기록</p>'
          : '<div class="op-card__controls">' +
              '<label>상태 <select data-opstatus="' + esc(o.id) + '">' + statusOptions(o.status) + '</select></label>' +
              (o.meetingId ? '<button type="button" class="hud-btn hud-btn--ghost" data-opmeeting="' + esc(o.meetingId) + '">회의록 열기</button>' : '') +
              '<button type="button" class="hud-btn hud-btn--danger" data-opdel="' + esc(o.id) + '">기록 삭제</button>' +
              '<span class="op-card__stamp">' + (o.source === 'meeting' ? 'MEETING · 이 브라우저에만' : 'USER · 이 브라우저에만') + '</span>' +
            '</div>') +
      '</div>' +
      '</article>';
  }

  /* 오피스 자리·구역을 누르면 그 사람의 ARCHIVE 기록만 모아 본다 */
  function openWorkerArchive(pid) {
    var p = personById(pid);
    if (!p) return;
    if (state.running) { toast('회의가 끝나면 자리 기록으로 이동할게요'); return; }
    var worker = pid === 'gpt' ? '챗GPT·코덱스' : p.name;
    archiveFilter = { status: 'all', worker: worker, q: '' };
    if (el.archiveSearch) el.archiveSearch.value = '';
    setView('archive');
    archiveOps = readArchive();
    renderArchive();
    scrollSheetTop(el.archive);
    var n = archiveOps.filter(function (o) { return o.workers.indexOf(worker) !== -1; }).length;
    toast(p.name + ' 기록 ' + n + '건만 보여요 · 칩을 다시 누르면 전체');
  }

  function renderArchive() {
    archiveOps = sortOps(archiveOps);
    var counts = { all: archiveOps.length, open: 0, done: 0, waiting: 0, hold: 0 };
    archiveOps.forEach(function (o) { counts[o.status] = (counts[o.status] || 0) + 1; });

    el.archiveStats.innerHTML = '<span>전체 <b>' + counts.all + '</b>건</span>' +
      '<span>진행중 <b class="is-open">' + counts.open + '</b>건</span>' +
      '<span>완료 <b class="is-done">' + counts.done + '</b>건</span>';

    if (el.archiveFilterNote) {
      if (archiveFilter.worker !== 'all') {
        el.archiveFilterNote.hidden = false;
        el.archiveFilterNote.innerHTML =
          '<span class="archive__fnote-label">워커 필터</span>' +
          '<b>' + esc(archiveFilter.worker) + '</b> 기록만 보고 있어요' +
          '<button type="button" class="hud-btn hud-btn--ghost" id="archiveClearWorker">전체 보기</button>';
      } else {
        el.archiveFilterNote.hidden = true;
        el.archiveFilterNote.innerHTML = '';
      }
    }

    el.archiveStatusFilters.innerHTML = ['all', 'open', 'done', 'waiting', 'hold'].map(function (k) {
      var on = archiveFilter.status === k;
      var label = k === 'all' ? '전체' : ARCHIVE_STATUS[k].label;
      return '<button type="button" class="hud-chip' + (on ? ' is-on' : '') + '" data-afilter="' + k + '" aria-pressed="' + on + '">' + label + '</button>';
    }).join('');

    el.archiveWorkerFilters.innerHTML = ARCHIVE_WORKERS.map(function (w) {
      var on = archiveFilter.worker === w;
      return '<button type="button" class="hud-chip' + (on ? ' is-on' : '') + '" data-wfilter="' + esc(w) + '" aria-pressed="' + on + '">' + esc(w) + '</button>';
    }).join('');

    var q = (archiveFilter.q || '').trim().toLowerCase();
    var list = archiveOps.filter(function (o) {
      if (archiveFilter.status !== 'all' && o.status !== archiveFilter.status) return false;
      if (archiveFilter.worker !== 'all' && o.workers.indexOf(archiveFilter.worker) === -1) return false;
      if (!q) return true;
      var hay = [o.id, o.title, o.summary].concat(o.workers, o.details).join(' ').toLowerCase();
      return hay.indexOf(q) !== -1;
    });

    el.archiveList.innerHTML = list.map(opCard).join('');
    el.archiveEmpty.hidden = list.length > 0;
    el.archiveList.hidden = list.length === 0;
  }

  function todayISO() {
    var d = new Date();
    return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  }

  function nextOpId(dateISO) {
    var compact = String(dateISO).replace(/-/g, '').slice(2);
    var prefix = 'OP-' + compact + '-';
    var max = 0;
    archiveOps.forEach(function (o) {
      if (o.id.indexOf(prefix) !== 0) return;
      var n = parseInt(o.id.slice(prefix.length), 10);
      if (isFinite(n) && n > max) max = n;
    });
    return prefix + pad(max + 1);
  }

  function openArchiveForm() {
    el.arcTitle.value = '';
    el.arcDate.value = todayISO();
    el.arcStatus.value = 'open';
    el.arcSummary.value = '';
    el.arcDetails.value = '';
    $$('input[data-arcworker]').forEach(function (c) { c.checked = false; });
    openModal(el.archiveModal);
    setTimeout(function () { try { el.arcTitle.focus({ preventScroll: true }); } catch (e) {} }, 90);
  }

  function saveArchiveRecord(e) {
    e.preventDefault();
    var title = el.arcTitle.value.trim();
    if (!title) { toast('작업 제목을 적어 주세요'); el.arcTitle.focus(); return; }
    var workers = $$('input[data-arcworker]').filter(function (c) { return c.checked; }).map(function (c) { return c.value; });
    if (!workers.length) { toast('워커를 한 명 이상 골라 주세요'); return; }
    var date = el.arcDate.value || todayISO();
    var details = el.arcDetails.value.split('\n').map(function (s) { return s.trim(); }).filter(Boolean).slice(0, 12);
    var rec = {
      id: nextOpId(date), date: date, status: el.arcStatus.value, title: title,
      workers: workers, summary: el.arcSummary.value.trim(), details: details, seed: false
    };
    var saved = readSavedOps();
    saved.push(rec);
    writeSavedOps(saved);
    archiveOps = readArchive();
    archiveFilter = { status: 'all', worker: 'all', q: '' };
    el.archiveSearch.value = '';
    renderArchive();
    closeModal(el.archiveModal);
    toast(rec.id + ' 기록을 보관했어요');
  }

  function changeOpStatus(id, status) {
    if (!ARCHIVE_STATUS[status]) return;
    var saved = readSavedOps();
    var found = false;
    saved.forEach(function (r) { if (r.id === id) { r.status = status; found = true; } });
    if (!found) return;
    writeSavedOps(saved);
    archiveOps = readArchive();
    renderArchive();
    toast('상태를 ' + ARCHIVE_STATUS[status].label + josa(ARCHIVE_STATUS[status].label, 'ro') + ' 바꿨어요');
  }

  function deleteOp(id) {
    var saved = readSavedOps();
    var target = saved.filter(function (r) { return r.id === id; })[0];
    if (!target) return;
    if (!window.confirm('"' + target.title + '" 기록을 지울까요? 되돌릴 수 없어요.')) return;
    writeSavedOps(saved.filter(function (r) { return r.id !== id; }));
    delete archiveOpen[id];
    archiveOps = readArchive();
    renderArchive();
    toast('기록을 지웠어요');
  }

  function runStatsSnapshot() {
    var s = state.runStats;
    if (!s) return null;
    var reasons = [];
    s.fails.forEach(function (f) {
      if (reasons.indexOf(f.reason) === -1) reasons.push(f.reason);
    });
    return {
      engines: s.engines,
      openai: s.calls.openai,
      gemini: s.calls.gemini,
      sim: s.calls.sim,
      fallback: s.fails.length,
      fallbackReasons: reasons.slice(0, 4),
      durationMs: (s.endedAt || Date.now()) - s.startedAt
    };
  }

  /* 회의가 끝나면 ARCHIVE에 회의록 기록을 한 줄 남긴다 */
  function archiveMeeting(entry) {
    if (!entry || !entry.result) return null;
    var st = entry.stats || { engines: {}, openai: 0, gemini: 0, sim: 0, fallback: 0, fallbackReasons: [] };
    var ids = entry.result.participants || [];
    var workers = ids.map(function (pid) {
      return pid === 'gpt' ? '챗GPT·코덱스' : personById(pid).name;
    }).filter(function (w) { return ARCHIVE_WORKERS.indexOf(w) !== -1; });
    if (!workers.length) workers = ['릴라'];
    var engLine = ids.map(function (pid) {
      return personById(pid).name + ' ' + engineBadge((st.engines && st.engines[pid]) || 'sim');
    }).join(' · ');
    var details = [
      '참석 ' + ids.length + '명 · ' + entry.turns + '턴 · 소요 ' + elapsedLabel(st.durationMs || 0),
      '엔진 — ' + engLine,
      '실제 API 호출 ' + ((st.openai || 0) + (st.gemini || 0)) + '건 (OpenAI ' + (st.openai || 0) +
        ' · Gemini ' + (st.gemini || 0) + ') · 시뮬레이터 ' + (st.sim || 0) + '건' +
        (st.fallback ? ' · 폴백 ' + st.fallback + '건' : ''),
      '핵심 결론 — ' + entry.result.verdict
    ];
    if (st.fallbackReasons && st.fallbackReasons.length) {
      details.push('폴백 사유 — ' + st.fallbackReasons.join(', '));
    }
    var rec = {
      id: nextOpId(todayISO()),
      date: todayISO(),
      status: 'done',
      source: 'meeting',
      meetingId: entry.id,
      title: String(entry.topic || '').slice(0, 80),
      workers: workers,
      summary: String(entry.result.verdictSub || entry.result.verdict || '').slice(0, 300),
      details: details.slice(0, 12),
      seed: false
    };
    var saved = readSavedOps();
    saved.push(rec);
    writeSavedOps(saved);
    archiveOps = readArchive();
    renderArchive();
    return rec;
  }

  function renderVigilLive() {
    var box = el.vigilLive;
    if (!box) return;
    var s = state.runStats;
    if (!s) {
      box.className = 'vigil__live is-idle';
      box.innerHTML = '<div class="live__head"><span class="live__eyebrow">LIVE SESSION</span>' +
        '<span class="hud-pill hud-pill--muted">대기</span></div>' +
        '<p class="live__empty">아직 이 브라우저에서 회의를 돌리지 않았어요. 아래 유닛 보드는 <b>샘플</b> 수치이고, ' +
        '회의를 시작하면 이 자리에 실제 API 호출 수와 폴백이 실시간으로 표시됩니다.</p>';
      return;
    }
    var running = s.status === 'running';
    var real = s.calls.openai + s.calls.gemini;
    var pct = s.turns ? Math.min(100, Math.round((s.lines / s.turns) * 100)) : 0;
    var rows = PEOPLE.filter(function (p) { return s.engines[p.id]; }).map(function (p) {
      var prov = s.engines[p.id];
      var calling = s.calling === p.id;
      var last = s.lastProv[p.id];
      var dot = calling ? 'live' : (last ? 'done' : 'wait');
      var txt = calling ? '응답 기다리는 중…' : (last ? '발언 완료' : (running ? '순서 대기' : '발언 없음'));
      return '<li class="live__row live__row--' + dot + '">' +
        '<span class="live__dot" aria-hidden="true"></span>' +
        '<span class="live__who"><b>' + esc(p.name) + '</b><small>' + esc(p.tag) + '</small></span>' +
        '<span class="live__eng eng--' + (prov) + '">' + engineBadge(prov) + '</span>' +
        '<span class="live__state">' + txt + '</span>' +
      '</li>';
    }).join('');
    var reasons = [];
    s.fails.forEach(function (f) {
      var label = f.turn + '턴 ' + f.who + ' · ' + f.reason;
      if (reasons.indexOf(label) === -1) reasons.push(label);
    });
    box.className = 'vigil__live' + (running ? ' is-running' : ' is-done');
    box.innerHTML =
      '<div class="live__head">' +
        '<span class="live__eyebrow">LIVE SESSION</span>' +
        (running ? '<span class="hud-pill">진행 중</span>' : '<span class="hud-pill hud-pill--mint">' + (s.restored ? '마지막 실행' : '완료') + '</span>') +
        '<span class="live__sub">이 브라우저의 실제 실행 기록</span>' +
      '</div>' +
      '<p class="live__topic">「' + esc(s.topic) + '」 · ' + s.turns + '턴 · ' + s.lines + '/' + s.turns + ' 발언</p>' +
      '<div class="live__bar" role="img" aria-label="진행 ' + pct + '%"><span style="width:' + pct + '%"></span></div>' +
      '<ul class="live__counts">' +
        '<li' + (s.calls.openai ? '' : ' class="is-zero"') + '><b>' + s.calls.openai + '</b><span>OpenAI 호출</span></li>' +
        '<li' + (s.calls.gemini ? '' : ' class="is-zero"') + '><b>' + s.calls.gemini + '</b><span>Gemini 호출</span></li>' +
        '<li' + (s.calls.sim ? '' : ' class="is-zero"') + '><b>' + s.calls.sim + '</b><span>시뮬레이터</span></li>' +
        '<li class="live__counts-fail' + (s.fails.length ? ' is-warn' : '') + '"><b>' + s.fails.length + '</b><span>폴백</span></li>' +
      '</ul>' +
      '<ul class="live__rows">' + rows + '</ul>' +
      (reasons.length
        ? '<p class="live__fail">폴백 사유 — ' + esc(reasons.slice(0, 4).join(' / ')) + '</p>'
        : '<p class="live__fail is-ok">' + (real ? '실제 호출 ' + real + '건 · 폴백 없음' : '전원 시뮬레이터로 실행됨 (API 키 없음)') + '</p>');
  }

  function initVigil() {
    el.vigil = $('#vigil');
    el.vigilLive = $('#vigilLive');
    el.vigilStats = $('#vigilStats');
    el.vigilMetaPill = $('#vigilMetaPill');
    el.vigilMetaTask = $('#vigilMetaTask');
    el.vigilMetaBars = $('#vigilMetaBars');
    el.vigilFilters = $('#vigilFilters');
    el.vigilCards = $('#vigilCards');
    el.vigilEmpty = $('#vigilEmpty');
    el.vigilCmd = $('#vigilCmd');
    el.vigilCmdPreview = $('#vigilCmdPreview');
    el.vigilCopyBtn = $('#vigilCopyBtn');
    el.vigilCopyLabel = $('#vigilCopyLabel');
    el.vigilModal = $('#vigilModal');
    el.vigilModalTitle = $('#vigilModalTitle');
    el.vigilForm = $('#vigilForm');
    el.vigilEditId = $('#vigilEditId');
    el.vigilEditName = $('#vigilEditName');
    el.vigilStatus = $('#vigilStatus');
    el.vigilTask = $('#vigilTask');
    el.vigilPct1 = $('#vigilPct1');
    el.vigilPct2 = $('#vigilPct2');
    el.vigilCap1 = $('#vigilCap1');
    el.vigilCap2 = $('#vigilCap2');
    el.vigilLabel1 = $('#vigilLabel1');
    el.vigilLabel2 = $('#vigilLabel2');

    vigilBoard = readVigil();
    renderVigil();
    renderVigilLive();
    updateCmdPreview();

    el.vigilFilters.addEventListener('click', function (e) {
      var chip = e.target.closest('[data-vfilter]');
      if (!chip) return;
      vigilFilter = chip.getAttribute('data-vfilter');
      renderVigil();
    });
    el.vigilCards.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-vedit]');
      if (!btn) return;
      openVigilEditor(btn.getAttribute('data-vedit'));
    });
    $('#vigilMetaEdit').addEventListener('click', function () { openVigilEditor('meta'); });
    el.vigilCmd.addEventListener('input', updateCmdPreview);
    el.vigilCopyBtn.addEventListener('click', copyTeamleadCmd);
    el.vigilForm.addEventListener('submit', saveVigilEditor);
    $('#vigilResetBtn').addEventListener('click', resetVigilEditor);
  }

  function initArchive() {
    el.archive = $('#archive');
    el.archiveStats = $('#archiveStats');
    el.archiveSearch = $('#archiveSearch');
    el.archiveStatusFilters = $('#archiveStatusFilters');
    el.archiveWorkerFilters = $('#archiveWorkerFilters');
    el.archiveList = $('#archiveList');
    el.archiveEmpty = $('#archiveEmpty');
    el.archiveModal = $('#archiveModal');
    el.archiveForm = $('#archiveForm');
    el.archiveFilterNote = $('#archiveFilterNote');
    el.arcTitle = $('#arcTitle');
    el.arcDate = $('#arcDate');
    el.arcStatus = $('#arcStatus');
    el.arcSummary = $('#arcSummary');
    el.arcDetails = $('#arcDetails');
    el.arcWorkers = $('#arcWorkers');

    el.arcWorkers.innerHTML = ARCHIVE_WORKERS.map(function (w) {
      return '<label><input type="checkbox" value="' + esc(w) + '" data-arcworker> ' + esc(w) + '</label>';
    }).join('');

    archiveOps = readArchive();
    renderArchive();

    $('#archiveAddBtn').addEventListener('click', openArchiveForm);
    el.archive.addEventListener('click', function (e) {
      if (e.target.closest && e.target.closest('#archiveClearWorker')) {
        archiveFilter.worker = 'all';
        renderArchive();
      }
    });
    el.archiveForm.addEventListener('submit', saveArchiveRecord);
    el.archiveSearch.addEventListener('input', function () {
      archiveFilter.q = el.archiveSearch.value;
      renderArchive();
    });
    el.archiveStatusFilters.addEventListener('click', function (e) {
      var chip = e.target.closest('[data-afilter]');
      if (!chip) return;
      archiveFilter.status = chip.getAttribute('data-afilter');
      renderArchive();
    });
    el.archiveWorkerFilters.addEventListener('click', function (e) {
      var chip = e.target.closest('[data-wfilter]');
      if (!chip) return;
      var w = chip.getAttribute('data-wfilter');
      archiveFilter.worker = archiveFilter.worker === w ? 'all' : w;
      renderArchive();
    });
    el.archiveList.addEventListener('click', function (e) {
      var detail = e.target.closest('[data-opdetail]');
      if (detail) {
        var id = detail.getAttribute('data-opdetail');
        archiveOpen[id] = !archiveOpen[id];
        renderArchive();
        return;
      }
      var del = e.target.closest('[data-opdel]');
      if (del) deleteOp(del.getAttribute('data-opdel'));
      var meet = e.target.closest('[data-opmeeting]');
      if (meet) loadHistoryEntry(meet.getAttribute('data-opmeeting'));
    });
    el.archiveList.addEventListener('change', function (e) {
      var sel = e.target.closest('[data-opstatus]');
      if (sel) changeOpStatus(sel.getAttribute('data-opstatus'), sel.value);
    });
  }

  /* ─────────────────────────────────────────
     10-D. 문서·보고서 허브 (HUB) — v38
     로컬 문서(.md/.txt/.json/.csv/.html) 불러오기·검색·보관,
     5인 회의 안건 전송, 챗지피티/코덱스 전달용 복붙, AI 3줄 요약·리스크 체크,
     Google Drive(GIS 토큰 클라이언트) 최근 문서 불러오기.
     ───────────────────────────────────────── */
  var HUB_KEY = 'lila-hub-docs-v1';
  var HUB_ACTIVE_KEY = 'lila-hub-active-v1';
  var DRIVE_CLIENT_KEY = 'lila-drive-client-v1';
  var HUB_ALLOWED = ['md', 'markdown', 'txt', 'json', 'csv', 'tsv', 'html', 'htm', 'log'];
  var HUB_MAX_CHARS = 120000;
  var HUB_MAX_DOCS = 15;
  var HUB_DELIVERY_CHARS = 12000;
  var hubDocs = [];
  var hubActiveId = '';
  var hubAiBusy = false;
  var hubAiError = '';
  var driveToken = '';
  var driveTokenExp = 0;
  var driveClient = null;
  var driveClientIdInUse = '';
  var driveFiles = [];
  var driveLoading = false;
  var gisLoader = null;

  function hubExtOf(name) {
    var m = /\.([A-Za-z0-9]+)$/.exec(String(name || '').trim());
    return m ? m[1].toLowerCase() : '';
  }
  function hubIsAllowed(name, mime) {
    var ext = hubExtOf(name);
    if (HUB_ALLOWED.indexOf(ext) !== -1) return true;
    var m = String(mime || '');
    return /^text\//i.test(m) || /json|csv|markdown/i.test(m);
  }
  function hubSourceLabel(s) {
    if (s === 'drive') return 'Google Drive';
    if (s === 'paste') return '직접 붙여넣기';
    return '로컬 파일';
  }
  function hubProviderLabel(p) {
    if (p === 'openai') return 'OpenAI';
    if (p === 'gemini') return 'Gemini';
    if (p === 'local') return '로컬 간이 분석';
    return String(p || '');
  }
  function hubDateLabel(iso) {
    if (!iso) return '';
    var d = new Date(iso);
    if (isNaN(d.getTime())) return '';
    return d.getFullYear() + '.' + pad(d.getMonth() + 1) + '.' + pad(d.getDate()) + ' ' + pad(d.getHours()) + ':' + pad(d.getMinutes());
  }

  function readHubDocs() {
    var raw = safeJSON(HUB_KEY, []);
    if (!Array.isArray(raw)) return [];
    return raw.filter(function (d) {
      return d && d.id && d.name && typeof d.content === 'string';
    }).map(function (d) {
      return {
        id: String(d.id), name: String(d.name), ext: String(d.ext || hubExtOf(d.name) || 'txt'),
        source: d.source || 'local', size: Number(d.size) || d.content.length,
        content: d.content, addedAt: d.addedAt || new Date().toISOString(),
        modifiedAt: d.modifiedAt || '', driveId: d.driveId || '',
        ai: (d.ai && d.ai.text) ? { text: String(d.ai.text), provider: String(d.ai.provider || ''), at: d.ai.at || '' } : null
      };
    });
  }
  function writeHubDocs() {
    var list = hubDocs.slice(0, HUB_MAX_DOCS);
    for (var guard = 0; guard < 40; guard++) {
      try {
        localStorage.setItem(HUB_KEY, JSON.stringify(list));
        hubDocs = list;
        return true;
      } catch (e) {
        if (list.length > 1) { list.pop(); continue; }
        if (list.length === 1 && list[0].content.length > 20000) {
          var half = Math.floor(list[0].content.length / 2);
          var copy = {};
          for (var k in list[0]) if (Object.prototype.hasOwnProperty.call(list[0], k)) copy[k] = list[0][k];
          copy.content = String(copy.content).slice(0, half);
          list[0] = copy;
          continue;
        }
        toast('브라우저 저장 공간이 부족해 문서를 저장하지 못했어요');
        return false;
      }
    }
    return false;
  }

  function addHubDoc(input) {
    var content = String(input.content == null ? '' : input.content);
    var truncated = content.length > HUB_MAX_CHARS;
    if (truncated) content = content.slice(0, HUB_MAX_CHARS);
    var name = String(input.name || '문서.txt').trim().slice(0, 120) || '문서.txt';
    var ext = hubExtOf(name) || String(input.ext || 'txt').toLowerCase();
    var source = input.source || 'local';
    var existing = null;
    for (var i = 0; i < hubDocs.length; i++) {
      if (hubDocs[i].name === name && hubDocs[i].source === source) { existing = hubDocs[i]; break; }
    }
    var doc;
    if (existing) {
      doc = existing;
      doc.content = content;
      doc.size = content.length;
      doc.ext = ext;
      doc.addedAt = new Date().toISOString();
      if (input.modifiedAt) doc.modifiedAt = input.modifiedAt;
      if (input.driveId) doc.driveId = input.driveId;
      doc.ai = null;
      hubDocs = [doc].concat(hubDocs.filter(function (d) { return d.id !== doc.id; }));
    } else {
      doc = {
        id: 'doc-' + Date.now().toString(36) + '-' + Math.floor(Math.random() * 900 + 100),
        name: name, ext: ext, source: source,
        size: content.length, content: content,
        addedAt: new Date().toISOString(), modifiedAt: input.modifiedAt || '',
        driveId: input.driveId || '', ai: null
      };
      hubDocs.unshift(doc);
    }
    if (hubDocs.length > HUB_MAX_DOCS) hubDocs = hubDocs.slice(0, HUB_MAX_DOCS);
    hubActiveId = doc.id;
    hubAiError = '';
    try { localStorage.setItem(HUB_ACTIVE_KEY, hubActiveId); } catch (e) {}
    writeHubDocs();
    if (truncated) toast('문서가 길어 앞 ' + HUB_MAX_CHARS.toLocaleString() + '자만 보관했어요');
    return doc;
  }

  function hubReadFileText(file) {
    if (file && typeof file.text === 'function') return file.text();
    return new Promise(function (resolve, reject) {
      var fr = new FileReader();
      fr.onload = function () { resolve(String(fr.result || '')); };
      fr.onerror = function () { reject(fr.error || new Error('READ')); };
      fr.readAsText(file);
    });
  }
  async function hubLoadFiles(fileList) {
    var files = Array.prototype.slice.call(fileList || []);
    if (!files.length) return;
    var ok = 0, skipped = 0;
    for (var i = 0; i < files.length; i++) {
      var f = files[i];
      if (!hubIsAllowed(f.name, f.type)) { skipped++; continue; }
      try {
        var text = await hubReadFileText(f);
        addHubDoc({
          name: f.name, content: text, source: 'local',
          modifiedAt: f.lastModified ? new Date(f.lastModified).toISOString() : ''
        });
        ok++;
      } catch (e) { skipped++; }
    }
    renderHub();
    if (ok && skipped) toast(ok + '개 문서를 허브에 보관했어요 · ' + skipped + '개는 지원하지 않아 건너뜀');
    else if (ok) toast(ok + '개 문서를 허브에 보관했어요');
    else if (skipped) toast('지원하지 않는 파일이에요 (.md .txt .json .csv .html .log)');
  }

  function hubActiveDoc() {
    for (var i = 0; i < hubDocs.length; i++) if (hubDocs[i].id === hubActiveId) return hubDocs[i];
    return null;
  }
  function hubQuery() {
    return el.hubSearch ? String(el.hubSearch.value || '').trim() : '';
  }
  function hubUpdateCounts() {
    var n = hubDocs.length;
    if (el.hubBadge) { el.hubBadge.hidden = !n; el.hubBadge.textContent = String(n); }
    if (el.hubCountPill) el.hubCountPill.textContent = '문서 ' + n + '개';
  }
  function hubEscapeRegExp(s) {
    return String(s).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }
  function hubPreviewHTML(text, query) {
    var q = String(query || '').slice(0, 80);
    if (!q) return esc(text);
    var re;
    try { re = new RegExp(hubEscapeRegExp(q), 'gi'); } catch (e) { return esc(text); }
    var out = '', last = 0, m, count = 0;
    while (count < 300 && (m = re.exec(text))) {
      if (!m[0].length) { re.lastIndex++; continue; }
      if (m.index < last) { re.lastIndex = last; continue; }
      out += esc(text.slice(last, m.index)) + '<mark>' + esc(m[0]) + '</mark>';
      last = m.index + m[0].length;
      count++;
    }
    out += esc(text.slice(last));
    return out;
  }

  function renderHubList() {
    if (!el.hubList) return;
    var q = hubQuery().toLowerCase();
    var list = hubDocs.filter(function (d) {
      if (!q) return true;
      return d.name.toLowerCase().indexOf(q) !== -1 || d.content.toLowerCase().indexOf(q) !== -1;
    });
    if (el.hubListCount) el.hubListCount.textContent = String(list.length);
    if (!hubDocs.length) {
      el.hubList.innerHTML = '';
      if (el.hubEmpty) { el.hubEmpty.hidden = false; el.hubEmpty.textContent = '아직 불러온 문서가 없어요. 위에서 파일을 불러와 보세요.'; }
      return;
    }
    if (!list.length) {
      el.hubList.innerHTML = '';
      if (el.hubEmpty) { el.hubEmpty.hidden = false; el.hubEmpty.textContent = '검색어에 맞는 문서가 없어요.'; }
      return;
    }
    if (el.hubEmpty) el.hubEmpty.hidden = true;
    el.hubList.innerHTML = list.map(function (d) {
      var meta = (d.size || d.content.length).toLocaleString() + '자 · ' + hubSourceLabel(d.source) +
        (d.ai ? ' · <span class="hub__item-ai">AI 분석✓</span>' : '');
      return '<li class="hub__item-row">' +
        '<button type="button" class="hub__item' + (d.id === hubActiveId ? ' is-on' : '') + '" data-hub-id="' + esc(d.id) + '">' +
          '<span class="hub__item-name"><span class="hub__ext">' + esc(d.ext || 'txt') + '</span><b>' + esc(d.name) + '</b></span>' +
          '<span class="hub__item-meta">' + meta + '</span>' +
        '</button>' +
        '<button type="button" class="hub__item-del" data-hub-del="' + esc(d.id) + '" aria-label="' + esc(d.name) + ' 삭제" title="삭제">✕</button>' +
      '</li>';
    }).join('');
  }

  function renderHubAiOut(doc) {
    var box = el.hubAiOut;
    if (!box) return;
    if (doc && hubAiError) {
      box.hidden = false;
      box.innerHTML =
        '<div class="hub__aiout-head"><b>AI 3줄 요약 / 리스크 체크</b><span class="hud-pill hud-pill--amber">실패</span></div>' +
        '<pre class="hub__aiout-body">' + esc(hubAiError) + '</pre>';
      return;
    }
    if (doc && doc.ai && doc.ai.text) {
      box.hidden = false;
      box.innerHTML =
        '<div class="hub__aiout-head">' +
          '<b>AI 3줄 요약 / 리스크 체크</b>' +
          '<span class="hud-pill' + (doc.ai.provider === 'local' ? ' hud-pill--amber' : ' hud-pill--mint') + '">' + esc(hubProviderLabel(doc.ai.provider)) + '</span>' +
          (doc.ai.at ? '<span class="hud-pill hud-pill--muted">' + esc(hubDateLabel(doc.ai.at)) + '</span>' : '') +
          '<button type="button" class="hud-btn hud-btn--ghost" id="hubAiCopyBtn">복사</button>' +
        '</div>' +
        '<pre class="hub__aiout-body">' + esc(doc.ai.text) + '</pre>';
      var copyBtn = box.querySelector('#hubAiCopyBtn');
      if (copyBtn) copyBtn.addEventListener('click', function () {
        hubCopyText(doc.ai.text, copyBtn, 'AI 요약을 복사했어요');
      });
      return;
    }
    box.hidden = true;
    box.innerHTML = '';
  }

  function renderHubDoc() {
    if (!el.hubDocBody) return;
    var doc = hubActiveDoc();
    if (!doc) {
      el.hubDocBody.hidden = true;
      if (el.hubDocEmpty) el.hubDocEmpty.hidden = false;
      return;
    }
    if (el.hubDocEmpty) el.hubDocEmpty.hidden = true;
    el.hubDocBody.hidden = false;
    el.hubDocName.textContent = doc.name;
    var meta = [(doc.ext || 'txt').toUpperCase(), (doc.size || doc.content.length).toLocaleString() + '자', hubSourceLabel(doc.source)];
    if (doc.modifiedAt) meta.push('원본 수정 ' + hubDateLabel(doc.modifiedAt));
    meta.push('불러온 시각 ' + hubDateLabel(doc.addedAt));
    el.hubDocMeta.textContent = meta.join(' · ');
    el.hubPreview.innerHTML = hubPreviewHTML(doc.content, hubQuery());
    el.hubPreview.scrollTop = 0;
    renderHubAiOut(doc);
    if (el.hubAiBtn) {
      el.hubAiBtn.disabled = hubAiBusy;
      el.hubAiBtn.textContent = hubAiBusy ? '✨ AI 분석 중…' : '✨ AI 3줄 요약 / 리스크 체크';
    }
  }

  function renderHub() {
    hubUpdateCounts();
    if (!el.hub) return;
    renderHubList();
    renderHubDoc();
  }

  function hubSelect(id) {
    hubActiveId = id;
    hubAiError = '';
    try { localStorage.setItem(HUB_ACTIVE_KEY, id || ''); } catch (e) {}
    renderHub();
  }
  function hubDelete(id, skipConfirm) {
    var doc = null;
    hubDocs.forEach(function (d) { if (d.id === id) doc = d; });
    if (!doc) return;
    if (!skipConfirm && !window.confirm('「' + doc.name + '」 문서를 허브에서 삭제할까요?')) return;
    hubDocs = hubDocs.filter(function (d) { return d.id !== id; });
    if (hubActiveId === id) {
      hubActiveId = hubDocs.length ? hubDocs[0].id : '';
      try { localStorage.setItem(HUB_ACTIVE_KEY, hubActiveId); } catch (e) {}
    }
    writeHubDocs();
    hubAiError = '';
    renderHub();
    toast('문서를 삭제했어요');
  }
  function hubAddPaste() {
    if (!el.hubPasteText) return;
    var text = String(el.hubPasteText.value || '');
    if (!text.trim()) { toast('붙여넣을 문서 내용을 먼저 적어 주세요'); el.hubPasteText.focus(); return; }
    var name = String(el.hubPasteName.value || '').trim();
    if (!name) name = '붙여넣은문서-' + shortDate(new Date()) + '.txt';
    if (!hubExtOf(name)) name += '.txt';
    addHubDoc({ name: name, content: text, source: 'paste' });
    el.hubPasteName.value = '';
    el.hubPasteText.value = '';
    renderHub();
    toast('「' + name + '」을 허브에 보관했어요');
  }

  function hubCopyText(text, btn, msg) {
    var done = function () {
      if (btn) flashCopy(btn);
      toast(msg);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, function () { fallbackCopy(text, done); });
    } else {
      fallbackCopy(text, done);
    }
  }

  function hubDeliveryText(doc) {
    var out = [];
    out.push('📄 [5인 회의실 HUB 전달 문서]');
    out.push('문서명: ' + doc.name);
    out.push('형식: ' + String(doc.ext || 'txt').toUpperCase() + ' · ' + (doc.size || doc.content.length).toLocaleString() +
      '자 · 출처: ' + hubSourceLabel(doc.source) + ' · 불러온 시각: ' + hubDateLabel(doc.addedAt));
    if (doc.modifiedAt) out.push('원본 수정: ' + hubDateLabel(doc.modifiedAt));
    if (doc.ai && doc.ai.text) {
      out.push('');
      out.push('── AI 요약·리스크 체크 (' + hubProviderLabel(doc.ai.provider) + ') ──');
      out.push(String(doc.ai.text).trim());
    }
    out.push('');
    out.push('── 문서 원문 ──');
    var body = doc.content;
    if (body.length > HUB_DELIVERY_CHARS) {
      out.push(body.slice(0, HUB_DELIVERY_CHARS));
      out.push('… (이하 생략 · 원문 ' + body.length.toLocaleString() + '자 중 앞 ' + HUB_DELIVERY_CHARS.toLocaleString() + '자)');
    } else {
      out.push(body);
    }
    out.push('');
    out.push('── 요청 ──');
    out.push('위 문서를 검토해서 ①핵심 결론 ②리스크·누락·확인 필요 ③다음 액션을 짧게 정리해줘.');
    return out.join('\n');
  }
  function hubCopyDelivery(btn) {
    var doc = hubActiveDoc();
    if (!doc) return;
    hubCopyText(hubDeliveryText(doc), btn, '챗지피티/코덱스 전달용 포맷을 복사했어요');
  }

  function hubSendToMeeting() {
    var doc = hubActiveDoc();
    if (!doc) return;
    if (state.running) { toast('회의가 진행 중이에요. 끝나거나 건너뛰기 후에 보내 주세요'); return; }
    var title = doc.name.replace(/\.[^.]+$/, '');
    var first = '';
    var lines = doc.content.replace(/\r/g, '').split('\n');
    for (var i = 0; i < lines.length; i++) {
      var l = lines[i].replace(/^[#>*\-\s`]+/, '').trim();
      if (l.length >= 4) { first = l.slice(0, 30); break; }
    }
    var topic = ('문서 검토: ' + title + (first ? ' — ' + first : '')).slice(0, 90);
    var hasReal = false;
    ALL_IDS.forEach(function (id) { if (engineResolve(id) !== 'sim') hasReal = true; });
    state.docContext = { id: doc.id, name: doc.name, content: doc.content };
    el.topic.value = topic;
    setView('basic');
    toast(hasReal ? '5인 회의를 문서 검토 안건으로 시작합니다' : 'API 키가 없어 시뮬레이터로 진행해요 · 키를 넣으면 5인이 이 문서를 실제로 검토합니다');
    runMeeting(topic, state.turns, state.members.slice());
  }

  function hubLocalSummary(text) {
    var clean = String(text || '').replace(/\r/g, '');
    var rawLines = clean.split('\n').map(function (l) {
      return l.replace(/^[#>*\-\s`]+/, '').replace(/\s+/g, ' ').trim();
    }).filter(function (l) { return l.length >= 4; });
    var picks = [], seen = {};
    for (var i = 0; i < rawLines.length && picks.length < 3; i++) {
      var l = rawLines[i];
      if (seen[l]) continue;
      seen[l] = true;
      picks.push(l.length > 96 ? l.slice(0, 96) + '…' : l);
    }
    if (!picks.length) picks.push('내용이 비어 있거나 읽을 수 있는 줄이 없어요.');
    var riskLines = [];
    var riskRe = /(에러|오류|실패|경고|위험|리스크|손실|중단|보류|미확인|미검증|누락|확인\s*필요|TODO|FIXME|FAIL|ERROR|WARN|CRITICAL|BLOCKED|exception)/i;
    var src = clean.split(/\n+/);
    for (var j = 0; j < src.length && riskLines.length < 4; j++) {
      var rl = src[j].trim();
      var headingText = rl.replace(/^#{1,6}\s*/, '');
      var isShortHeading = /^#{1,6}\s/.test(rl) && headingText.length <= 14;
      if (!isShortHeading && rl.length >= 4 && riskRe.test(rl)) riskLines.push(rl.length > 110 ? rl.slice(0, 110) + '…' : rl);
    }
    var out = [];
    out.push('[로컬 간이 분석] API 키가 없어 규칙 기반으로 요약했어요. 정밀한 3줄 요약·리스크 검토는 API 연결에서 OpenAI 또는 Gemini 키를 넣으면 실제 AI가 합니다.');
    out.push('');
    out.push('요약:');
    picks.forEach(function (p) { out.push('- ' + p); });
    out.push('');
    out.push('리스크 체크:');
    if (riskLines.length) riskLines.forEach(function (r) { out.push('- ⚠️ ' + r); });
    else out.push('- 뚜렷한 위험·오류 키워드는 찾지 못했어요. 숫자와 기간의 근거는 직접 확인하세요.');
    out.push('');
    out.push('확인 필요:');
    out.push('- ' + (/\d/.test(clean) ? '문서에 나온 숫자·기간이 최신 원본과 같은지 확인하세요.' : '문서에 수치·출처가 적혀 있지 않아 판단 근거를 따로 확인해야 해요.'));
    return out.join('\n');
  }

  async function hubAiCheck() {
    var doc = hubActiveDoc();
    if (!doc || hubAiBusy) return;
    hubAiError = '';
    var prov = keyOf('openai') ? 'openai' : (keyOf('gemini') ? 'gemini' : '');
    hubAiBusy = true;
    if (el.hubAiBtn) { el.hubAiBtn.disabled = true; el.hubAiBtn.textContent = '✨ AI 분석 중…'; }
    if (el.hubAiOut) {
      el.hubAiOut.hidden = false;
      el.hubAiOut.innerHTML =
        '<div class="hub__aiout-head"><b>AI 3줄 요약 / 리스크 체크</b><span class="hud-pill hud-pill--amber">' +
          (prov ? hubProviderLabel(prov) + ' 호출 중…' : '로컬 분석 중…') + '</span></div>' +
        '<pre class="hub__aiout-body">' +
          (prov ? '연결된 ' + hubProviderLabel(prov) + ' 키로 문서를 읽고 요약·리스크를 정리하는 중입니다…'
                : 'API 키가 없어 로컬 규칙으로 요약합니다…') +
        '</pre>';
    }
    try {
      if (!prov) {
        await wait(260);
        doc.ai = { text: hubLocalSummary(doc.content), provider: 'local', at: new Date().toISOString() };
      } else {
        var system = '너는 문서 검수 조수야. 아래 문서를 읽고 반드시 이 형식으로만 한국어로 답해.\n' +
          '요약:\n- (핵심 한 줄)\n- (핵심 한 줄)\n- (핵심 한 줄)\n' +
          '리스크 체크:\n- ⚠️ (위험·누락·모순 — 문서의 근거를 짚고 대응 한 줄. 최대 4개, 없으면 "- 특이 리스크 없음")\n' +
          '확인 필요:\n- (문서에 없는 숫자·근거·누락된 항목, 없으면 "- 없음")\n' +
          '군더더기, 인사, 머리말은 쓰지 마.';
        var user = '문서명: ' + doc.name + ' (' + doc.content.length.toLocaleString() + '자)\n\n' + doc.content.slice(0, 14000) +
          (doc.content.length > 14000 ? '\n…(이하 생략)' : '');
        var text = await callEngine(prov, system, user, {
          maxTokens: prov === 'openai' ? 900 : 3200,
          timeout: 45000,
          detached: true
        });
        doc.ai = { text: String(text).trim().slice(0, 8000), provider: prov, at: new Date().toISOString() };
      }
      writeHubDocs();
      toast(doc.ai.provider === 'local' ? '로컬 간이 요약을 만들었어요 · API 키를 넣으면 실제 AI가 분석합니다' : 'AI 3줄 요약 / 리스크 체크를 저장했어요');
    } catch (err) {
      var reason = reasonOf(err);
      hubAiError = '실제 AI 호출에 실패했어요 · ' + reason + (detailOf(err) ? ' — ' + detailOf(err) : '') +
        '\n문서를 다시 고른 뒤 한 번 더 시도하거나, API 연결에서 키·모델을 확인해 주세요.';
      toast('AI 요약 호출 실패 · ' + reason);
    } finally {
      hubAiBusy = false;
      renderHubDoc();
    }
  }

  /* ── Google Drive (Google Identity Services 토큰 클라이언트) ── */
  function driveReadClientId() {
    try { return localStorage.getItem(DRIVE_CLIENT_KEY) || ''; } catch (e) { return ''; }
  }
  function driveWriteClientId(v) {
    try { localStorage.setItem(DRIVE_CLIENT_KEY, String(v || '').trim()); } catch (e) {}
  }
  function driveSetStatus(text, tone) {
    if (!el.driveStatus) return;
    el.driveStatus.textContent = text;
    el.driveStatus.className = tone ? 'is-' + tone : '';
  }
  function driveRenderStatus() {
    if (driveToken && driveTokenExp > Date.now()) {
      var d = new Date(driveTokenExp);
      driveSetStatus('드라이브 연결됨 · 읽기 전용 · 토큰 만료 ' + pad(d.getHours()) + ':' + pad(d.getMinutes()) + ' (브라우저 메모리에만 유지)', 'ok');
      if (el.driveRefreshBtn) el.driveRefreshBtn.hidden = false;
    } else if (driveToken) {
      driveToken = '';
      driveSetStatus('드라이브 연결이 만료됐어요. ‘드라이브 연결’을 다시 눌러 주세요.', 'fail');
    }
  }
  function loadGis() {
    if (window.google && window.google.accounts && window.google.accounts.oauth2) return Promise.resolve();
    if (gisLoader) return gisLoader;
    gisLoader = new Promise(function (resolve, reject) {
      var s = document.createElement('script');
      s.src = 'https://accounts.google.com/gsi/client';
      s.async = true;
      s.defer = true;
      s.onload = function () { resolve(); };
      s.onerror = function () { gisLoader = null; reject(new Error('GIS_LOAD')); };
      document.head.appendChild(s);
    });
    return gisLoader;
  }
  function driveConnect() {
    if (!el.driveClientId) return;
    var cid = String(el.driveClientId.value || '').trim();
    if (!cid) {
      toast('Google OAuth Client ID를 먼저 넣어 주세요 · ‘1회 설정 가이드’를 눌러 확인할 수 있어요');
      el.driveClientId.focus();
      return;
    }
    if (cid.indexOf('.apps.googleusercontent.com') === -1) {
      toast('Client ID는 …apps.googleusercontent.com 형태예요');
      el.driveClientId.focus();
      return;
    }
    driveWriteClientId(cid);
    driveSetStatus('Google 로그인 창을 준비하는 중…', 'busy');
    loadGis().then(function () {
      if (!window.google || !window.google.accounts || !window.google.accounts.oauth2) {
        driveSetStatus('Google 로그인 스크립트를 사용할 수 없어요. 네트워크를 확인해 주세요.', 'fail');
        return;
      }
      if (!driveClient || driveClientIdInUse !== cid) {
        driveClientIdInUse = cid;
        driveClient = window.google.accounts.oauth2.initTokenClient({
          client_id: cid,
          scope: 'https://www.googleapis.com/auth/drive.readonly',
          callback: function (resp) {
            if (resp && resp.access_token) {
              driveToken = resp.access_token;
              driveTokenExp = Date.now() + (Number(resp.expires_in) || 3600) * 1000;
              driveRenderStatus();
              driveListFiles();
            } else {
              driveSetStatus('드라이브 연결이 취소됐거나 토큰을 받지 못했어요.', 'fail');
            }
          },
          error_callback: function (err) {
            var t = (err && (err.message || err.type)) || '팝업 차단 또는 설정 오류';
            if (/popup/i.test(t)) t = '로그인 팝업이 차단됐어요. 이 사이트의 팝업을 허용해 주세요';
            driveSetStatus('드라이브 연결 실패 · ' + t, 'fail');
          }
        });
      }
      try {
        driveClient.requestAccessToken({ prompt: '' });
      } catch (e) {
        driveSetStatus('드라이브 연결을 시작하지 못했어요 · ' + (e && e.message ? e.message : '알 수 없는 오류'), 'fail');
      }
    }).catch(function () {
      driveSetStatus('Google 로그인 스크립트를 불러오지 못했어요. 네트워크를 확인해 주세요.', 'fail');
    });
  }
  function driveApiFetch(url) {
    return fetch(url, { headers: { Authorization: 'Bearer ' + driveToken } }).then(function (res) {
      if (res.ok) return res;
      return res.text().then(function (t) {
        var msg = '';
        try { var j = JSON.parse(t); msg = (j && j.error && j.error.message) || ''; } catch (x) {}
        var err = new Error(msg || ('HTTP ' + res.status));
        err.status = res.status;
        err.apiMessage = msg;
        throw err;
      });
    });
  }
  function driveTypeLabel(mime, name) {
    if (mime === 'application/vnd.google-apps.document') return 'Google Docs';
    var ext = hubExtOf(name);
    if (ext) return ext.toUpperCase();
    return ({ 'text/plain': 'TXT', 'text/markdown': 'MD', 'application/json': 'JSON', 'text/csv': 'CSV', 'text/html': 'HTML' }[mime]) || '문서';
  }
  function driveRenderList() {
    if (!el.driveList) return;
    el.driveList.hidden = false;
    if (!driveFiles.length) {
      el.driveList.innerHTML = '<p class="hub__drive-empty">불러올 수 있는 최근 문서·마크다운·텍스트·Google Docs가 없어요.</p>';
      return;
    }
    el.driveList.innerHTML = driveFiles.map(function (f) {
      var meta = driveTypeLabel(f.mimeType, f.name) + ' · 수정 ' + hubDateLabel(f.modifiedTime) +
        (f.size ? ' · ' + Number(f.size).toLocaleString() + 'B' : '');
      return '<div class="hub__drive-item">' +
        '<div class="hub__drive-item-info"><b>' + esc(f.name) + '</b><small>' + esc(meta) + '</small></div>' +
        '<button type="button" class="hud-btn" data-drive-import="' + esc(f.id) + '">허브로 불러오기</button>' +
      '</div>';
    }).join('');
  }
  function driveListFiles() {
    if (!driveToken || driveLoading) return;
    driveLoading = true;
    if (el.driveRefreshBtn) el.driveRefreshBtn.disabled = true;
    if (el.driveList) {
      el.driveList.hidden = false;
      el.driveList.innerHTML = '<p class="hub__drive-empty">드라이브에서 최근 문서를 찾는 중…</p>';
    }
    var q = "trashed = false and (" +
      "mimeType = 'application/vnd.google-apps.document' or " +
      "mimeType = 'text/markdown' or mimeType = 'text/plain' or mimeType = 'application/json' or " +
      "mimeType = 'text/csv' or mimeType = 'text/html' or " +
      "name contains '.md' or name contains '.markdown' or name contains '.txt' or name contains '.json' or " +
      "name contains '.csv' or name contains '.html' or name contains '.log')";
    var params = [
      'q=' + encodeURIComponent(q),
      'orderBy=' + encodeURIComponent('modifiedTime desc'),
      'pageSize=20',
      'fields=' + encodeURIComponent('files(id,name,mimeType,modifiedTime,size,webViewLink)'),
      'supportsAllDrives=true',
      'includeItemsFromAllDrives=true'
    ].join('&');
    driveApiFetch('https://www.googleapis.com/drive/v3/files?' + params)
      .then(function (res) { return res.json(); })
      .then(function (data) {
        driveFiles = (data && data.files) || [];
        driveLoading = false;
        if (el.driveRefreshBtn) el.driveRefreshBtn.disabled = false;
        driveRenderList();
      })
      .catch(function (err) {
        driveLoading = false;
        if (el.driveRefreshBtn) el.driveRefreshBtn.disabled = false;
        if (err && err.status === 401) {
          driveToken = '';
          driveSetStatus('드라이브 연결이 만료됐어요. ‘드라이브 연결’을 다시 눌러 주세요.', 'fail');
        } else {
          driveSetStatus('드라이브 목록을 불러오지 못했어요 · ' + reasonOf(err) + (detailOf(err) ? ' — ' + detailOf(err) : ''), 'fail');
        }
        if (el.driveList) {
          el.driveList.hidden = false;
          el.driveList.innerHTML = '<p class="hub__drive-empty">목록을 불러오지 못했어요. 잠시 후 ‘새로고침’을 눌러 보세요.</p>';
        }
      });
  }
  async function driveImport(id, btn) {
    var file = null;
    driveFiles.forEach(function (f) { if (f.id === id) file = f; });
    if (!file) return;
    if (!driveToken || driveTokenExp <= Date.now()) {
      driveSetStatus('드라이브 연결이 만료됐어요. ‘드라이브 연결’을 다시 눌러 주세요.', 'fail');
      toast('드라이브 연결이 만료됐어요. 다시 연결해 주세요');
      return;
    }
    if (btn) { btn.disabled = true; btn.textContent = '가져오는 중…'; }
    try {
      var url = file.mimeType === 'application/vnd.google-apps.document'
        ? 'https://www.googleapis.com/drive/v3/files/' + encodeURIComponent(id) + '/export?mimeType=' + encodeURIComponent('text/plain')
        : 'https://www.googleapis.com/drive/v3/files/' + encodeURIComponent(id) + '?alt=media';
      var res = await driveApiFetch(url);
      var text = await res.text();
      var name = file.name;
      if (file.mimeType === 'application/vnd.google-apps.document' && !hubExtOf(name)) name += '.txt';
      addHubDoc({ name: name, content: text, source: 'drive', modifiedAt: file.modifiedTime || '', driveId: id });
      renderHub();
      toast('「' + name + '」을 드라이브에서 허브로 불러왔어요');
      if (btn) { btn.textContent = '불러옴 ✓'; btn.classList.add('is-done'); }
    } catch (err) {
      if (err && err.status === 401) {
        driveToken = '';
        driveSetStatus('드라이브 연결이 만료됐어요. ‘드라이브 연결’을 다시 눌러 주세요.', 'fail');
      }
      toast('드라이브 문서를 불러오지 못했어요 · ' + reasonOf(err));
      if (btn) { btn.disabled = false; btn.textContent = '다시 시도'; }
    }
  }

  function initHub() {
    el.hub = $('#hub');
    el.hubBadge = $('#hubBadge');
    el.hubCountPill = $('#hubCountPill');
    el.hubDrop = $('#hubDrop');
    el.hubFileInput = $('#hubFileInput');
    el.hubPasteName = $('#hubPasteName');
    el.hubPasteText = $('#hubPasteText');
    el.hubPasteAdd = $('#hubPasteAdd');
    el.hubSearch = $('#hubSearch');
    el.hubList = $('#hubList');
    el.hubListCount = $('#hubListCount');
    el.hubEmpty = $('#hubEmpty');
    el.hubDoc = $('#hubDoc');
    el.hubDocEmpty = $('#hubDocEmpty');
    el.hubDocBody = $('#hubDocBody');
    el.hubDocName = $('#hubDocName');
    el.hubDocMeta = $('#hubDocMeta');
    el.hubDocDelete = $('#hubDocDelete');
    el.hubToMeetingBtn = $('#hubToMeetingBtn');
    el.hubCopyPasteBtn = $('#hubCopyPasteBtn');
    el.hubAiBtn = $('#hubAiBtn');
    el.hubAiOut = $('#hubAiOut');
    el.hubPreview = $('#hubPreview');
    el.driveStatus = $('#driveStatus');
    el.driveClientId = $('#driveClientId');
    el.driveSaveBtn = $('#driveSaveBtn');
    el.driveConnectBtn = $('#driveConnectBtn');
    el.driveRefreshBtn = $('#driveRefreshBtn');
    el.driveList = $('#driveList');
    el.driveGuideBtn = $('#driveGuideBtn');
    el.driveModal = $('#driveModal');

    hubDocs = readHubDocs();
    try { hubActiveId = localStorage.getItem(HUB_ACTIVE_KEY) || ''; } catch (e) { hubActiveId = ''; }
    if (!hubActiveDoc()) hubActiveId = hubDocs.length ? hubDocs[0].id : '';
    if (el.driveClientId) el.driveClientId.value = driveReadClientId();

    if (el.hubDrop && el.hubFileInput) {
      el.hubDrop.addEventListener('click', function () { el.hubFileInput.click(); });
      el.hubDrop.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); el.hubFileInput.click(); }
      });
      el.hubFileInput.addEventListener('change', function () {
        var files = el.hubFileInput.files;
        hubLoadFiles(files).then(function () { try { el.hubFileInput.value = ''; } catch (e) {} });
      });
    }
    if (el.hub) {
      ['dragenter', 'dragover'].forEach(function (ev) {
        el.hub.addEventListener(ev, function (e) {
          e.preventDefault();
          if (el.hubDrop) el.hubDrop.classList.add('is-over');
        });
      });
      el.hub.addEventListener('dragleave', function (e) {
        if (!e.relatedTarget || !el.hub.contains(e.relatedTarget)) {
          if (el.hubDrop) el.hubDrop.classList.remove('is-over');
        }
      });
      el.hub.addEventListener('drop', function (e) {
        e.preventDefault();
        if (el.hubDrop) el.hubDrop.classList.remove('is-over');
        if (e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files.length) hubLoadFiles(e.dataTransfer.files);
      });
    }
    if (el.hubPasteAdd) el.hubPasteAdd.addEventListener('click', hubAddPaste);
    if (el.hubList) {
      el.hubList.addEventListener('click', function (e) {
        var del = e.target.closest('[data-hub-del]');
        if (del) { e.stopPropagation(); hubDelete(del.getAttribute('data-hub-del')); return; }
        var it = e.target.closest('[data-hub-id]');
        if (it) hubSelect(it.getAttribute('data-hub-id'));
      });
    }
    if (el.hubSearch) {
      el.hubSearch.addEventListener('input', function () { renderHubList(); renderHubDoc(); });
    }
    if (el.hubDocDelete) {
      el.hubDocDelete.addEventListener('click', function () {
        var doc = hubActiveDoc();
        if (doc) hubDelete(doc.id);
      });
    }
    if (el.hubToMeetingBtn) el.hubToMeetingBtn.addEventListener('click', hubSendToMeeting);
    if (el.hubCopyPasteBtn) el.hubCopyPasteBtn.addEventListener('click', function () { hubCopyDelivery(el.hubCopyPasteBtn); });
    if (el.hubAiBtn) el.hubAiBtn.addEventListener('click', hubAiCheck);

    if (el.driveSaveBtn) {
      el.driveSaveBtn.addEventListener('click', function () {
        var cid = String(el.driveClientId.value || '').trim();
        driveWriteClientId(cid);
        driveClient = null;
        driveClientIdInUse = '';
        toast(cid ? 'Google OAuth Client ID를 이 브라우저에 저장했어요' : 'Client ID를 비웠어요');
      });
    }
    if (el.driveClientId) {
      el.driveClientId.addEventListener('keydown', function (e) {
        if (e.key === 'Enter') { e.preventDefault(); if (el.driveSaveBtn) el.driveSaveBtn.click(); }
      });
    }
    if (el.driveConnectBtn) el.driveConnectBtn.addEventListener('click', driveConnect);
    if (el.driveRefreshBtn) {
      el.driveRefreshBtn.addEventListener('click', function () {
        if (!driveToken || driveTokenExp <= Date.now()) {
          driveToken = '';
          driveSetStatus('드라이브 연결이 만료됐어요. ‘드라이브 연결’을 다시 눌러 주세요.', 'fail');
          return;
        }
        driveListFiles();
      });
    }
    if (el.driveGuideBtn) el.driveGuideBtn.addEventListener('click', function () { openModal(el.driveModal); });
    if (el.driveList) {
      el.driveList.addEventListener('click', function (e) {
        var btn = e.target.closest('[data-drive-import]');
        if (btn) driveImport(btn.getAttribute('data-drive-import'), btn);
      });
    }

    renderHub();
  }

  function init() {
    el.setup = $('#setup');
    el.topicForm = $('#topicForm');
    el.topic = $('#topic');
    el.startBtn = $('#startBtn');
    el.chips = $('#chips');
    el.membersEl = $('#members');
    el.people = $('#people');
    el.room = $('#room');
    el.thread = $('#thread');
    el.roomFoot = $('#roomFoot');
    el.footNote = $('#footNote');
    el.skipBtn = $('#skipBtn');
    el.meterLabel = $('#meterLabel');
    el.meterFill = $('#meterFill');
    el.turnNow = $('#turnNow');
    el.turnTotal = $('#turnTotal');
    el.resultModal = $('#resultModal');
    el.resultTitle = $('#resultTitle');
    el.adviceTitle = $('#adviceTitle');
    el.resultTopic = $('#resultTopic');
    el.resultMeta = $('#resultMeta');
    el.verdictText = $('#verdictText');
    el.verdictSub = $('#verdictSub');
    el.roadmap = $('#roadmap');
    el.checkpoints = $('#checkpoints');
    el.dissensus = $('#dissensus');
    el.adviceList = $('#adviceList');
    el.guideModal = $('#guideModal');
    el.guideList = $('#guideList');
    el.historyModal = $('#historyModal');
    el.historyList = $('#historyList');
    el.historyCount = $('#historyCount');
    el.clearHistoryBtn = $('#clearHistoryBtn');
    el.toast = $('#toast');
    el.confetti = $('#confetti');
    el.copyBtn = $('#copyBtn');
    el.downloadBtn = $('#downloadBtn');
    el.office = $('#office');
    el.officeSub = $('#officeSub');
    el.officeSeats = $('#officeSeats');
    el.officeProgress = $('#officeProgress');
    el.officeTopic = $('#officeTopic');
    el.officeClock = $('#officeClock');
    el.officeLegend = $('#officeLegend');
    el.motionBtn = $('#motionBtn');
    el.motionLabel = $('#motionLabel');
    el.engineStrip = $('#engineStrip');
    el.runMode = $('#runMode');

    state.runStats = readLastRun();
    initApi();
    initDesk();
    initVigil();
    initArchive();
    initHub();

    renderPeople();
    EMPTY_HTML = el.thread.innerHTML;

    /* 환경 설정 복원 */
    var p = prefs();
    if (p.turns && PLANS[p.turns]) {
      $$('input[name="turns"]').forEach(function (r) { r.checked = Number(r.value) === Number(p.turns); });
      state.turns = Number(p.turns);
    }
    if (p.pace) {
      $$('input[name="pace"]').forEach(function (r) { r.checked = r.value === p.pace; });
      state.pace = p.pace;
    }
    if (Array.isArray(p.members) && p.members.length >= 2) {
      state.members = ALL_IDS.filter(function (id) { return p.members.indexOf(id) !== -1; });
      if (state.members.length < 2) state.members = ALL_IDS.slice();
    }
    renderMembers();
    el.turnTotal.textContent = String(state.turns);

    /* 오피스 뷰 · 모션 */
    renderOffice();
    var reduceMotion = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    setMotion(typeof p.motion === 'boolean' ? p.motion : !reduceMotion);
    setView(p.view || 'basic');
    officeHome();
    officeClockTick();
    setInterval(officeClockTick, 1000);

    $$('.viewswitch__btn').forEach(function (btn) {
      btn.addEventListener('click', function () { setView(btn.getAttribute('data-view')); });
    });
    if (el.motionBtn) {
      el.motionBtn.addEventListener('click', function () { setMotion(!state.motion); });
    }

    /* 오피스 자리 클릭 → ARCHIVE 워커 필터 */
    if (el.officeSeats) {
      el.officeSeats.addEventListener('click', function (e) {
        var seat = e.target.closest('[data-seat]');
        if (seat) openWorkerArchive(seat.getAttribute('data-seat'));
      });
      el.officeSeats.addEventListener('keydown', function (e) {
        if (e.key !== 'Enter' && e.key !== ' ') return;
        var seat = e.target.closest('[data-seat]');
        if (!seat) return;
        e.preventDefault();
        openWorkerArchive(seat.getAttribute('data-seat'));
      });
    }

    /* 칩 */
    el.chips.innerHTML = CHIPS.map(function (t, i) {
      return '<button type="button" class="chip" data-i="' + i + '">' + esc(t) + '</button>';
    }).join('');

    el.chips.addEventListener('click', function (e) {
      var btn = e.target.closest('.chip');
      if (!btn || state.running) return;
      el.topic.value = CHIPS[Number(btn.getAttribute('data-i'))];
      startFromInput();
    });

    /* 참가자 토글 */
    el.membersEl.addEventListener('click', function (e) {
      var btn = e.target.closest('.member');
      if (!btn || state.running) return;
      toggleMember(btn.getAttribute('data-member'));
    });

    /* 시작 */
    el.topicForm.addEventListener('submit', function (e) {
      e.preventDefault();
      startFromInput();
    });

    $$('input[name="turns"]').forEach(function (r) {
      r.addEventListener('change', function () {
        state.turns = Number(r.value);
        savePrefs();
        setMeter(0, state.turns, '대기 중');
      });
    });
    $$('input[name="pace"]').forEach(function (r) {
      r.addEventListener('change', function () { state.pace = r.value; savePrefs(); });
    });

    el.skipBtn.addEventListener('click', skipAll);
    $('#newMeetingBtn').addEventListener('click', newMeeting);
    $('#openMinutesBtn').addEventListener('click', function () {
      if (state.result) openResult(state.result, state.transcript, {});
    });

    /* 모달 닫기 */
    $$('[data-close]').forEach(function (b) {
      b.addEventListener('click', function () {
        var modal = b.closest('.modal');
        if (modal) closeModal(modal);
      });
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && anyModalOpen()) {
        $$('.modal').forEach(function (m) { if (!m.hidden) closeModal(m); });
      }
    });

    /* 결과 액션 */
    el.copyBtn.addEventListener('click', function () { copyMinutes(el.copyBtn); });
    el.downloadBtn.addEventListener('click', downloadMinutes);
    $('#guideFromResultBtn').addEventListener('click', function () {
      closeModal(el.resultModal);
      openModal(el.guideModal);
    });

    /* 가이드 */
    renderGuide();
    $('#guideBtn').addEventListener('click', function () { openModal(el.guideModal); });

    /* 지난 회의 */
    $('#historyBtn').addEventListener('click', function () {
      renderHistory();
      openModal(el.historyModal);
    });
    el.historyList.addEventListener('click', function (e) {
      var del = e.target.closest('[data-del]');
      if (del) {
        e.stopPropagation();
        e.preventDefault();
        var id = del.getAttribute('data-del');
        writeHistory(readHistory().filter(function (x) { return x.id !== id; }));
        renderHistory();
        renderHistoryCount();
        toast('삭제했어요');
        return;
      }
      var item = e.target.closest('.history-item');
      if (item) loadHistoryEntry(item.getAttribute('data-id'));
    });
    el.historyList.addEventListener('keydown', function (e) {
      var del = e.target.closest && e.target.closest('[data-del]');
      if (del && (e.key === 'Enter' || e.key === ' ')) {
        e.preventDefault();
        del.click();
      }
    });
    el.clearHistoryBtn.addEventListener('click', function () {
      if (!readHistory().length) return;
      if (!window.confirm('저장된 회의를 모두 지울까요? 되돌릴 수 없어요.')) return;
      writeHistory([]);
      renderHistory();
      renderHistoryCount();
      toast('모두 지웠어요');
    });

    renderHistoryCount();
    el.topic.focus();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
