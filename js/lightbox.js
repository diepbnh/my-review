/* Image lightbox: a link with [data-lightbox="alt text"] opens its href image in the #lightbox dialog.
   Without JS (or <dialog> support) the link simply opens the image itself. */
(function () {
  var dialog = document.getElementById('lightbox');
  if (!dialog || typeof dialog.showModal !== 'function') return;

  var img = new Image();
  img.className = 'lightbox__img';
  dialog.appendChild(img);

  document.addEventListener('click', function (e) {
    var link = e.target.closest('a[data-lightbox]');
    if (!link) return;

    e.preventDefault();
    img.src = link.href;
    img.alt = link.getAttribute('data-lightbox');
    dialog.showModal();
  });

  // Close on the close button or a click on the backdrop (outside the image)
  dialog.addEventListener('click', function (e) {
    if (e.target === dialog || e.target.closest('.lightbox__close')) dialog.close();
  });
})();
