export const delay = async (min = 0, max = 1000) => {
  const ms = Math.floor(Math.random() * (max - min + 1)) + min;

  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
};