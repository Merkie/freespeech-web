import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import api from '@/lib/api';
import AuthShell from './AuthShell';

export default function Register() {
	const [googleUrl, setGoogleUrl] = useState('');

	useEffect(() => {
		api.auth.oauth.getOAuthUrls(window.location.origin).then(({ google }) => {
			setGoogleUrl(google);
		});
	}, []);

	return (
		<AuthShell title="Create a Free Speech Account">
			<a href={googleUrl} className="mb-4">
				<div className="flex items-center justify-center gap-4 rounded-md border border-zinc-200 p-4 transition-all hover:bg-zinc-100">
					<img
						src="https://cdn.iconscout.com/icon/free/png-256/free-google-1772223-1507807.png"
						width={20}
						alt="Google"
					/>
					<span className="text-zinc-800">Continue with Google</span>
				</div>
			</a>
			<Link to="/register/email">
				<div className="flex items-center justify-center gap-4 rounded-md border border-zinc-200 p-4 transition-all hover:bg-zinc-100">
					<i className="bi bi-envelope"></i>
					<span className="text-zinc-800">Continue with Email</span>
				</div>
			</Link>
			<Link to="/login" className="mt-4 p-4 text-zinc-400">
				<span className="mr-4">Already have an account?</span>
				<i className="bi bi-arrow-right"></i>
			</Link>
		</AuthShell>
	);
}
