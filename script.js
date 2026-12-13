const $ = id => document.getElementById(id);
const modal = $('profileModal');
const defaults = {
  name: 'ეკა დავითაშვილი',
  bio: 'ტყემლის ამბის მთავარი პერსონაჟი ამ გამოგონილ ისტორიაში.',
  photo: 'https://images.unsplash.com/photo-1599059813005-11265ba4b4ce?auto=format&fit=crop&w=240&q=80'
};
let uploadedPhoto = '';

function loadProfile(){
  let saved = {};
  try { saved = JSON.parse(localStorage.getItem('ekaProfile') || '{}'); } catch(e){}
  const data = {...defaults, ...saved};
  $('profileName').textContent = data.name;
  $('profileBio').textContent = data.bio;
  $('profilePhoto').src = data.photo || defaults.photo;
  $('nameInput').value = data.name;
  $('bioInput').value = data.bio;
  $('photoInput').value = '';
}
function openModal(){ loadProfile(); uploadedPhoto=''; $('photoUpload').value=''; modal.classList.remove('hidden'); }
function closeModal(){ modal.classList.add('hidden'); }
$('openProfile').addEventListener('click', openModal);
$('closeProfile').addEventListener('click', closeModal);
$('cancelProfile').addEventListener('click', closeModal);
modal.addEventListener('click', e => { if(e.target === modal) closeModal(); });
$('photoUpload').addEventListener('change', e => {
  const file = e.target.files && e.target.files[0];
  if(!file) return;
  const reader = new FileReader();
  reader.onload = () => { uploadedPhoto = reader.result; $('photoInput').value=''; };
  reader.readAsDataURL(file);
});
$('saveProfile').addEventListener('click', () => {
  const name = $('nameInput').value.trim() || defaults.name;
  const bio = $('bioInput').value.trim() || defaults.bio;
  const photo = uploadedPhoto || $('photoInput').value.trim() || $('profilePhoto').src || defaults.photo;
  const data = {name,bio,photo};
  localStorage.setItem('ekaProfile', JSON.stringify(data));
  $('profileName').textContent = name;
  $('profileBio').textContent = bio;
  $('profilePhoto').src = photo;
  closeModal();
});
loadProfile();
