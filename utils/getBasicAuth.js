export const getBasicAuthCredentials = () => {
  const username =
    process.env.NEXT_PUBLIC_API_USER ||
    process.env.API_USER ||
    "testserver";
  const password =
    process.env.NEXT_PUBLIC_API_PASS ||
    process.env.API_PASS ||
    "testserver";

  if (!username || !password) {
    return null;
  }

  return { username, password };
};

export const getBasicAuthHeader = () => {
  const credentials = getBasicAuthCredentials();

  if (!credentials) {
    return {};
  }

  const token =
    typeof window === "undefined"
      ? Buffer.from(
          `${credentials.username}:${credentials.password}`,
          "utf-8"
        ).toString("base64")
      : btoa(`${credentials.username}:${credentials.password}`);

  return {
    Authorization: `Basic ${token}`,
  };
};
