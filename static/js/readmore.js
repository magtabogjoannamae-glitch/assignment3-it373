document.addEventListener('DOMContentLoaded', function () {
  document.querySelectorAll('.read-more-toggle').forEach(function (btn) {
    btn.addEventListener('click', function () {
      let targetId = this.getAttribute('data-target');
      let content = document.getElementById(targetId);

      if (content.style.display === 'block') {
        content.style.display = 'none';
        this.textContent = 'Read more';
      } else {
        content.style.display = 'block';
        this.textContent = 'Show less';
      }
    });
  });
});
