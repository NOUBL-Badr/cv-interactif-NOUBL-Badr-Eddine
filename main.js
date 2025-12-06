  function showDiv(divId) {
    document.querySelectorAll('.content').forEach(div => {
      div.classList.remove('active');
    });
    document.getElementById(divId).classList.add('active');
  }
  window.onload = function() {
    showDiv("Profile");
  };
