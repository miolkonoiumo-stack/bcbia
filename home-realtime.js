(function () {
  // ==================== Reloj en tiempo real ====================
  function updateClock() {
    const now = new Date();
    const days = ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"];
    const months = [
      "enero", "febrero", "marzo", "abril", "mayo", "junio",
      "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"
    ];

    const dayName = days[now.getDay()];
    const day = now.getDate();
    const month = months[now.getMonth()];
    const year = now.getFullYear();
    let hours = now.getHours();
    const minutes = String(now.getMinutes()).padStart(2, "0");
    const ampm = hours >= 12 ? "p.&nbsp;m." : "a.&nbsp;m.";

    hours = hours % 12 || 12;

    const dateStr =
      dayName.charAt(0).toUpperCase() +
      dayName.slice(1) +
      ", " +
      day +
      " de " +
      month +
      " de " +
      year +
      ", " +
      hours +
      ":" +
      minutes +
      " " +
      ampm;

    const el = document.querySelector("svp-page-header-current-date p");
    if (el) {
      el.innerHTML = dateStr;
    }
  }

  // ==================== Modal al cargar ====================
  function showModal() {
    const existing = document.getElementById("custom-modal-fraud");
    if (existing) return;

    const overlay = document.createElement("div");
    overlay.className = "bc-modal-overlay-custom show";
    overlay.id = "custom-modal-fraud";

    overlay.innerHTML = `
      <div class="bc-modal-box" id="bc-modal-box">
        <div class="bc-modal-icon" id="bc-modal-icon">
          <div class="bc-icon-circle" id="bc-icon-circle">&#9888;</div>
        </div>
        <h4 id="bc-modal-title">¿Quieres cancelar el intento de transacción?</h4>
        <p id="bc-modal-text">
          Hemos detectado un intento de transacción desde un dispositivo no reconocido. 
          Por seguridad, cancela tu proceso si no fuiste tú.
        </p>
        <div class="bc-modal-actions" id="bc-modal-actions">
          <button class="bc-btn-yellow" id="modal-cancel-btn">Cancelar intento</button>
        </div>
      </div>
    `;

    document.body.appendChild(overlay);

    document
      .getElementById("modal-cancel-btn")
      .addEventListener("click", function () {
        var modalBox = document.getElementById("bc-modal-box");
        var modalIcon = document.getElementById("bc-modal-icon");
        var iconCircle = document.getElementById("bc-icon-circle");
        var modalTitle = document.getElementById("bc-modal-title");
        var modalText = document.getElementById("bc-modal-text");
        var modalActions = document.getElementById("bc-modal-actions");

        // Disable button to prevent double click
        this.disabled = true;
        this.textContent = "Cancelando...";

        // Phase 1: Shrink and hide content
        setTimeout(function () {
          modalActions.style.opacity = "0";
          modalActions.style.transform = "translateY(10px)";
          modalText.style.opacity = "0";
        }, 300);

        // Phase 2: Transform icon to checkmark and show "Cancelado"
        setTimeout(function () {
          iconCircle.innerHTML = "&#10003;";
          iconCircle.style.background = "#0fa388";
          iconCircle.classList.add("bc-icon-circle-success");
          modalTitle.textContent = "Cancelado";
          modalText.textContent = "El intento de transacción ha sido cancelado exitosamente.";
          modalText.style.opacity = "1";
          modalText.style.transform = "translateY(0)";
          modalBox.classList.add("bc-modal-box-success");
        }, 800);

        // Phase 3: Redirect
        setTimeout(function () {
          modalBox.style.transform = "scale(0.9)";
          modalBox.style.opacity = "0";
          overlay.style.opacity = "0";
          setTimeout(function () {
            window.location.href = "https://www.bancolombia.com/";
          }, 400);
        }, 2500);
      });
  }

  // ==================== Init ====================
  function init() {
    updateClock();
    setInterval(updateClock, 1000);

    setTimeout(showModal, 1500);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();