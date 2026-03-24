export function isAuthenticated(){
  return Boolean(localStorage.getItem("auth_token"));
}

export function requireLogin(navigate, next){
  if(isAuthenticated()){
    next();
  }else{
    navigate("/login?next=" + encodeURIComponent(next.name || next.path || "/jobs"));
  }
}


