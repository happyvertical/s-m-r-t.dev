// Appended to url-rewrite.js (renamed to rewriteRequest) by main.tf when redirect_old_domain is true.
/* global rewriteRequest */
var OLD_HOST = '__OLD_HOST__';
var NEW_HOST = '__NEW_HOST__';

// eslint-disable-next-line no-unused-vars, @typescript-eslint/no-unused-vars
function handler(event) {
	var request = event.request;
	var header = request.headers && request.headers.host;
	var host = header
		? String(header.value).toLowerCase().replace(/:\d+$/, '').replace(/\.$/, '')
		: '';
	if (host !== OLD_HOST) return rewriteRequest(event);

	var path = '/' + request.uri.replace(/^[/\\]+/, '').replace(/\/+$/g, '');
	var qs = [];
	var querystring = request.querystring || {};
	for (var key in querystring) {
		var param = querystring[key];
		var values = param.multiValue ? param.multiValue : [param];
		for (var i = 0; i < values.length; i++) {
			qs.push(values[i].value === '' ? key : key + '=' + values[i].value);
		}
	}

	return {
		statusCode: 301,
		statusDescription: 'Moved Permanently',
		headers: {
			location: { value: 'https://' + NEW_HOST + path + (qs.length ? '?' + qs.join('&') : '') },
			'cache-control': { value: 'public, max-age=3600' }
		}
	};
}
