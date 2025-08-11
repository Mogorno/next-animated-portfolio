'use server';

const ENV = process.env;

const ENV_PUBLIC_KEY = 'NEXT_PUBLIC';

export const getEnvByName = (name) => (ENV[name] ? ENV[name] : null);

export const getEnvByAltName = (altName) => {
    const altNameUpperCase = altName.toUpperCase();

    const envName = altNameUpperCase.startsWith(ENV_PUBLIC_KEY)
        ? altNameUpperCase
        : `${ENV_PUBLIC_KEY}_${altNameUpperCase}`;

    return getEnvByName(envName);
};

export const getEnv = (withAltName = false) => {
    const envEntries = Object.entries(ENV);
    const filteredEnv = {};

    for (const [key, value] of envEntries) {
        if (key.startsWith(ENV_PUBLIC_KEY)) {
            filteredEnv[key] = value;
            if (withAltName)
                filteredEnv[key.slice(ENV_PUBLIC_KEY.length + 1)] = value;
        }
    }

    return filteredEnv;
};
