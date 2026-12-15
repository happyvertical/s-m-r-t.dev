// Curated journeys select public bindings. Facts and signatures come from releases.
export const invoiceEmail = {
	slug: 'invoice-email',
	title: 'Invoice email API',
	intent: 'Send invoice email, use the SDK email transport, and record successful delivery.',
	bindings: [
		{
			importPath: '@happyvertical/smrt-messages',
			symbol: 'PersonaMessagingService',
			member: 'send',
			example: `import type { PersonaMessagingService } from '@happyvertical/smrt-messages';

export function deliverInvoiceEmail(
  service: PersonaMessagingService,
  input: Parameters<PersonaMessagingService['send']>[0]
) {
  return service.send(input);
}`
		},
		{
			importPath: '@happyvertical/email',
			symbol: 'getEmailClient',
			example: `import { getEmailClient } from '@happyvertical/email';

export const createTransport = (options: Parameters<typeof getEmailClient>[0]) =>
  getEmailClient(options);`
		},
		{
			importPath: '@happyvertical/smrt-commerce',
			symbol: 'Invoice',
			member: 'markSent',
			example: `import type { Invoice } from '@happyvertical/smrt-commerce';

export async function recordSuccessfulDelivery(invoice: Invoice) {
  invoice.markSent();
  await invoice.save();
}`
		}
	],
	retiredSlugs: []
};

export const smrtWorkbook = {
	slug: 'smrt-workbook-import',
	title: 'Import a workbook into a smrt app',
	intent:
		'Validate an import plan, load a workbook into an application target, and verify the loaded data.',
	bindings: [
		{
			importPath: '@happyvertical/smrt-spreadsheets/import',
			symbol: 'runImport',
			example: `import { runImport, type RunImportOptions } from '@happyvertical/smrt-spreadsheets/import';

export const importWorkbook = (options: RunImportOptions) => runImport(options);`
		}
	],
	retiredSlugs: []
};
