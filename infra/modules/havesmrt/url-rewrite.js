// CloudFront calls handler by name; deployed by infra/modules/havesmrt/main.tf.
// eslint-disable-next-line no-unused-vars, @typescript-eslint/no-unused-vars
function handler(event) {
	var request = event.request;
	var uri = request.uri;

	function redirectResponse(location) {
		return {
			statusCode: 301,
			statusDescription: 'Moved Permanently',
			headers: { location: { value: location }, 'cache-control': { value: 'public, max-age=3600' } }
		};
	}

	// The site is prerendered as <path>.html (SvelteKit trailingSlash 'never'),
	// so <path>/ has no object and S3 answers 404. Send it to <path> with a 301,
	// keeping the query string (s-m-r-t.dev#339).
	if (uri.length > 1 && uri.endsWith('/')) {
		// Collapse leading slashes and backslashes too (browsers read \ as /): a
		// Location of //host or /\host is another site.
		var location = '/' + uri.replace(/^[/\\]+|\/+$/g, '');
		var qs = [];
		for (var key in request.querystring) {
			var param = request.querystring[key];
			var values = param.multiValue ? param.multiValue : [param];
			for (var i = 0; i < values.length; i++) {
				qs.push(values[i].value === '' ? key : key + '=' + values[i].value);
			}
		}
		if (qs.length) location += '?' + qs.join('&');
		return redirectResponse(location);
	}

	// Genuine HTTP 301 responses before S3/CloudFront rewrites paths to `.html`,
	// avoiding HTTP 200 meta-refresh pages for retired IA and alias routes.
	var EXACT = {
		'/why-smrt': '/why',
		'/start': '/build',
		'/features': '/domains',
		'/domains/workflows': '/domains/workflows-approvals',
		'/domains/operations': '/domains/operations-modules',
		'/modules': '/domains',
		'/blocks': '/domains',
		'/faq': '/docs/reference/faq',
		'/sdk': '/docs/reference/have-sdk',
		'/saadl': '/docs/reference/saadl',
		'/themes': '/docs/reference/packages/smrt-ui',
		'/components': '/docs/reference/packages/smrt-ui',
		'/docs/agents': '/docs/framework/agents',
		'/docs/interaction': '/docs/framework/interaction',
		'/features/grow/affiliates': '/docs/reference/packages/smrt-sales',
		'/features/marketing/affiliates': '/docs/reference/packages/smrt-sales',
		'/features/marketing/sales': '/docs/reference/packages/smrt-sales',
		'/features/marketing/properties': '/docs/reference/packages/smrt-properties',
		'/features/grow/ads': '/domains/content-comms',
		'/features/marketing/ads': '/domains/content-comms',
		'/features/grow/analytics': '/domains/content-comms',
		'/features/marketing/analytics': '/domains/content-comms',
		'/features/talk/support': '/domains/operations-modules',
		'/features/operations/support': '/domains/operations-modules',
		'/features/team/approvals': '/domains/workflows-approvals',
		'/features/agents/approvals': '/domains/workflows-approvals',
		'/features/team/roles': '/domains/core-data',
		'/features/team/people': '/docs/foundations/users-and-profiles',
		'/features/assistant/memory': '/domains/ai-inference',
		'/features/agents/memory': '/domains/ai-inference',
		'/features/agents/blueprint': '/docs/capabilities/agent-legible-applications',
		'/features/agents/forms': '/docs/capabilities/agent-assisted-forms',
		'/features/agents/ingestion': '/docs/reference/packages/smrt-ingestion',
		'/features/agents/jobs': '/docs/reference/packages/smrt-jobs',
		'/features/agents/webhooks': '/docs/reference/packages/smrt-webhooks',
		'/features/agents/facts': '/docs/reference/packages/smrt-facts',
		'/features/basics/records': '/docs/foundations/objects-and-collections',
		'/features/basics/fields': '/docs/reference/packages/smrt-fields',
		'/features/basics/flags': '/docs/reference/packages/smrt-features',
		'/features/basics/people': '/docs/foundations/users-and-profiles',
		'/features/basics/tenants': '/docs/foundations/tenants',
		'/features/basics/realtime': '/docs/capabilities/live-data',
		'/features/basics/reports': '/domains/operations-modules',
		'/features/screens/shell': '/docs/ui/application-shell',
		'/features/screens/mobile': '/docs/capabilities/mobile',
		'/features/commerce/ledgers': '/docs/reference/packages/smrt-ledgers',
		'/features/world/tags': '/docs/reference/packages/smrt-tags'
	};
	if (Object.prototype.hasOwnProperty.call(EXACT, uri)) {
		return redirectResponse(EXACT[uri]);
	}

	var SECTION_TARGET = {
		sell: '/domains/operations-modules',
		buy: '/domains/operations-modules',
		make: '/domains/operations-modules',
		team: '/domains/operations-modules',
		grow: '/domains/operations-modules',
		plan: '/domains/operations-modules',
		commerce: '/domains/operations-modules',
		operations: '/domains/operations-modules',
		marketing: '/domains/operations-modules',
		world: '/domains/operations-modules',
		publish: '/domains/content-comms',
		talk: '/domains/content-comms',
		content: '/domains/content-comms',
		messaging: '/domains/content-comms',
		assistant: '/domains/agent-integration',
		agents: '/domains/agent-integration',
		basics: '/docs/foundations',
		screens: '/docs/ui'
	};
	var KNOWN_FEATURES = {
		sell: 'customers|orders|invoices|products|quotes|subscriptions|payments',
		buy: 'vendors|purchase-orders|expenses|inventory',
		make: 'assemblies|production|stock',
		team: 'employees|timesheets|qualifications|approvals|roles|hr',
		publish: 'articles|images|video|voice|comments|social',
		talk: 'chat|email|slack',
		grow: 'campaigns|reports',
		plan: 'projects|tasks|events|places',
		assistant: 'agents|tools',
		agents: 'agents|tools',
		content: 'articles|assets|images|voice|video|comments',
		messaging: 'chat|email|slack|social',
		commerce: 'commerce|products|subscriptions',
		operations: 'inventory|manufacturing|projects|timesheets|expenses|hr',
		marketing: 'campaigns',
		world: 'events|places'
	};
	if (uri.indexOf('/features/') === 0) {
		var parts = uri.slice('/features/'.length).split('/');
		var sec = parts[0];
		if (Object.prototype.hasOwnProperty.call(SECTION_TARGET, sec)) {
			if (parts.length === 1) {
				return redirectResponse(SECTION_TARGET[sec]);
			}
			if (
				parts.length === 2 &&
				Object.prototype.hasOwnProperty.call(KNOWN_FEATURES, sec) &&
				('|' + KNOWN_FEATURES[sec] + '|').indexOf('|' + parts[1] + '|') !== -1
			) {
				return redirectResponse(SECTION_TARGET[sec]);
			}
		}
	}

	var BLOCKS = {
		'agent-tools': '/domains/agent-integration',
		'agent-legible-applications': '/docs/capabilities/agent-legible-applications',
		'agents-included': '/domains/agent-integration',
		'agent-assisted-forms': '/docs/capabilities/agent-assisted-forms',
		'learning-agents': '/domains/ai-inference',
		'approvals-and-governance': '/domains/workflows-approvals',
		ingestion: '/docs/reference/packages/smrt-ingestion',
		'jobs-and-automation': '/docs/reference/packages/smrt-jobs',
		facts: '/docs/reference/packages/smrt-facts',
		records: '/docs/foundations/objects-and-collections',
		'people-and-permissions': '/domains/core-data',
		'live-data': '/docs/capabilities/live-data',
		reports: '/domains/operations-modules',
		'content-and-media': '/domains/content-comms',
		messaging: '/domains/content-comms',
		'commerce-and-money': '/domains/operations-modules',
		operations: '/domains/operations-modules',
		'insight-and-marketing': '/domains/operations-modules',
		events: '/domains/operations-modules',
		places: '/domains/operations-modules',
		tags: '/docs/reference/packages/smrt-tags',
		'screens-and-shell': '/docs/ui/application-shell',
		mobile: '/docs/capabilities/mobile'
	};
	if (uri.indexOf('/blocks/') === 0) {
		var blockSlug = uri.slice('/blocks/'.length);
		if (Object.prototype.hasOwnProperty.call(BLOCKS, blockSlug)) {
			return redirectResponse(BLOCKS[blockSlug]);
		}
	}

	if (uri.indexOf('/modules/') === 0) {
		var modSlug = uri.slice('/modules/'.length);
		if (modSlug && modSlug.indexOf('/') === -1) {
			var modMap = {
				'browser-ai': '/docs/reference/packages/smrt-svelte',
				'template-sveltekit': '/docs/reference/packages/smrt-template-sveltekit',
				'template-site-static-json': '/docs/reference/packages/smrt-template-site-static-json'
			};
			return redirectResponse(modMap[modSlug] || '/docs/reference/packages/' + modSlug);
		}
	}
	if (uri.indexOf('/packages/') === 0) {
		var pkgSlug = uri.slice('/packages/'.length);
		if (pkgSlug && pkgSlug.indexOf('/') === -1) {
			return redirectResponse('/docs/reference/packages/' + pkgSlug);
		}
	}

	// The root page is index.html; everything else without an extension is <path>.html.
	if (uri === '/') {
		request.uri = '/index.html';
	} else if (!uri.includes('.')) {
		request.uri += '.html';
	}

	return request;
}
