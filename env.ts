const config = {
  development: {
    ENV_NAME: 'development',
    API_BASE: 'https://dev1-cng-be-ms-auth.vercel.app',
    STREAM_API_KEY: 'afhktfyarc6q',
    STREAM_API_SECRET: '63enhgmt4nn4nbcv6af8va4sd4q2gmdssvpwtjfq6zbaaztsg92ur2xvcy3gebbp',
    STREAM_APP_NAME: 'cng-dev',
  },
};

export const env = config.development;

// export const env = process.env.NODE_ENV === 'development' ? config.development : config.production;
