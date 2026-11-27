export const DEMO_DELIVERY_MESSAGE =
  'Your form passed validation. No message was sent because support delivery is not configured in this demo.';

/**
 * Mock submit. There is no backend, so nothing is transmitted or stored, and the values are deliberately not logged.
 * Replace the body with a real request when delivery exists; keep the { delivered, message } result shape.
 */
export async function submitSupportRequest(values, { delayMs = 700 } = {}) { // eslint-disable-line no-unused-vars
  await new Promise((resolve) => setTimeout(resolve, delayMs));
  return { delivered: false, message: DEMO_DELIVERY_MESSAGE };
}
