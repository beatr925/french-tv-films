export const ADSTERRA_CONFIG = {
  socialBar: {
    src: "https://bancadeltempoidea.org/14/72d9030b83839e222862240708473728",
  },
  banners: {
    "468x60": {
      key: "78360e53fb482a1bd95d7b9dcca615c3",
      src: "https://bancadeltempoidea.org/22/78360e53fb482a1bd95d7b9dcca615c3",
      width: 468,
      height: 60,
    },
    "320x50": {
      key: "580aed4ac0fd34ffaa8da06173faf63e",
      src: "https://bancadeltempoidea.org/22/580aed4ac0fd34ffaa8da06173faf63e",
      width: 320,
      height: 50,
    },
  },
} as const;

export type AdsterraBannerSize = keyof typeof ADSTERRA_CONFIG.banners;
