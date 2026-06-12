import { create } from 'zustand';
import type { LocalSettings, Tile, User } from './types';

export type VoiceEngineStatus = 'ready' | 'speaking' | 'synthesizing' | 'failed';

// localStorage keys and value formats are kept identical to the previous
// SvelteKit app so existing users keep their sessions and settings.
const defaultLocalSettings: LocalSettings = {
	offlineVoice: '',
	elevenLabsVoice: 'Rachel',
	voiceGenerator: 'offline',
	speakOnTap: true,
	sentenceBuilder: true,
	skinTone: 'medium',
	lastVisitedProjectId: '',
	lastVisitedPageId: ''
};

function loadLocalSettings(): LocalSettings {
	try {
		const raw = localStorage.getItem('localSettings');
		if (raw) return { ...defaultLocalSettings, ...JSON.parse(raw) };
	} catch {
		// invalid JSON, fall through to defaults
	}
	return defaultLocalSettings;
}

function loadBool(key: string, fallback: boolean): boolean {
	const value = localStorage.getItem(key);
	return value === null ? fallback : value === 'true';
}

type AppStore = {
	user: User | null;
	setUser: (user: User | null) => void;

	sentence: Tile[];
	setSentence: (sentence: Tile[]) => void;

	voiceEngineStatus: VoiceEngineStatus;
	setVoiceEngineStatus: (status: VoiceEngineStatus) => void;

	editingTiles: boolean;
	setEditingTiles: (editing: boolean) => void;
	tileBeingEdited: Tile | null;
	setTileBeingEdited: (tile: Tile | null) => void;

	localSettings: LocalSettings;
	updateLocalSettings: (patch: Partial<LocalSettings>) => void;

	enableThirdPartyVoiceProviders: boolean;
	elevenLabsVoiceId: string | null;
	offlineVoiceUri: string | null;
	enableSentenceCopyButton: boolean;
	enableTileAnimations: boolean;
	setVoiceSetting: (
		key:
			| 'enableThirdPartyVoiceProviders'
			| 'elevenLabsVoiceId'
			| 'offlineVoiceUri'
			| 'enableSentenceCopyButton'
			| 'enableTileAnimations',
		value: boolean | string | null
	) => void;
};

export const useAppStore = create<AppStore>((set) => ({
	user: null,
	setUser: (user) => set({ user }),

	sentence: [],
	setSentence: (sentence) => set({ sentence }),

	voiceEngineStatus: 'ready',
	setVoiceEngineStatus: (voiceEngineStatus) => set({ voiceEngineStatus }),

	editingTiles: false,
	setEditingTiles: (editingTiles) => set({ editingTiles }),
	tileBeingEdited: null,
	setTileBeingEdited: (tileBeingEdited) => set({ tileBeingEdited }),

	localSettings: loadLocalSettings(),
	updateLocalSettings: (patch) =>
		set((state) => {
			const localSettings = { ...state.localSettings, ...patch };
			localStorage.setItem('localSettings', JSON.stringify(localSettings));
			return { localSettings };
		}),

	enableThirdPartyVoiceProviders: loadBool('enableThirdPartyVoiceProviders', false),
	elevenLabsVoiceId: localStorage.getItem('elevenLabsVoiceId'),
	offlineVoiceUri: localStorage.getItem('offlineVoiceUri'),
	enableSentenceCopyButton: loadBool('enableSentenceCopyButton', false),
	enableTileAnimations: loadBool('enableTileAnimations', true),
	setVoiceSetting: (key, value) =>
		set(() => {
			if (value === null || value === undefined) {
				localStorage.removeItem(key);
			} else {
				localStorage.setItem(key, value.toString());
			}
			return { [key]: value } as Partial<AppStore>;
		})
}));
