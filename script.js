(() => {
  "use strict";

  const storageKey = "sorteador-nomes-lista";
  const input = document.getElementById("nomes");
  const message = document.getElementById("mensagem");
  const result = document.getElementById("resultado");
  let savedNames = [];

  function showMessage(text, isError = false) {
    message.textContent = text;
    message.classList.toggle("error", isError);
  }

  function clearResult() {
    result.textContent = "Seu resultado aparece aqui";
    result.classList.remove("chosen");
  }

  try {
    const stored = localStorage.getItem(storageKey);
    if (stored !== null) {
      const parsed = JSON.parse(stored);
      if (!Array.isArray(parsed) || !parsed.every(name => typeof name === "string" && name.trim() === name && name.length > 0)) {
        throw new Error("Lista salva inválida");
      }
      savedNames = parsed;
      input.value = savedNames.join("\n");
    }
  } catch (error) {
    showMessage("Não foi possível carregar a lista salva. Você pode tentar salvar uma nova lista.", true);
  }

  document.getElementById("salvar").addEventListener("click", () => {
    const names = input.value.split(/\r?\n/).map(name => name.trim()).filter(Boolean);
    if (names.length === 0) {
      showMessage("Adicione pelo menos um nome para salvar a lista.", true);
      return;
    }
    try {
      localStorage.setItem(storageKey, JSON.stringify(names));
      savedNames = names;
      input.value = names.join("\n");
      clearResult();
      showMessage("Lista salva neste navegador com sucesso.");
    } catch (error) {
      showMessage("Não foi possível salvar a lista neste navegador. Verifique as configurações de armazenamento.", true);
    }
  });

  document.getElementById("sortear").addEventListener("click", () => {
    if (savedNames.length === 0) {
      showMessage("Salve uma lista com pelo menos um nome antes de sortear.", true);
      return;
    }
    const index = Math.floor(Math.random() * savedNames.length);
    result.textContent = savedNames[index];
    result.classList.add("chosen");
    showMessage("");
  });
})();
