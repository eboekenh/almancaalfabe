// German speech that sounds the same on every device.
// 1. A recorded file from audio/ if there is one for the text.
// 2. Otherwise a German voice of the device.
// 3. Otherwise a message. German text is never read by a voice of another language.
const GermanVoice = (() => {
    const player = typeof Audio === 'undefined' ? null : new Audio();
    let run = 0;
    const files = () => (typeof window !== 'undefined' && window.GERMAN_AUDIO) || {};
    const has = text => Object.hasOwn(files(), text);
    const url = text => `audio/${files()[text]}`;

    function findGerman(voices) {
        const german = voices.filter(voice => /^de([-_]|$)/i.test(voice.lang));
        return german.find(voice => /^de[-_]DE/i.test(voice.lang)) || german[0] || null;
    }

    // Some browsers load their voices a moment after the page.
    async function deviceVoice() {
        for (let wait = 0; wait < 10; wait++) {
            const voices = window.speechSynthesis.getVoices();
            if (voices.length) return findGerman(voices);
            await new Promise(done => setTimeout(done, 100));
        }
        return null;
    }

    function playFile(text, rate) {
        return new Promise((done, fail) => {
            player.onended = player.onpause = done;
            player.onerror = fail;
            player.src = url(text);
            player.playbackRate = player.defaultPlaybackRate = rate;
            player.play().catch(fail);
        });
    }

    async function playDevice(text, rate) {
        if (!('speechSynthesis' in window)) return false;
        const voice = await deviceVoice();
        if (!voice) return false;
        await new Promise(done => {
            const utterance = new SpeechSynthesisUtterance(text);
            utterance.voice = voice;
            utterance.lang = voice.lang;
            utterance.rate = rate;
            utterance.onend = utterance.onerror = done;
            window.speechSynthesis.speak(utterance);
        });
        return true;
    }

    function stop() {
        run++;
        if (player) player.pause();
        if (typeof window !== 'undefined' && 'speechSynthesis' in window) window.speechSynthesis.cancel();
    }

    // texts: one text or several that are spoken one after the other.
    async function say(texts, { rate = 1, onMissing = () => {} } = {}) {
        stop();
        const mine = run;
        for (const text of [].concat(texts)) {
            let spoken = false;
            if (has(text)) spoken = await playFile(text, rate).then(() => true, () => false);
            if (mine !== run) return;
            if (!spoken) spoken = await playDevice(text, rate);
            if (mine !== run) return;
            if (!spoken) return onMissing();
            await new Promise(done => setTimeout(done, 250));
            if (mine !== run) return;
        }
    }

    return { say, stop, has, url, findGerman };
})();

if (typeof module !== 'undefined') module.exports = GermanVoice;
