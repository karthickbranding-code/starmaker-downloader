(() => {
  const form=document.querySelector("#resolver-form"),input=document.querySelector("#song-url"),button=document.querySelector("#submit-button"),statusBox=document.querySelector("#status"),result=document.querySelector("#result"),video=document.querySelector("#video-preview"),audio=document.querySelector("#audio-preview"),videoDownload=document.querySelector("#video-download"),audioDownload=document.querySelector("#audio-download");
  document.querySelector("#year").textContent=new Date().getFullYear();
  function showStatus(message,kind){statusBox.textContent=message;statusBox.className="status "+kind;statusBox.hidden=false}
  function resetPreview(){result.hidden=true;video.pause();audio.pause();video.removeAttribute("src");audio.removeAttribute("src");video.load();audio.load()}
  function validHttpUrl(value){try{const u=new URL(value);return u.protocol==="https:"||u.protocol==="http:"}catch{return false}}
  form.addEventListener("submit",async event=>{
    event.preventDefault();const url=input.value.trim();
    if(!validHttpUrl(url)){showStatus("Please paste a valid StarMaker share URL.","error");return}
    resetPreview();statusBox.hidden=true;button.disabled=true;button.querySelector("span").textContent="Checking link…";
    try{
      const response=await fetch("api/resolve.php",{method:"POST",headers:{"Content-Type":"application/json","Accept":"application/json"},body:JSON.stringify({url})});
      const data=await response.json();if(!response.ok||!data.ok)throw new Error(data.error||"We couldn't resolve this recording.");
      document.querySelector("#recording-title").textContent=data.title||"StarMaker recording";
      document.querySelector("#recording-detail").textContent="Recording ID: "+data.recording_id;
      video.src=data.media_url;video.hidden=false;audio.src=data.media_url;audio.hidden=false;
      videoDownload.href=data.media_url;audioDownload.href=data.media_url;
      result.hidden=false;showStatus("The public media URL responded successfully. Preview availability depends on your browser and the source server.","success");result.scrollIntoView({behavior:"smooth",block:"start"});
    }catch(error){showStatus(error.message||"Something went wrong. Please try another public recording link.","error")}
    finally{button.disabled=false;button.querySelector("span").textContent="Find recording"}
  });
})();