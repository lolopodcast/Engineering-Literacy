"use strict";
const LocalVoice = (() => {
  const synth = window.speechSynthesis;
  let english, active, held, onlineApproved = false;
  // Some browsers load the voice list only after the first request.
  try { synth?.getVoices(); } catch {}
  const key = v => JSON.stringify([v.voiceURI,v.name,v.lang]);
  // Android writes a Taiwan voice as zh_TW_#Hant, and some phones use three-letter codes such as zho-TWN.
  function tag(v) {
    const parts = String(v.lang).split(/[-_]/).filter(x => x && !/^#|^Han[st]$/i.test(x));
    const language = {zho:"zh",chi:"zh",cmn:"zh",eng:"en"}[parts[0]?.toLowerCase()] || parts[0];
    const region = {TWN:"TW",GBR:"GB",USA:"US"}[parts[1]?.toUpperCase()] || parts[1];
    return region ? language + "-" + region : language || "";
  }
  // On Android, pausing stops the voice for good and it cannot resume.
  const android = /Android/i.test(navigator.userAgent);
  function voices() {
    if (!synth || !window.SpeechSynthesisUtterance) return [];
    try { return synth.getVoices().filter(v => v.name); } catch { return []; }
  }
  function available() {
    const locale = english ? /^en-(GB|US)$/i : /^zh-TW$/i;
    return voices().filter(v => v.localService === true &&
      locale.test(tag(v)) && !/\b(online|cloud|remote)\b|線上|雲端/i.test(v.name));
  }
  // Online English voices: Google's in Chrome, Microsoft's in Edge. The text leaves the device, so ask first.
  const microsoft = v => /^Microsoft .*\bonline\b/i.test(v.name);
  function onlineVoice() {
    if (!english) return undefined;
    const google = voices().find(v => v.name === "Google UK English Male");
    if (google) return google;
    const edge = voices().filter(v => microsoft(v) && /^en-(GB|US)$/i.test(tag(v)));
    const british = edge.filter(v => /^en-GB$/i.test(tag(v)));
    return british.find(v => /\b(ryan|thomas)\b/i.test(v.name)) || british[0] || edge.find(preferred) || edge[0];
  }
  function preferred(v) {
    return english ? /\b(male|george|ryan|daniel|oliver|david|mark|guy)\b/i.test(v.name) && !/\bfemale\b/i.test(v.name)
                   : /ya[\s-]?ting|雅婷/i.test(v.name);
  }
  function setLanguage(en) { english = !!en; }
  function selected() {
    let list = available();
    // English: British voices first, then local American voices.
    if (english) {
      const british = list.filter(v => /^en-GB$/i.test(tag(v)));
      if (british.length) list = british;
    }
    const local = list.find(preferred) || list.find(v => v.default) || list[0];
    if (local) return local;
    const online = onlineVoice();
    if (!online) return undefined;
    const [browser, company] = microsoft(online) ? ["Edge", "Microsoft"] : ["Chrome", "Google"];
    if (!onlineApproved) onlineApproved = window.confirm(
      `This device has no local English voice. Use ${browser}'s online English voice? The narration text will be sent to ${company}.\n\n` +
      `這台裝置沒有本機英文聲線。要改用 ${browser} 的線上英文聲線嗎？旁白文字會傳送給 ${company} 處理。`);
    return onlineApproved ? online : undefined;
  }
  // Speech only: use second-tone homophones for 量 (to measure) and 調 (to adjust).
  // Both keep the fourth tone in words such as 能量, 微量, 量產 and 步調.
  // LED is spelled out. 2 before a counting word is 兩, but 第 2 stays 二. 重工 takes the second tone.
  function spoken(text) {
    text = text.replace(/\bLED(s?)\b/g, "L E D$1");
    return english ? text : text.replace(/(?<![\d.,/第]|第 ) ?(?<![\d.,/第]|第 )2 ?(?=(?:種|個|顆|台|次|項|件|份|點|隻|條|題|張|列|段|週|天|倍|層|類|組|位|人|伏特|安培|瓦|毫|小時|分鐘|秒))/g, "兩").replace(/重(?=[工畫改測做新複寫])/g, "崇").replace(/(?<![容能數餘本用重質流產總微購訂大小理銷盡]|資料|(?<!至)少)量(?!產|化|販|大(?![了概約致]))/g, "良").replace(/(?<![步單音語強聲])調(?!查)/g, "條");
  }
  function cancel() {
    held = null;
    if (!active) return;
    active = null;
    synth.cancel();
    if (synth.paused) synth.resume();
  }
  function speak(text, voice, done, fail) {
    if (active || !voice) return fail();
    const allowed = onlineApproved ? [...available(), onlineVoice()].filter(Boolean) : available();
    const current = allowed.find(v => key(v) === key(voice));
    if (!current) return fail();
    try {
      const u = new SpeechSynthesisUtterance(spoken(text));
      u.voice = current;
      u.lang = tag(current);
      u.rate = english ? 0.9 : 1;
      if (u.voice !== current) return fail();
      active = {u, text, voice: current, done, fail};
      u.onend = u.onerror = event => {
        if (active?.u !== u) return;
        active = null;
        if (event.type === "end") done(); else fail();
      };
      synth.speak(u);
    } catch { active = null; fail(); }
  }
  function pause() {
    if (!active) return;
    if (active.voice.localService === true && !microsoft(active.voice) && !android) return synth.pause();
    // Online and Android voices may not resume reliably. Stop now and repeat the sentence on resume.
    const sentence = active;
    cancel();
    held = sentence;
  }
  function resume() {
    if (held) {
      const {text, voice, done, fail} = held;
      held = null;
      return speak(text, voice, done, fail);
    }
    if (active || synth?.paused) synth.resume();
  }
  // Say why narration is unavailable, in Chinese and English.
  function reason() {
    if (!synth || !window.SpeechSynthesisUtterance || !voices().length) return [
      "這個瀏覽器目前沒有可用的朗讀聲線。如果是從 Messenger 或 LINE 開啟，請改用 Chrome 或 Safari。",
      "This browser has no voice available. If you opened this page inside Messenger or LINE, use Chrome or Safari instead."];
    return english
      ? ["這台裝置沒有可用的英文聲線。請在系統的文字轉語音設定中安裝英文語音。","This device has no suitable English voice. Install one in its text-to-speech settings."]
      : ["這台裝置沒有可用的臺灣中文聲線。請在系統的文字轉語音設定中安裝「中文（台灣）」語音。","This device has no Taiwan Chinese voice. Install Chinese (Taiwan) in its text-to-speech settings."];
  }
  // Names and codes of the Chinese and English voices, for checking a device.
  function list() {
    return voices().filter(v => /^(zh|cmn|zho|chi|en)/i.test(v.lang)).map(v => v.name + "［" + v.lang + "］");
  }
  return {reason, list, setLanguage, selected, speak, cancel, pause, resume};
})();
