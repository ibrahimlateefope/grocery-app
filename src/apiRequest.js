export const apiRequest = async (
  apiUrl = "",
  optionObj = {},
  errMsg = null,
) => {
  try {
    const res = await fetch(apiUrl, optionObj);
    if (!res.ok) throw new Error(`Some shit went wrong,dude:${res.status}`);
    const data = await res.json();
  } catch (err) {
    errMsg = err.message;
  }
  return errMsg;
};
