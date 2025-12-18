// https://mathiasbynens.be/notes/globalthis

// The polyfill starts here.
(function () {
  if (typeof globalThis === 'object') return;
  // eslint-disable-next-line no-extend-native
  Object.defineProperty(Object.prototype, '__magic__', {
    get() {
      return this;
    },
    configurable: true,
  });
  // eslint-disable-next-line no-undef
  __magic__.globalThis = __magic__;
  delete Object.prototype.__magic__;
})();
// The polyfill ends here.
