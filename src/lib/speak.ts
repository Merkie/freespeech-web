import { Howl } from 'howler';
import { useAppStore } from './stores';
import api from './api';

export async function speakText(text: string) {
	const store = useAppStore.getState();

	store.setVoiceEngineStatus('synthesizing');

	if (!store.enableThirdPartyVoiceProviders || !store.elevenLabsVoiceId) return speakSynth(text);

	const data = await api.tts.speak.elevenlabs(joinWordsInSentence(text));

	const sound = new Howl({
		src: [URL.createObjectURL(data)],
		format: ['mp3']
	});

	store.setVoiceEngineStatus('speaking');

	sound.play();

	sound.on('end', () => {
		store.setVoiceEngineStatus('ready');
	});

	sound.on('loaderror', () => {
		speakSynth(text);
	});
}

function speakSynth(text: string) {
	const store = useAppStore.getState();
	const synthVoiceUri = store.offlineVoiceUri;

	const synth = new SpeechSynthesisUtterance(joinWordsInSentence(text));
	const synthVoices = speechSynthesis.getVoices();

	if (!synthVoices || !synthVoices.length) return store.setVoiceEngineStatus('failed');

	const voice = synthVoices.find((voice) => voice.voiceURI === synthVoiceUri);
	if (voice) {
		synth.voice = voice;
	}

	speechSynthesis.speak(synth);

	synth.onend = () => {
		store.setVoiceEngineStatus('ready');
	};
}

function joinWordsInSentence(sentence: string) {
	const words = sentence.split(' ');
	const result: string[] = [];
	let i = 0;

	while (i < words.length) {
		if (words[i].length === 1) {
			let joinedWord = words[i];
			while (i + 1 < words.length && words[i + 1].length === 1) {
				joinedWord += words[++i];
			}
			result.push(joinedWord);
		} else {
			result.push(words[i]);
		}
		i++;
	}

	return result.join(' ');
}
