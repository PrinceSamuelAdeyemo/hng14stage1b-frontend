// Time updater
function updateTime() {
  const timeEl = document.getElementById('current-time');
  if (timeEl) {
    timeEl.textContent = Date.now();
  }
}
updateTime();
setInterval(updateTime, 1000);

// Avatar upload
const avatarUpload = document.getElementById('avatar-upload');
const avatarImg = document.getElementById('avatar-img');
if (avatarUpload && avatarImg) {
  avatarUpload.addEventListener('change', function(e) {
    const file = e.target.files && e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = function(ev) {
        avatarImg.src = ev.target.result;
      };
      reader.readAsDataURL(file);
    }
  });
}
