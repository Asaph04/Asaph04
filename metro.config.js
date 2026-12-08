// Configuration de Metro (l'outil qui assemble l'appli).
// Firebase doit être chargé dans sa version « React Native » pour que la session
// reste ouverte (getReactNativePersistence). On ignore donc le champ « exports »
// des paquets Firebase uniquement ; React Native et les autres paquets en ont besoin.
const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);
config.resolver.sourceExts.push('cjs');

config.resolver.resolveRequest = (context, moduleName, platform) => {
  if (moduleName === 'firebase' || moduleName.startsWith('firebase/') || moduleName.startsWith('@firebase/')) {
    return context.resolveRequest({ ...context, unstable_enablePackageExports: false }, moduleName, platform);
  }
  return context.resolveRequest(context, moduleName, platform);
};

module.exports = config;
