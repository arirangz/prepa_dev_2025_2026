function setCookie(name, value, days) {
  const date = new Date();
  date.setTime(date.getTime() + days * 24 * 60 * 60 * 1000);
  const expires = "expires=" + date.toUTCString();
  document.cookie = name + "=" + value + ";" + expires + ";path=/";
}

function getCookie(name) {
  const cname = name + "=";
  const decodedCookie = decodeURIComponent(document.cookie);
  const cookieArr = decodedCookie.split(";");
  for (let i = 0; i < cookieArr.length; i++) {
    let c = cookieArr[i].trim();
    if (c.indexOf(cname) === 0) {
      return c.substring(cname.length, c.length);
    }
  }
  return "";
}


const toogleButton = document.getElementById("theme-toggle-btn");

toogleButton.addEventListener("click", function() {
    document.body.classList.toggle("dark-theme");
    // Si il y a la classe dark-theme sur le body
    if (document.body.classList.contains("dark-theme")) {
        // -> alors on sauvegarde dans un cookie "theme" la valeur "dark"
        setCookie("theme", "dark", 7);
    } else {
        // -> on on sauvegarde dans un cookie "theme" la valeur "light"
        setCookie("theme", "light", 7);
    }
    
});


function loadUserThemePrefrences() {
    //récupérer le cookie theme
    const userThemePreference = getCookie("theme");
    // si le cookie à la valeur dark
    if (userThemePreference === "dark") {
        //  -> alors on ajoute la classe dark-theme au body
        document.body.classList.add("dark-theme");

    }
}

loadUserThemePrefrences();