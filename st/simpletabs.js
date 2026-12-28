document.addEventListener('DOMContentLoaded', function () {
  var containers = document.querySelectorAll('.simpleTabs');
  containers.forEach(function (container) {
    var links = container.querySelectorAll('.simpleTabsNavigation a');
    var panels = container.querySelectorAll('.simpleTabsContent');
    if (!links.length || !panels.length) return;

    function activate(index) {
      links.forEach(function (link, i) {
        link.classList.toggle('current', i === index);
      });
      panels.forEach(function (panel, i) {
        panel.classList.toggle('currentTab', i === index);
      });
    }

    links.forEach(function (link, index) {
      link.addEventListener('click', function (event) {
        event.preventDefault();
        activate(index);
      });
    });

    activate(0);
  });
});
