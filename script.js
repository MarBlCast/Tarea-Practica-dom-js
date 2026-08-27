document.addEventListener("DOMContentLoaded", () => {
  const navDrawer = document.getElementById("panelNavegacion");
  const toggleNavBtn = document.getElementById("btnNavegacion");
  const viewport = document.getElementById("viewContainer");
  
  const tabWelcome = document.getElementById("itemSeccionBienvenida");
  const tabForm = document.getElementById("itemSeccionFormulario");

  toggleNavBtn.addEventListener("click", () => {
    navDrawer.classList.toggle("collapsed");
  });

  const buildWelcomeView = () => {
    viewport.innerHTML = "";

    const triggerBtn = document.createElement("button");
    triggerBtn.type = "button";
    triggerBtn.className = "action-btn";
    triggerBtn.textContent = "Saludar";

    triggerBtn.onclick = () => {
      const existingBanner = document.getElementById("activeBanner");
      if (existingBanner) return;

      const banner = document.createElement("div");
      banner.id = "activeBanner";
      banner.className = "welcome-banner";

      const messageText = document.createElement("span");
      messageText.textContent = "¡Bienvenido al sistema!";

      const closeBtn = document.createElement("button");
      closeBtn.className = "dismiss-btn";
      closeBtn.innerHTML = "&times;";
      closeBtn.onclick = () => banner.remove();

      banner.appendChild(messageText);
      banner.appendChild(closeBtn);

      viewport.insertBefore(banner, triggerBtn);
    };

    viewport.appendChild(triggerBtn);
  };
  const buildFormView = () => {
    viewport.innerHTML = "";

    const formBox = document.createElement("div");
    formBox.className = "form-wrapper";

    const customForm = document.createElement("form");
    customForm.id = "userForm";

    customForm.innerHTML = `
      <div class="field-group inline">
        <input type="text" id="usrFirstName" placeholder="Nombre" required />
        <input type="text" id="usrLastName" placeholder="Apellido" required />
      </div>
      <div class="field-group">
        <input type="email" id="usrEmail" placeholder="Correo" required />
      </div>
      <div class="form-actions">
        <button type="submit" class="action-btn">Guardar</button>
      </div>
    `;

    customForm.onsubmit = (event) => {
      event.preventDefault();
      alert("Datos procesados correctamente.");
      customForm.reset();
    };

    formBox.appendChild(customForm);
    viewport.appendChild(formBox);
  };

  const switchTab = (activeTab, targetView) => {
    tabWelcome.classList.remove("active");
    tabForm.classList.remove("active");
    
    activeTab.classList.add("active");
    targetView();
  };

  tabWelcome.addEventListener("click", () => switchTab(tabWelcome, buildWelcomeView));
  tabForm.addEventListener("click", () => switchTab(tabForm, buildFormView));
  buildWelcomeView();
});