interface InstallPromptEvent extends Event {
	prompt(): Promise<void>;
	userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

export const isIos =
	/iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

let deferred = $state.raw<InstallPromptEvent | null>(null);
let installed = $state(false);

export const install = {
	get canPrompt() {
		return deferred !== null;
	},
	get installed() {
		return installed;
	},
	listen() {
		installed = matchMedia('(display-mode: standalone)').matches;
		const onPrompt = (event: Event) => {
			event.preventDefault();
			deferred = event as InstallPromptEvent;
		};
		const onInstalled = () => {
			installed = true;
			deferred = null;
		};
		addEventListener('beforeinstallprompt', onPrompt);
		addEventListener('appinstalled', onInstalled);
		return () => {
			removeEventListener('beforeinstallprompt', onPrompt);
			removeEventListener('appinstalled', onInstalled);
		};
	},
	async prompt() {
		await deferred?.prompt();
		deferred = null;
	}
};
