 function subscribe(){
      var email = document.getElementById("email").value;
      var message = document.getElementById("message");

      var pattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

      if(email === ""){
        message.innerHTML = "من فضلك ادخل البريد الإلكتروني";
        message.style.color = "red";
      }
      else if(!pattern.test(email)){
        message.innerHTML = "بريد إلكتروني غير صالح";
        message.style.color = "orange";
      }
      else{
        message.innerHTML = "🚀 تم الاشتراك بنجاح";
        message.style.color = "lightgreen";
        document.getElementById("email").value = "";
      }
    }
    document.getElementById("email").addEventListener("keypress", function(e){
    if(e.key === "Enter"){
        subscribe();
    }
});