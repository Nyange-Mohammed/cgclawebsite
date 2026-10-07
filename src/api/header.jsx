export function Headers(accessToken) {
  const token =
    typeof accessToken === "object"
      ? accessToken?.access || accessToken?.token
      : accessToken;
  const headers = {};

  if (token && token !== "undefined" && token !== "null") {
    const authPrefix =
      token.startsWith("Bearer ") || token.startsWith("JWT ") ? "" : "JWT ";
    headers["Authorization"] = `${authPrefix}${token}`;
  }

  return { headers };
}

export function HeadersFile(accessToken) {
  const token =
    typeof accessToken === "object"
      ? accessToken?.access || accessToken?.token
      : accessToken;
  const headers = {
    "Content-Type": "multipart/form-data",
  };

  if (token && token !== "undefined" && token !== "null") {
    const authPrefix =
      token.startsWith("Bearer ") || token.startsWith("JWT ") ? "" : "JWT ";
    headers["Authorization"] = `${authPrefix}${token}`;
  }

  return { headers };
}

export function getImageUrl(filePath) {
  if (!filePath || typeof filePath !== "string" || filePath.includes("fakepath")) {
    return null;
  }
  if (filePath.startsWith("http://") || filePath.startsWith("https://")) {
    return filePath;
  }
  const baseUrl = process.env.REACT_APP_API_URL || "http://localhost:8000";
  const cleanPath = filePath.startsWith("/") ? filePath : `/${filePath}`;
  return `${baseUrl}${cleanPath}`;
}
