// CloudFront calls handler by name; deployed by infra/modules/havesmrt/main.tf.
// eslint-disable-next-line no-unused-vars, @typescript-eslint/no-unused-vars
function handler(event) {
	var request = event.request;
	var uri = request.uri;
	var D = '/docs/';
	var RP = D + 'reference/packages/';
	var DM = '/domains/';
	var DC = DM + 'content-comms';
	var DO = DM + 'operations-modules';
	var DW = DM + 'workflows-approvals';
	var DA = DM + 'agent-integration';
	var DI = DM + 'ai-inference';
	var DF = D + 'foundations/';
	var DP = D + 'capabilities/';
	var DU = D + 'ui/';
	var DS = DM + 'core-data';

	function redirectResponse(location) {
		return {
			statusCode: 301,
			statusDescription: 'Moved Permanently',
			headers: { location: { value: location }, 'cache-control': { value: 'public, max-age=3600' } }
		};
	}

	function buildQs(querystring) {
		var qs = [];
		for (var key in querystring) {
			var param = querystring[key];
			var values = param.multiValue ? param.multiValue : [param];
			for (var i = 0; i < values.length; i++) {
				qs.push(values[i].value === '' ? key : key + '=' + values[i].value);
			}
		}
		return qs.length ? '?' + qs.join('&') : '';
	}

	if (uri.length > 1 && uri.endsWith('/')) {
		return redirectResponse('/' + uri.replace(/^[/\\]+|\/+$/g, '') + buildQs(request.querystring));
	}

	var EXACT = {
		'/why-smrt': '/why',
		'/start': '/build',
		'/features': '/domains',
		'/domains/workflows': DW,
		'/domains/operations': DO,
		'/modules': '/domains',
		'/blocks': '/domains',
		'/faq': D + 'reference/faq',
		'/sdk': D + 'reference/have-sdk',
		'/saadl': D + 'reference/saadl',
		'/themes': RP + 'smrt-ui',
		'/components': RP + 'smrt-ui',
		'/docs/agents': D + 'framework/agents',
		'/docs/interaction': D + 'framework/interaction',
		'/features/grow/affiliates': RP + 'smrt-sales',
		'/features/marketing/affiliates': RP + 'smrt-sales',
		'/features/marketing/sales': RP + 'smrt-sales',
		'/features/marketing/properties': RP + 'smrt-properties',
		'/features/grow/ads': DC,
		'/features/marketing/ads': DC,
		'/features/grow/analytics': DC,
		'/features/marketing/analytics': DC,
		'/features/talk/support': DO,
		'/features/operations/support': DO,
		'/features/team/approvals': DW,
		'/features/agents/approvals': DW,
		'/features/team/roles': DS,
		'/features/team/people': DF + 'users-and-profiles',
		'/features/assistant/memory': DI,
		'/features/agents/memory': DI,
		'/features/agents/blueprint': DP + 'agent-legible-applications',
		'/features/agents/forms': DP + 'agent-assisted-forms',
		'/features/agents/ingestion': RP + 'smrt-ingestion',
		'/features/agents/jobs': RP + 'smrt-jobs',
		'/features/agents/webhooks': RP + 'smrt-webhooks',
		'/features/agents/facts': RP + 'smrt-facts',
		'/features/basics/records': DF + 'objects-and-collections',
		'/features/basics/fields': RP + 'smrt-fields',
		'/features/basics/flags': RP + 'smrt-features',
		'/features/basics/people': DF + 'users-and-profiles',
		'/features/basics/tenants': DF + 'tenants',
		'/features/basics/realtime': DP + 'live-data',
		'/features/basics/reports': DO,
		'/features/screens/shell': DU + 'application-shell',
		'/features/screens/mobile': DP + 'mobile',
		'/features/commerce/ledgers': RP + 'smrt-ledgers',
		'/features/world/tags': RP + 'smrt-tags'
	};
	if (Object.prototype.hasOwnProperty.call(EXACT, uri)) {
		return redirectResponse(EXACT[uri]);
	}

	var SECTION_TARGET = {
		sell: DO,
		buy: DO,
		make: DO,
		team: DO,
		grow: DO,
		plan: DO,
		commerce: DO,
		operations: DO,
		marketing: DO,
		world: DO,
		publish: DC,
		talk: DC,
		content: DC,
		messaging: DC,
		assistant: DA,
		agents: DA,
		basics: D + 'foundations',
		screens: D + 'ui'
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
			if (parts.length === 1) return redirectResponse(SECTION_TARGET[sec]);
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
		'agent-tools': DA,
		'agent-legible-applications': DP + 'agent-legible-applications',
		'agents-included': DA,
		'agent-assisted-forms': DP + 'agent-assisted-forms',
		'learning-agents': DI,
		'approvals-and-governance': DW,
		ingestion: RP + 'smrt-ingestion',
		'jobs-and-automation': RP + 'smrt-jobs',
		facts: RP + 'smrt-facts',
		records: DF + 'objects-and-collections',
		'people-and-permissions': DS,
		'live-data': DP + 'live-data',
		reports: DO,
		'content-and-media': DC,
		messaging: DC,
		'commerce-and-money': DO,
		operations: DO,
		'insight-and-marketing': DO,
		events: DO,
		places: DO,
		tags: RP + 'smrt-tags',
		'screens-and-shell': DU + 'application-shell',
		mobile: DP + 'mobile'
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
				'browser-ai': RP + 'smrt-svelte',
				'template-sveltekit': RP + 'smrt-template-sveltekit',
				'template-site-static-json': RP + 'smrt-template-site-static-json'
			};
			return redirectResponse(modMap[modSlug] || RP + modSlug);
		}
	}
	if (uri.indexOf('/packages/') === 0) {
		var pkgSlug = uri.slice('/packages/'.length);
		if (pkgSlug && pkgSlug.indexOf('/') === -1) return redirectResponse(RP + pkgSlug);
	}

	if (uri === '/') request.uri = '/index.html';
	else if (!uri.includes('.')) request.uri += '.html';

	return request;
}
