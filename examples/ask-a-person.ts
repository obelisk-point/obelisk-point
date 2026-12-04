// Human approval for your agent: ask one of your company's people before a step.
// npm install @obelisk-point/sdk, and an agent key in OBELISK_POINT_KEY
// (`npx obelisk-point init` → "My own code" saves one in .env).
import { ObeliskPointClient } from '@obelisk-point/sdk';

const client = new ObeliskPointClient({
  baseUrl: 'https://obeliskpoint.com',
  agentKey: process.env.OBELISK_POINT_KEY ?? '',
});

const answer = await client.askAPerson({
  question: 'Refund 450 EUR to order 52?',
  details: 'The customer says the parcel arrived damaged; photos are in the ticket.',
});

if (answer.approved) {
  console.log('Approved', answer.note ? `(${answer.note})` : '');
  // ...do the refund
} else if (answer.status === 'waiting') {
  console.log(
    'No answer yet: check later with client.waitForAnswer({ action_call_id })',
    answer.action_call_id,
  );
} else {
  console.log(`Not approved (${answer.status})`, answer.note ?? '');
}
