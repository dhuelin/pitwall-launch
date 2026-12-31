// src/config.ts
export const config = {
  isBetaLive: false,       // flip to true when beta launches
  appStoreUrl: '',         // Apple App Store URL — fill in when ready
  playStoreUrl: '',        // Google Play Store URL — fill in when ready
  webAppUrl: 'https://app.pitwall.guru/?ref=site', // ref: counted as "Website" on the usage page
  formspreeId: 'mbdpjeyw', // Formspree form ID — set up at formspree.io, paste here
} as const
