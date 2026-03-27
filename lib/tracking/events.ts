export type TrackingEvent =
  | 'view_item'
  | 'add_to_cart'
  | 'begin_checkout'
  | 'purchase'
  | 'submit_custom_form';

export function trackEvent(event: TrackingEvent, payload: Record<string, unknown>) {
  if (process.env.NODE_ENV !== 'production') {
    console.info(`[tracking:${event}]`, payload);
  }

  // Hook for GA4, Meta Pixel, TikTok Pixel and Google Ads.
}
