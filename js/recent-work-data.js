(function (global) {
	'use strict';

	/*
	 * Recent Work editorial maintenance rules
	 * ----------------------------------------
	 * - Keep entries newest first and retain at most six active `month` entries.
	 * - When a seventh month is ready, a future editorial pass may replace the
	 *   preceding six months with one `half-year` summary (`half: 1` or `2`).
	 * - At year end, replace that year's month/half-year entries with one permanent
	 *   `year` summary. Completed history then grows by one entry per year.
	 * - Compaction is deliberate editorial work. The browser renderer only displays
	 *   this data; it never creates, combines, or deletes historical entries.
	 * - Keep points outcome-oriented. Omit routine maintenance and unsupported
	 *   claims. `projectIds` and `links` are optional and may be left out entirely.
	 */

	var data = {
		schemaVersion: 1,
		supportedTypes: ['month', 'half-year', 'year'],
		entries: [
			{
				id: '2026',
				type: 'year',
				year: 2026,
				label: '2026',
				points: [
					'Completed The Ember Deck V1 hardware chapter and advanced its software through v2, adding supervised services, multi-display playback, diagnostics, unattended Plex sign-in and resilient LED hardware handling.',
					'Reached the Desktop Shrine 2.0 Alpha milestone with revised lighting controls, live configuration and a new desktop settings and Quick Access experience.',
					'Advanced Noctaxis from camera and terrain-aware planning into a public pre-alpha, including environmental overlays, clearer planner feedback and a measured performance pass.',
					'Developed FoxDash from an ambient display experiment into a sensor-driven dashboard and lighting system, including linked backlight control and calibrated efficiency visualisation.',
					'Created XTU Remote as an unofficial Windows Wi-Fi camera control tool with shared GUI/CLI camera communication, native capture modes, media downloads and local integrity checks.'
				],
				projectIds: ['ember-deck', 'desktop-shrine', 'noctaxis'],
				links: [
					{ label: 'The Ember Deck source', url: 'https://github.com/CallyyllaC/The-Ember-Deck' },
					{ label: 'Desktop Shrine source', url: 'https://github.com/CallyyllaC/Desktop-Shrine' },
					{ label: 'Noctaxis source', url: 'https://github.com/CallyyllaC/Noctaxis' },
					{ label: 'FoxDash source', url: 'https://github.com/CallyyllaC/FoxDash' },
					{ label: 'XTU Remote source', url: 'https://github.com/CallyyllaC/XTU-Remote' }
				]
			},
			{
				id: '2025',
				type: 'year',
				year: 2025,
				label: '2025',
				points: [
					'Started The Ember Deck by restoring a vintage Hitachi TV, radio and cassette unit around a Raspberry Pi 5, establishing headless Plexamp playback, Bluetooth audio, a USB DAC and the first hardware prototype.',
					'Expanded the build toward physical controls and an RGBW audio visualiser while documenting the restoration, Linux setup and electronics as a practical build log.',
					'Built a searchable Google Sheets and Apps Script serial-number lookup for a friend\'s historical collecting website, turning a structured archive into a simple public-facing research tool.'
				],
				projectIds: ['ember-deck'],
				links: [
					{
						label: 'The Ember Deck source',
						url: 'https://github.com/CallyyllaC/The-Ember-Deck'
					}
				]
			}
		]
	};

	global.RecentWorkData = data;

	if (typeof module !== 'undefined' && module.exports) {
		module.exports = data;
	}
}(typeof window !== 'undefined' ? window : globalThis));
