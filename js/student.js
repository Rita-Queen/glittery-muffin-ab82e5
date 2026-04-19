async function onStudentLogin() {
  const emailInput = document.getElementById("email");
  const studentNoInput = document.getElementById("studentNo");

  const email = emailInput ? emailInput.value.trim() : "";
  const studentNo = studentNoInput ? studentNoInput.value.trim() : "";

  if (!email || !studentNo) {
    alert("請輸入 Email 和學號");
    return;
  }

  try {
    const result = await studentLoginRequest(email, studentNo);

    if (result.success) {
      localStorage.setItem("studentSession", JSON.stringify(result));
      alert("登入成功");
      console.log(result);
    } else {
      alert("登入失敗，請確認帳號資料");
      console.log(result);
    }
  } catch (err) {
    console.error(err);
    alert("系統連線失敗");
  }
}