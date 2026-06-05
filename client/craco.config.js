module.exports = {
  webpack: {
    configure: (webpackConfig) => {
      webpackConfig.resolve.fallback = {
        ...webpackConfig.resolve.fallback,
        fs: false,
        path: false,
        util: false,
        net: false,
        tls: false,
        bindings: false,
      };
      return webpackConfig;
    },
  },
};

''