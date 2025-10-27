export const getEnv = (key: string, defaultValue: string = "") => {
    const envData = process.env[key] ?? defaultValue;
    if (!envData) throw new Error("environment variabel not found");
    return envData;
};
