/** Tailwind is reserved for small, prefixed utilities. Component styling lives in src/css/. */
module.exports = {
  content: ["./*.html", "./src/js/**/*.js"],
  prefix: "tw-",
  corePlugins: { preflight: false },
};
