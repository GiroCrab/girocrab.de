(function () {
  var current = 0;
  var REDIRECT_URL = "https://localhost/girocrab/callback";
  var steps = [
    {
      short: "1. Registrieren",
      url: "https://enablebanking.com/cp/applications",
      title: "Schritt 1: Kostenlos anmelden & Anwendung auf enablebanking.com anlegen",
      hint: "Melde dich per E-Mail-Link an (kein Passwort nötig). Wähle zwingend „Production“ (nicht Sandbox!), lass den Schlüssel im Browser erzeugen und trage exakt https://localhost/girocrab/callback ohne Leerzeichen ein.",
      html: '<div class="eb-nav"><span class="pill">API applications</span><span>ASPSP status</span><span>Data insights</span></div><div class="eb-box"><h3 class="sec-title">Add a new application</h3><div class="eb-grid"><div><p class="step-label">1. Choose your application\'s environment.</p><div class="toggle-group"><button type="button" class="toggle-btn" data-action="sandbox-warn">Sandbox</button><button type="button" class="toggle-btn selected">Production ✓</button></div><p class="step-label">2. Choose how to generate a private RSA key and a certificate</p><label class="radio-line"><input type="radio" checked disabled> <strong>Generate in the browser (using SubtleCrypto) and export private key</strong></label><label class="radio-muted"><input type="radio" disabled> Generate outside the browser and import public certificate</label><p class="step-label">3. Fill out information about your application.</p><div class="field"><label>Application name (frei wählbar)</label><input value="Personal banking client using GiroCrab" readonly></div><div class="field"><label>Allowed redirect URLs (wichtig – exakt diese Adresse ohne Leerzeichen eintragen!)</label><textarea rows="2" readonly>' + REDIRECT_URL + '</textarea><button type="button" class="copy-chip" data-action="copy-redirect">Kopieren</button></div><div class="field"><label>Application description (kurzer Hinweis genügt)</label><input value="Private Kontoverwaltung mit GiroCrab" readonly></div><div class="field"><label>Email for data protection matters (deine eigene E-Mail)</label><input value="name@example.com" readonly></div><div class="field"><label>Privacy URL &amp; Terms URL (im Restricted Mode nicht geprüft – https://girocrab.de genügt)</label><input class="input-spaced" value="https://girocrab.de" readonly><input value="https://girocrab.de/" readonly></div><button type="button" class="btn-eb" data-action="next">Register (.pem-Schlüssel herunterladen)</button></div><div class="side-note"><p><strong>Wichtig zur <code>.pem</code>-Schlüsseldatei:</strong></p><p>Dein Browser lädt automatisch <code>&lt;application-id&gt;.pem</code> herunter. Lege sie sicher ab (z.&nbsp;B. unter <em>Dokumente</em>) und <strong>benenne sie nicht um</strong> – GiroCrab liest die Application-ID direkt aus dem Dateinamen!</p><p>Die Adresse <code>https://localhost/girocrab/callback</code> fängt GiroCrab direkt ab – es muss kein lokaler Server laufen.</p></div></div></div>'
    },
    {
      short: "2. Aktivieren",
      url: "https://enablebanking.com/cp/applications",
      title: "Schritt 2: „Activate by linking accounts“ klicken",
      hint: "Nach dem Anlegen steht deine App noch auf „Inactive“. Klicke auf den grünen Button „Activate by linking accounts“ (NICHT auf „Request activation“ – das wäre für kostenpflichtige Firmenverträge).",
      html: '<div class="eb-nav"><span class="pill">API applications</span><span>ASPSP status</span></div><div class="eb-box eb-box-narrow"><div class="row-between"><strong>Personal banking client using GiroCrab</strong><span class="badge inactive">Inactive</span></div><p class="meta-line"><strong>Environment:</strong> PRODUCTION</p><p class="meta-line"><strong>Redirect URLs:</strong> <code>' + REDIRECT_URL + '</code></p><p class="italic-note">You can link own accounts and use the application with these accounts. The application will be activated after account linking is complete. Only linked accounts can be accessed.</p><div class="btn-row"><button type="button" class="btn-eb" data-action="next">Activate by linking accounts</button><button type="button" class="btn-outline" data-action="commercial-warn">Request activation</button></div></div>'
    },
    {
      short: "3. Bank / PayPal wählen",
      url: "https://enablebanking.com/cp/applications",
      title: "Schritt 3: Land & eigene Bank bzw. PayPal auswählen und auf „Link“ klicken",
      hint: "Im kostenlosen Restricted Mode schaltest du hier deine eigenen Konten frei (Positivliste – ohne diesen Schritt meldet GiroCrab später „EB_NO_ACCOUNTS“). Wähle Country (z. B. Germany), deine Bank oder PayPal unter ASPSP und „personal“, dann klicke auf „Link“.",
      html: '<div class="eb-nav"><span class="pill">API applications</span><span>ASPSP status</span></div><div class="eb-box"><p class="italic-note">You can link own accounts and use the application with these accounts. The application will be activated after account linking is complete. Only linked accounts can be accessed.</p><div class="link-row"><select aria-label="Country"><option>Germany</option><option>Austria</option><option>Luxembourg</option></select><select aria-label="ASPSP"><option>PayPal</option><option>Trade Republic</option><option>N26</option><option>C24 Bank</option><option>American Express</option><option>Revolut</option><option>Amazon Visa</option><option>ING</option></select><select aria-label="Usage type"><option>personal</option><option>business</option></select><button type="button" class="btn-eb" data-action="next">Link</button></div><p class="italic-note">Tipp: Du brauchst nur eine einzige Anwendung – wiederhole den Klick auf „Link“ einfach für jede weitere Bank (z.&nbsp;B. PayPal + Trade Republic + N26).</p></div>'
    },
    {
      short: "4. Zustimmung",
      url: "https://tilisy.enablebanking.com/...",
      title: "Schritt 4: Weiterleitung zur Bank / zu PayPal bestätigen",
      hint: "Enable Banking startet die einmalige Kontoverknüpfung mit deiner Bank bzw. PayPal. Klicke auf „Authentifizierung fortsetzen“.",
      html: '<div class="consent-wrap"><p>Die Authentifizierung wird von <strong>Enable Banking Control Panel</strong> initiiert. Nachdem Sie die Authentifizierung abgeschlossen haben, wird <em>die Liste Ihrer Zahlungskonten</em> mit dem Authentifizierungsinitiator geteilt.</p><div class="consent-actions"><button type="button" class="btn-eb btn-dark" data-action="next">Authentifizierung fortsetzen</button><div class="cancel-txt">Absagen</div></div><hr class="divider"><p class="italic-note">Enable Banking Oy ist ein regulierter Kontoinformationsdienstleister (AISP), beaufsichtigt durch die finnische Finanzaufsichtsbehörde (FIN-FSA). Deine Kontodaten werden nur im Lesezugriff durchgeleitet und nicht dauerhaft gespeichert.</p></div>'
    },
    {
      short: "5. Freigabe",
      url: "https://app.traderepublic.com/... · paypal.com/...",
      title: "Schritt 5: Einmalig bei deiner Bank bzw. PayPal bestätigen",
      hint: "Bestätige die Lesefreigabe in deiner Banking-App (QR-Code / Push) oder im PayPal-Login. Danach springt deine Anwendung im Enable-Banking-Portal sofort von „Inactive“ auf „Active (Restricted)“!",
      html: '<div class="tr-layout"><div class="qr-box" aria-hidden="true"><svg viewBox="0 0 100 100" width="148" height="148" fill="#fff"><rect x="5" y="5" width="26" height="26" fill="none" stroke="#fff" stroke-width="6"/><rect x="13" y="13" width="10" height="10"/><rect x="69" y="5" width="26" height="26" fill="none" stroke="#fff" stroke-width="6"/><rect x="77" y="13" width="10" height="10"/><rect x="5" y="69" width="26" height="26" fill="none" stroke="#fff" stroke-width="6"/><rect x="13" y="77" width="10" height="10"/><rect x="40" y="40" width="20" height="20" rx="4"/></svg></div><div><h3 class="sec-title">Kontofreigabe bei Bank oder PayPal bestätigen</h3><p class="meta-line">1. QR-Code scannen, Push öffnen oder bei PayPal einloggen</p><p class="meta-line">2. Lesezugriff auf Umsätze &amp; Salden prüfen</p><p class="meta-line">3. Einmalig akzeptieren (gültig für 90–180 Tage)</p></div><div class="phone-mock"><div class="phone-tag">IN DEINER BANK-APP / PAYPAL</div><h4>Enable Banking möchte Kontoinformationen lesen</h4><p>Kontoliste, Salden und Umsätze (nur Lesezugriff) für deine persönliche Anwendung freigeben – bis zu 180 Tage ohne ständige TAN-Abfrage.</p><button type="button" class="btn-tr" data-action="next">Akzeptieren ✓</button></div></div>'
    },
    {
      short: "6. In GiroCrab verbinden",
      url: "girocrab://settings/enable-banking",
      title: "Schritt 6: .pem-Datei in GiroCrab wählen & „Bei der Bank anmelden“ – fertig!",
      hint: "Wähle in GiroCrab deine Bank mit Schnittstelle „Enable Banking (PSD2)“ – bei PayPal unbedingt „PayPal (DE) · Enable Banking (PSD2)“ statt REST-API! Lade die unveränderte <uuid>.pem und melde dich einmalig an.",
      html: '<div class="eb-box eb-box-white"><div class="row-between"><strong>GiroCrab · Enable-Banking-Einrichtung</strong><span class="badge active">Active (Restricted Mode)</span></div><p class="meta-line">1. <strong>Bankverbindung hinzufügen</strong> → Bank mit <strong>Enable Banking (PSD2)</strong> wählen (für PayPal: <strong>„PayPal (DE)“ über Enable Banking</strong>, nicht REST-API).</p><p class="meta-line">2. Auf <strong>„Schlüsseldatei (.pem) wählen …“</strong> klicken → GiroCrab liest Schlüssel &amp; Application-ID direkt aus dem Dateinamen <code>&lt;uuid&gt;.pem</code>:</p><div class="ok-banner">✓ Anwendung „Personal banking client using GiroCrab“ ist bereit (Production, aktiv, Redirect-URL eingetragen).</div><p class="meta-line">3. Auf <strong>„Bei der Bank anmelden“</strong> klicken und den Lesezugriff bestätigen – GiroCrab fängt <code>https://localhost/girocrab/callback</code> automatisch ab (falls ein externer Browser eine Localhost-Fehlerseite zeigt: komplette URL kopieren und in GiroCrab einfügen).</p><p class="italic-note"><strong>Falls „Keine Konten / EB_NO_ACCOUNTS“ erscheint:</strong> Prüfe in Schritt 3 auf enablebanking.com, ob dieses Konto unter „Activate by linking accounts“ verknüpft und noch nicht abgelaufen ist.</p></div>'
    }
  ];
  function render() {
    var s = steps[current];
    document.getElementById("urlBar").textContent = s.url;
    document.getElementById("screen").innerHTML = s.html;
    document.getElementById("coachTitle").textContent = s.title;
    document.getElementById("coachHint").textContent = s.hint;
    var stepper = document.getElementById("stepper");
    stepper.innerHTML = "";
    steps.forEach(function (st, idx) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "step-tab" + (idx === current ? " active" : (idx < current ? " done" : ""));
      btn.textContent = st.short;
      btn.addEventListener("click", function () { current = idx; render(); });
      stepper.appendChild(btn);
    });
    var prevBtn = document.getElementById("prevBtn");
    if (current === 0) prevBtn.classList.add("hidden"); else prevBtn.classList.remove("hidden");
    document.getElementById("nextBtn").textContent = current === steps.length - 1 ? "Von vorn starten ↺" : "Weiter zum nächsten Schritt →";
  }
  function nextStep() { current = current + 1 >= steps.length ? 0 : current + 1; render(); }
  document.addEventListener("DOMContentLoaded", function () {
    document.getElementById("prevBtn").addEventListener("click", function () { if (current > 0) { current -= 1; render(); } });
    document.getElementById("nextBtn").addEventListener("click", nextStep);
    document.getElementById("screen").addEventListener("click", function (ev) {
      var btn = ev.target.closest("[data-action]");
      if (!btn) return;
      var act = btn.getAttribute("data-action");
      if (act === "next") nextStep();
      else if (act === "sandbox-warn") window.alert("Hinweis: „Sandbox“ enthält nur Spielgeld-Testbanken. Für echte Konten wie PayPal, N26 oder Trade Republic bitte zwingend „Production“ wählen!");
      else if (act === "commercial-warn") window.alert("Nicht hier klicken! „Request activation“ ist nur für kostenpflichtige Firmenverträge. Für deine eigenen Konten ist „Activate by linking accounts“ dauerhaft kostenlos.");
      else if (act === "copy-redirect") {
        if (navigator.clipboard) navigator.clipboard.writeText(REDIRECT_URL);
        btn.textContent = "Kopiert ✓";
        setTimeout(function () { btn.textContent = "Kopieren"; }, 1500);
      }
    });
    render();
  });
})();
