import { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router';
import api from '@/lib/api';

export default function OAuthGoogle() {
	const navigate = useNavigate();
	// The OAuth code is single-use; guard against React StrictMode's double
	// effect invocation so we only exchange it once.
	const exchanged = useRef(false);

	useEffect(() => {
		if (exchanged.current) return;
		exchanged.current = true;

		const params = new URLSearchParams(window.location.search);
		// Sign-ins started from the native app carry state=app; hand the token
		// back to it via its custom scheme instead of the web dashboard.
		const fromApp = params.get('state') === 'app';

		(async () => {
			try {
				const oauthResponse = await api.auth.oauth.google(
					window.location.origin,
					window.location.search
				);

				if (!oauthResponse.token) throw new Error('No token in OAuth response');

				if (fromApp) {
					window.location.replace(
						`freespeechaac://auth?token=${encodeURIComponent(oauthResponse.token)}`
					);
					return;
				}

				window.localStorage.setItem('token', oauthResponse.token);
				navigate('/app/dashboard/projects', { replace: true });
			} catch {
				if (fromApp) {
					window.location.replace('freespeechaac://auth?error=oauth_failed');
				} else {
					navigate('/login', { replace: true });
				}
			}
		})();
	}, [navigate]);

	return <p>One moment...</p>;
}
