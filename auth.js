/* ===== ADMIN ACCOUNT (FIXED) ===== */
const ADMIN_USER = "admin";
const ADMIN_PASS = "1234";

/* ===== REGISTER (USER ONLY) ===== */
function register(){
  let users = JSON.parse(localStorage.getItem("users")) || [];
  let user = regUser.value;

  if(user === ADMIN_USER){
    alert("ไม่สามารถใช้ชื่อนี้ได้");
    return;
  }

  if(users.find(u => u.username === user)){
    alert("ชื่อผู้ใช้นี้มีอยู่แล้ว");
    return;
  }

  users.push({
    username: user,
    password: regPass.value
  });

  localStorage.setItem("users", JSON.stringify(users));
  alert("สมัครสมาชิกสำเร็จ");
  location = "index.html";
}

/* ===== LOGIN ===== */
function login(){
  let user = username.value;
  let pass = password.value;

  /* ---- ADMIN LOGIN ---- */
  if(user === ADMIN_USER && pass === ADMIN_PASS){
    localStorage.setItem("loginUser", user);
    localStorage.setItem("role", "admin");
    location = "menu.html";
    return;
  }

  /* ---- USER LOGIN ---- */
  let users = JSON.parse(localStorage.getItem("users")) || [];
  let found = users.find(
    u => u.username === user && u.password === pass
  );

  if(found){
    localStorage.setItem("loginUser", user);
    localStorage.setItem("role", "user");
    location = "menu.html";
  }else{
    alert("ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง");
  }
}

/* ===== LOGOUT ===== */
function logout(){
  localStorage.clear();
  location = "index.html";
}
