/* Block copying page content: copy, cut, right-click, text selection and drag. */
(function () {
  var block = function (e) {
    e.preventDefault();
  };

  ['copy', 'cut', 'contextmenu', 'selectstart', 'dragstart'].forEach(function (type) {
    document.addEventListener(type, block);
  });
})();
