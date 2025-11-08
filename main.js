// 현재 연도 표시
document.addEventListener("DOMContentLoaded", () => {
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // 이메일 복사
  const copyBtn = document.getElementById("copyEmail");
  const emailLink = document.getElementById("emailLink");

  if (copyBtn && emailLink) {
    copyBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(emailLink.textContent.trim());
        copyBtn.textContent = "✅ 복사됨";
        setTimeout(() => (copyBtn.textContent = "📋 이메일 복사"), 1600);
      } catch (e) {
        alert("복사에 실패했어요. 이메일을 직접 눌러주세요.");
      }
    });
  }
});
