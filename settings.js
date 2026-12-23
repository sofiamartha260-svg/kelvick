// KELVICK Settings
(function(){
  const style=document.createElement('style');
  style.textContent=`
  #kvSettingsBtn{position:fixed;top:12px;right:12px;z-index:99998;width:42px;height:42px;border:none;border-radius:50%;background:#111;color:#fff;font-size:20px;cursor:pointer;box-shadow:0 2px 10px rgba(0,0,0,.3)}
  #kvSettings{position:fixed;inset:0;z-index:99999;background:#fff;color:#111;display:none;padding:20px;font-family:Arial,sans-serif;overflow:auto}
  #kvSettings.open{display:block}
  #kvSettings h2{margin:0 0 20px}
  .kvRow{display:flex;justify-content:space-between;align-items:center;padding:16px 0;border-bottom:1px solid #ddd;font-size:17px}
  .kvRow button{padding:8px 14px;border:none;border-radius:20px;background:#111;color:#fff;cursor:pointer}
  #kvClose{background:none;border:none;font-size:24px;float:right;cursor:pointer;color:inherit}
  body.kvDark{background:#111!important;color:#fff!important}
  body.kvDark #kvSettings{background:#111;color:#fff}
  `;
  document.head.appendChild(style);

  const btn=document.createElement('button');
  btn.id='kvSettingsBtn'; btn.textContent='⚙️'; btn.title='Settings';

  const page=document.createElement('div
