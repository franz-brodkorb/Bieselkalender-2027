const copyButton = document.getElementById("copy-iban");
const iban = document.getElementById("iban");
const copyStatus = document.getElementById("copy-status");

copyButton.addEventListener("click", async () => {
  try {
    if (!navigator.clipboard) throw new Error("Zwischenablage nicht verfügbar");
    await navigator.clipboard.writeText(iban.value);
    copyStatus.textContent = "IBAN kopiert!";
  } catch (error) {
    console.error("IBAN konnte nicht kopiert werden:", error);
    iban.focus();
    iban.select();
    copyStatus.textContent = "Kopieren nicht möglich. Die IBAN ist markiert und kann manuell kopiert werden.";
  }
});
