// development url:
const baseUrl = "YOUR_DEV_API_URL_HERE";
export const appUrl = "YOUR_DEV_APP_URL_HERE";

// live url:
// const baseUrl = "YOUR_LIVE_API_URL_HERE";
// export const appUrl = "YOUR_LIVE_APP_URL_HERE";

export default {
  server_url: baseUrl,
  server_api: baseUrl + "api/",
  createUrl: (value) => baseUrl + "api/" + value,
  paramUrl: (value, param) => baseUrl + "api/" + value + "/" + param,
  notifyparamUrl: (value1, value2, param, query) =>
    baseUrl + "api/" + value1 + "/" + value2 + "/" + param + "/" + query,
  paramQueryUrl: (value, param, query) =>
    baseUrl + "api/" + value + "/" + param + "/" + query,
  resourceUrl: (value) => baseUrl + value,
  mediaResource: (value) => baseUrl + "storage/" + value,
};
//-- --reset-cache
