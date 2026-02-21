export type RawLaunch = {
	id: string;
	name: string;
	date_utc: string;
	success: boolean | null;
	links?: {
		patch?: { small?: string; large?: string };
		article?: string | null;
		youtube_id?: string | null;
	};
	details?: string | null;
};

export type Launch = {
	id: string;
	name: string;
	date_utc: string;
	img: string | null;
	success: boolean | null;
	links?: { patch?: { small?: string; large?: string } };
	article: string | null;
	youtube_id: string | null;
	details: string | null;
};

export type State = {
	status: 'idle' | 'loading' | 'success' | 'error';
	data: Launch[];
	error: string | null;
};

export type Filter = 'all' | 'done' | 'notDone';
