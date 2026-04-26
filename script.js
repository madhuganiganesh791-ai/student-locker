let loggedEmail = localStorage.getItem("userEmail");
let currentUser = null;
let certFilter = "All";

function showSignup(){
  loginBox.style.display="none";
  signupBox.style.display="block";
}

function showLogin(){
  signupBox.style.display="none";
  loginBox.style.display="block";
}

async function signup(){
  const body={
    name:signupName.value.trim(),
    email:signupEmail.value.trim(),
    pin:signupPin.value.trim()
  };

  const res=await fetch("/signup",{
    method:"POST",
    headers:{"Content-Type":"application/json"},
    body:JSON.stringify(body)
  });

  const data=await res.json();
  alert(data.message);
  if(data.success) showLogin();
}

async function login(){
  const body={
    email:loginEmail.value.trim(),
    pin:loginPin.value.trim()
  };

  const res=await fetch("/login",{
    method:"POST",
    headers:{"Content-Type":"application/json"},
    body:JSON.stringify(body)
  });

  const data=await res.json();

  if(!data.success) return alert(data.message);

  localStorage.setItem("userEmail",data.user.email);
  location.href="dashboard.html";
}

function logout(){
  localStorage.removeItem("userEmail");
  location.href="index.html";
}

function toggleTheme() {
  document.body.classList.toggle("dark");

  if (document.body.classList.contains("dark")) {
    localStorage.setItem("theme", "dark");
    themeBtn.innerText = "☀️ Light";
  } else {
    localStorage.setItem("theme", "light");
    themeBtn.innerText = "🌙 Dark";
  }
}

function openTab(id){
  document.querySelectorAll(".tab-section").forEach(s=>s.classList.remove("active"));
  document.querySelectorAll(".tabs button").forEach(b=>b.classList.remove("active"));

  document.getElementById(id).classList.add("active");

  [...document.querySelectorAll(".tabs button")]
    .find(b=>b.textContent.toLowerCase().includes(id==="socials"?"social":id))
    ?.classList.add("active");

  pageTitle.textContent=id==="socials"?"Social Links":id[0].toUpperCase()+id.slice(1);
}

function toggleForm(id){
  document.getElementById(id).classList.toggle("hidden");
}

function row(a,b){
  return `<div class="row"><span>${a}</span><b>${b||"-"}</b></div>`;
}

function toBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = error => reject(error);
    reader.readAsDataURL(file);
  });
}

async function loadUser(){
  if(!location.href.includes("dashboard.html")) return;
  if(!loggedEmail) return location.href="index.html";

  const res=await fetch("/user/"+loggedEmail);
  const data=await res.json();

  if(!data.success) return location.href="index.html";

  currentUser=data.user;
  currentUser.about=currentUser.about||{};
  currentUser.projects=currentUser.projects||[];
  currentUser.certificates=currentUser.certificates||[];
  currentUser.socials=currentUser.socials||[];

  renderAll();
}

async function saveBackend(){
  await fetch("/save/"+loggedEmail,{
    method:"POST",
    headers:{"Content-Type":"application/json"},
    body:JSON.stringify(currentUser)
  });
}

function uploadPhoto(e){
  const file=e.target.files[0];
  if(!file)return;

  const reader=new FileReader();

  reader.onload=()=>{
    currentUser.about.photo=reader.result;
    renderAll();
    saveBackend();
  };

  reader.readAsDataURL(file);
}

function saveAbout(){
  currentUser.about={
    photo:currentUser.about.photo||"",
    name:fullName.value,
    dob:dob.value,
    gender:gender.value,
    blood:blood.value,
    phone:phone.value,
    email:studentEmail.value,
    address:address.value,
    emergency:emergency.value,
    college:college.value,
    branch:branch.value,
    roll:roll.value,
    section:section.value,
    semester:semester.value,
    academicYear:academicYear.value,
    ssc:ssc.value,
    inter:inter.value,
    father:father.value,
    mother:mother.value,
    parentPhone:parentPhone.value,
    parentEmail:parentEmail.value,
    occupation:occupation.value,
    skills:skills.value,
    languages:languages.value,
    goal:goal.value,
    hobbies:hobbies.value,
    nationality:nationality.value
  };

  saveBackend();
  renderAbout();
  alert("About saved");
}

function renderAbout(){
  const d=currentUser.about;

  sidePhoto.src=d.photo||"https://via.placeholder.com/150";
  sideName.textContent=d.name||currentUser.name||"Student";
  sideBranch.textContent=d.branch||"Branch";
  sideCollege.textContent=d.college||"College";

  fullName.value=d.name||"";
  dob.value=d.dob||"";
  gender.value=d.gender||"";
  blood.value=d.blood||"";
  phone.value=d.phone||"";
  studentEmail.value=d.email||"";
  address.value=d.address||"";
  emergency.value=d.emergency||"";
  college.value=d.college||"";
  branch.value=d.branch||"";
  roll.value=d.roll||"";
  section.value=d.section||"";
  semester.value=d.semester||"";
  academicYear.value=d.academicYear||"";
  ssc.value=d.ssc||"";
  inter.value=d.inter||"";
  father.value=d.father||"";
  mother.value=d.mother||"";
  parentPhone.value=d.parentPhone||"";
  parentEmail.value=d.parentEmail||"";
  occupation.value=d.occupation||"";
  skills.value=d.skills||"";
  languages.value=d.languages||"";
  goal.value=d.goal||"";
  hobbies.value=d.hobbies||"";
  nationality.value=d.nationality||"";

  personalDetails.innerHTML=
    row("Full Name",d.name)+
    row("Date of Birth",d.dob)+
    row("Gender",d.gender)+
    row("Blood Group",d.blood)+
    row("Phone",d.phone)+
    row("Email",d.email)+
    row("Address",d.address)+
    row("Emergency",d.emergency);

  academicDetails.innerHTML=
    row("College",d.college)+
    row("Branch",d.branch)+
    row("Roll Number",d.roll)+
    row("Section",d.section)+
    row("Semester",d.semester)+
    row("Academic Year",d.academicYear)+
    row("SSC",d.ssc)+
    row("Inter",d.inter);

  parentsDetails.innerHTML=
    row("Father",d.father)+
    row("Mother",d.mother)+
    row("Parent Phone",d.parentPhone)+
    row("Parent Email",d.parentEmail)+
    row("Occupation",d.occupation);

  otherDetails.innerHTML=
    row("Skills",d.skills)+
    row("Languages",d.languages)+
    row("Career Goal",d.goal)+
    row("Hobbies",d.hobbies)+
    row("Nationality",d.nationality);

  summaryText.textContent=d.name
    ? `I am ${d.name}, ${d.branch||""} student at ${d.college||""}. My goal is ${d.goal||"to build a successful career"}.`
    : "Add your details to generate summary.";
}

async function addProject(){
  currentUser.projects.push({
    title:projectTitle.value,
    category:projectCategory.value,
    description:projectDesc.value,
    tech:projectTech.value,
    projectLink:projectLink.value,
    github:githubLink.value,
    date:projectDate.value,
    status:projectStatus.value
  });

  projectTitle.value="";
  projectCategory.value="";
  projectDesc.value="";
  projectTech.value="";
  projectLink.value="";
  githubLink.value="";
  projectDate.value="";
  projectStatus.value="";

  await saveBackend();
  renderProjects();
}

function renderProjects(){
  projectCount.textContent=currentUser.projects.length;
  projectList.innerHTML="";

  currentUser.projects.forEach((p,i)=>{
    projectList.innerHTML+=`
      <div class="item" onclick="viewProject(${i})">
        <b>${p.title}</b><br>
        <small>${p.category||"-"}</small>
      </div>
    `;
  });
}

function viewProject(i){
  const p=currentUser.projects[i];

  projectDetails.innerHTML=`
    <h2>Project Details</h2>
    ${row("Title",p.title)}
    ${row("Category",p.category)}
    ${row("Description",p.description)}
    ${row("Technologies",p.tech)}
    ${row("Date",p.date)}
    ${row("Status",p.status)}
    <p><a href="${p.projectLink}" target="_blank">Open Project</a></p>
    <p><a href="${p.github}" target="_blank">Open GitHub</a></p>
  `;
}

async function addCertificate(){
  const file = certFile.files[0];

  let fileData = "";
  let fileName = "";

  if (file) {
    fileData = await toBase64(file);
    fileName = file.name;
  }

  currentUser.certificates.push({
    category:certCategory.value,
    name:certName.value,
    authority:certAuthority.value,
    date:certDate.value,
    id:certId.value,
    type:certType.value,
    description:certDesc.value,
    fileData:fileData,
    fileName:fileName,
    link:certLink.value
  });

  certName.value="";
  certAuthority.value="";
  certDate.value="";
  certId.value="";
  certType.value="";
  certDesc.value="";
  certFile.value="";
  certLink.value="";

  await saveBackend();
  renderCertificates();
}

function filterCertificates(c){
  certFilter=c;
  renderCertificates();
}

function renderCertificates(){
  certCount.textContent=currentUser.certificates.length;
  certList.innerHTML="";

  currentUser.certificates
    .filter(c=>certFilter==="All"||c.category===certFilter)
    .forEach((c)=>{
      const realIndex=currentUser.certificates.indexOf(c);

      certList.innerHTML+=`
        <div class="item" onclick="viewCertificate(${realIndex})">
          <b>${c.name}</b><br>
          <small>${c.category} • ${c.date||"-"}</small>
        </div>
      `;
    });
}

function viewCertificate(i){
  const c=currentUser.certificates[i];

  const fileButton = c.fileData
    ? `<p><a href="${c.fileData}" target="_blank">View Uploaded File: ${c.fileName}</a></p>`
    : "";

  const driveButton = c.link
    ? `<p><a href="${c.link}" target="_blank">Open Drive Link</a></p>`
    : "";

  certDetails.innerHTML=`
    <h2>Certificate Details</h2>
    ${row("Name",c.name)}
    ${row("Category",c.category)}
    ${row("Authority",c.authority)}
    ${row("Issue Date",c.date)}
    ${row("Certificate ID",c.id)}
    ${row("Document Type",c.type)}
    ${row("Description",c.description)}
    ${fileButton}
    ${driveButton}
  `;
}

async function addSocial(){
  currentUser.socials.push({
    platform:socialPlatform.value,
    username:socialUsername.value,
    url:socialUrl.value,
    category:socialCategory.value,
    description:socialDesc.value
  });

  socialPlatform.value="";
  socialUsername.value="";
  socialUrl.value="";
  socialCategory.value="";
  socialDesc.value="";

  await saveBackend();
  renderSocials();
}

function renderSocials(){
  socialCount.textContent=currentUser.socials.length;
  socialList.innerHTML="";

  currentUser.socials.forEach((s,i)=>{
    socialList.innerHTML+=`
      <div class="item" onclick="viewSocial(${i})">
        <b>${s.platform}</b><br>
        <small>${s.url}</small>
      </div>
    `;
  });
}

function viewSocial(i){
  const s=currentUser.socials[i];

  socialDetails.innerHTML=`
    <h2>Social Link Details</h2>
    ${row("Platform",s.platform)}
    ${row("Username",s.username)}
    ${row("URL",s.url)}
    ${row("Category",s.category)}
    ${row("Description",s.description)}
    <p><a href="${s.url}" target="_blank">Visit Link</a></p>
  `;
}

function renderAll(){
  renderAbout();
  renderProjects();
  renderCertificates();
  renderSocials();
}

window.onload = function () {
  if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark");
    if (document.getElementById("themeBtn")) {
      themeBtn.innerText = "☀️ Light";
    }
  }

  loadUser();
};