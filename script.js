let token = null;

window.onload = () => {
  const url = new URL(window.location.href);
  token = url.searchParams.get("token"); // فقط للقراءة من التطبيق

  if (!token) {
    document.getElementById("result").innerHTML =
      "❌ الجلسة غير صالحة. يجب فتح الصفحة من التطبيق.";
  }
};

async function activateCode() {
  const code = document.getElementById("code").value.trim();

  if (!code) {
    alert("أدخل الكود");
    return;
  }

  const res = await fetch("/api/redeem", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${token}`
    },
    body: JSON.stringify({ code }),
  });

  const data = await res.json();
  const resultBox = document.getElementById("result");

  resultBox.innerHTML = data.message;
  resultBox.style.color = data.success ? "green" : "red";
}
