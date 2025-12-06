/* ------------- Configuração de idioma (textos) ------------- */
const textos = {
  pt: {
    title: 'Configurações do Sistema',
    subtitle: 'Sistema de Contas a Receber',
    menu: {
      clientes: 'Clientes',
      pagamento: 'Formas de Pagamento',
      cobranca: 'Cobranças',
      recebimento: 'Recebimentos',
      usuarios: 'Usuários',
      relatorios: 'Relatórios',
      aparencia: 'Configurações'
    },
    salvar: 'Salvar Configurações',
    criarUsuario: 'Criar Usuário',
    deletarUsuario: 'Deletar Usuário',
    novoCliente: '+ Novo Cliente',
    labels: {
      idioma: 'Idioma',
      corSistema: 'Cor do sistema',
      tipografia: 'Tipografia',
      tamanhoTexto: 'Tamanho do texto',
      logoSistema: 'Logo do sistema',
      escolherImagem: 'Escolher imagem',
      imagemHint: 'PNG/JPG até ~1MB',
      pequeno: 'Pequeno',
      medio: 'Médio',
      grande: 'Grande',
      telaConfig: 'Tela: Configurações',
      relatorioSoConfig: 'Relatório disponível apenas para a tela Configurações.'
    },
    toasts: {
      temaAlternado: 'Tema alternado',
      corAplicada: 'Cor aplicada',
      fonteAplicada: 'Fonte aplicada',
      tamanhoAplicado: 'Tamanho aplicado',
      logoAtualizada: 'Logo atualizada',
      relatorioGerado: 'Relatório TXT gerado ✔'
    }
  },
  en: {
    title: 'System Settings',
    subtitle: 'Accounts Receivable System',
    menu: {
      clientes: 'Clients',
      pagamento: 'Payment Methods',
      cobranca: 'Billing',
      recebimento: 'Receipts',
      usuarios: 'Users',
      relatorios: 'Reports',
      aparencia: 'Settings'
    },
    salvar: 'Save Settings',
    criarUsuario: 'Create User',
    deletarUsuario: 'Delete User',
    novoCliente: '+ New Client',
    labels: {
      idioma: 'Language',
      corSistema: 'System color',
      tipografia: 'Typography',
      tamanhoTexto: 'Text size',
      logoSistema: 'System logo',
      escolherImagem: 'Choose image',
      imagemHint: 'PNG/JPG up to ~1MB',
      pequeno: 'Small',
      medio: 'Medium',
      grande: 'Large',
      telaConfig: 'Screen: Settings',
      relatorioSoConfig: 'Report available only on the Settings screen.'
    },
    toasts: {
      temaAlternado: 'Theme toggled',
      corAplicada: 'Color applied',
      fonteAplicada: 'Font applied',
      tamanhoAplicado: 'Size applied',
      logoAtualizada: 'Logo updated',
      relatorioGerado: 'TXT report generated ✔'
    }
  },
  es: {
    title: 'Configuraciones del Sistema',
    subtitle: 'Sistema de Cuentas por Cobrar',
    menu: {
      clientes: 'Clientes',
      pagamento: 'Métodos de Pago',
      cobranca: 'Cobros',
      recebimento: 'Recibos',
      usuarios: 'Usuarios',
      relatorios: 'Informes',
      aparencia: 'Configuraciones'
    },
    salvar: 'Guardar Configuraciones',
    criarUsuario: 'Crear Usuario',
    deletarUsuario: 'Eliminar Usuario',
    novoCliente: '+ Nuevo Cliente',
    labels: {
      idioma: 'Idioma',
      corSistema: 'Color del sistema',
      tipografia: 'Tipografía',
      tamanhoTexto: 'Tamaño del texto',
      logoSistema: 'Logo del sistema',
      escolherImagem: 'Elegir imagen',
      imagemHint: 'PNG/JPG hasta ~1MB',
      pequeno: 'Pequeño',
      medio: 'Mediano',
      grande: 'Grande',
      telaConfig: 'Pantalla: Configuraciones',
      relatorioSoConfig: 'Informe disponible solo en la pantalla de Configuraciones.'
    },
    toasts: {
      temaAlternado: 'Tema alternado',
      corAplicada: 'Color aplicado',
      fonteAplicada: 'Fuente aplicada',
      tamanhoAplicado: 'Tamaño aplicado',
      logoAtualizada: 'Logo actualizada',
      relatorioGerado: 'Informe TXT generado ✔'
    }
  }
};

/* Idioma inicial: localStorage -> navegador -> pt */
let idioma =
  localStorage.getItem('idioma') ||
  (navigator.language || navigator.userLanguage || 'pt').slice(0, 2);
if (!textos[idioma]) idioma = 'pt';

let currentScreen = 'clientes';

/* Inicializa UI após DOM pronto */
document.addEventListener('DOMContentLoaded', () => {
  applyLanguageToStaticParts();
  mostrarTela(currentScreen);

  /* Eventos fixos do footer */
  const reportBtn = document.getElementById('reportBtn');
  if (reportBtn) reportBtn.addEventListener('click', gerarRelatorioTXT);
});

/* ------------- Funções utilitárias ------------- */
function toast(msg){
  const t = document.getElementById('toast');
  if(!t) return;
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(()=> t.classList.remove('show'), 1500);
}

/* ------------- Dark Mode ------------- */
function toggleDarkMode(){
  document.body.classList.toggle('dark');
  const tt = textos[idioma].toasts;
  toast(tt.temaAlternado);
}

/* ------------- Atualiza textos estáticos ------------- */
function applyLanguageToStaticParts(){
  const t = textos[idioma];

  const titulo = document.getElementById('titulo');
  const subtitulo = document.getElementById('subtitulo');
  if (titulo) titulo.innerText = t.title;
  if (subtitulo) subtitulo.innerText = t.subtitle;

  document.querySelectorAll('.menu li').forEach(li=>{
    const key = li.dataset.key;
    if(key && t.menu[key]) li.innerText = t.menu[key];
  });

  const btnCriar = document.getElementById('btnCriarUsuario');
  const btnDel = document.getElementById('btnDeletarUsuario');
  if (btnCriar) btnCriar.innerText = t.criarUsuario;
  if (btnDel) btnDel.innerText = t.deletarUsuario;

  const saveBtn = document.getElementById('saveBtn');
  if(saveBtn) saveBtn.innerText = '💾 ' + t.salvar;
}

/* ------------- Troca de idioma ------------- */
function setLanguage(code){
  if(!textos[code]) return;
  idioma = code;
  localStorage.setItem('idioma', code);
  applyLanguageToStaticParts();
  mostrarTela(currentScreen);

  if(code === 'pt') toast('Português');
  else if(code === 'en') toast('English');
  else if(code === 'es') toast('Español');
}

/* ------------- Navegação e templates ------------- */
function marcarMenuAtivo(key){
  document.querySelectorAll('.menu li').forEach(li => {
    li.classList.toggle('active', li.dataset.key === key);
  });
}

function mostrarTela(tela, el){
  currentScreen = tela;
  const t = textos[idioma];
  const l = t.labels;
  const conteudo = document.getElementById('conteudo');

  if(el) el.classList.add('active');
  marcarMenuAtivo(tela);

  /* ================== TELA CONFIGURAÇÕES ================== */
  if(tela === 'aparencia'){
    conteudo.innerHTML = `
      <h2>${t.menu.aparencia}</h2>

      <div style="margin-top:14px">
        <strong>${l.idioma}:</strong>
        <div style="margin-top:8px">
          <select onchange="setLanguage(this.value)">
            <option value="pt" ${idioma==='pt'?'selected':''}>Português</option>
            <option value="en" ${idioma==='en'?'selected':''}>English</option>
            <option value="es" ${idioma==='es'?'selected':''}>Español</option>
          </select>
        </div>
      </div>

      <div style="margin-top:8px">
        <strong>${l.corSistema}:</strong>
        <div class="color-options" style="margin-top:8px; display:flex; gap:8px; align-items:center;">
          <div class="color-circle" style="background:#a3c9f9" onclick="mudarCor('#a3c9f9')"></div>
          <div class="color-circle" style="background:#9ae6e0" onclick="mudarCor('#9ae6e0')"></div>
          <div class="color-circle" style="background:#b5e0a1" onclick="mudarCor('#b5e0a1')"></div>
          <div class="color-circle" style="background:#d3b6f0" onclick="mudarCor('#d3b6f0')"></div>
          <div class="color-circle" style="background:#f7b2a6" onclick="mudarCor('#f7b2a6')"></div>
          <label class="color-circle plus" style="cursor:pointer; display:flex; align-items:center; justify-content:center; font-weight:bold;">
            +
            <input type="color" style="display:none" onchange="mudarCor(this.value)">
          </label>
        </div>
      </div>

      <div style="margin-top:14px">
        <strong>${l.tipografia}:</strong>
        <div class="font-options" style="margin-top:8px">
          <div class="font-sample" style="font-family: 'Montserrat',sans-serif" onclick="mudarFonte('Montserrat, sans-serif')">Montserrat</div>
          <div class="font-sample" style="font-family: 'Inter',sans-serif" onclick="mudarFonte('Inter, sans-serif')">Inter</div>
          <div class="font-sample" style="font-family: 'Roboto',sans-serif" onclick="mudarFonte('Roboto, sans-serif')">Roboto</div>
          <div class="font-sample" style="font-family: 'Open Sans',sans-serif" onclick="mudarFonte('Open Sans, sans-serif')">Open Sans</div>
          <div class="font-sample" style="font-family: 'Poppins',sans-serif" onclick="mudarFonte('Poppins, sans-serif')">Poppins</div>
        </div>
      </div>

      <div style="margin-top:14px">
        <strong>${l.tamanhoTexto}:</strong>
        <div class="size-options" style="margin-top:8px">
          <div class="size-dot" title="${l.pequeno}" onclick="mudarTamanho('14px')"></div>
          <div class="size-dot" title="${l.medio}" onclick="mudarTamanho('16px')"></div>
          <div class="size-dot" title="${l.grande}" onclick="mudarTamanho('20px')"></div>
        </div>
      </div>

      <div style="margin-top:14px">
        <strong>${l.logoSistema}:</strong>
        <div style="display:flex; gap:12px; align-items:center; margin-top:8px">
          <img id="logoPreview" src="${document.getElementById('logoSistema').src}" alt="logo" style="width:120px; height:120px; object-fit:contain; border-radius:12px; background:#fff3; padding:8px;">
          <div>
            <label class="btn outline" style="display:inline-block; cursor:pointer">
              ${l.escolherImagem}
              <input type="file" accept="image/*" style="display:none" onchange="trocarLogo(event)">
            </label>
            <div style="margin-top:8px"><small>${l.imagemHint}</small></div>
          </div>
        </div>
      </div>

      <div style="margin-top:18px">
        <button class="btn save" onclick="salvarConfiguracoes()">${t.salvar}</button>
      </div>
    `;
  }

  /* ================== Outras telas ================== */
  else if(tela === 'clientes'){
    conteudo.innerHTML = `<h2>${t.menu.clientes}</h2><p>${t.menu.clientes} ${t.subtitle.toLowerCase()}...</p>`;
  }
  else if(tela === 'pagamento'){
    conteudo.innerHTML = `<h2>${t.menu.pagamento}</h2><p>${t.menu.pagamento} ${t.subtitle.toLowerCase()}...</p>`;
  }
  else if(tela === 'cobranca'){
    conteudo.innerHTML = `<h2>${t.menu.cobranca}</h2><p>${t.menu.cobranca} ${t.subtitle.toLowerCase()}...</p>`;
  }
  else if(tela === 'recebimento'){
    conteudo.innerHTML = `<h2>${t.menu.recebimento}</h2><p>${t.menu.recebimento} ${t.subtitle.toLowerCase()}...</p>`;
  }
  else if(tela === 'usuarios'){
    conteudo.innerHTML = `<h2>${t.menu.usuarios}</h2><p>${t.menu.usuarios} ${t.subtitle.toLowerCase()}...</p>`;
  }
  else if(tela === 'relatorios'){
    conteudo.innerHTML = `<h2>${t.menu.relatorios}</h2><p>${t.menu.relatorios} ${t.subtitle.toLowerCase()}...</p>`;
  }
}

/* ------------- Ações de aparência / logo ------------- */
function mudarCor(cor){
  document.documentElement.style.setProperty('--primary', cor);
  const header = document.querySelector('header');
  if (header) header.style.background = cor;
  toast(textos[idioma].toasts.corAplicada);
}

function mudarFonte(f){
  document.documentElement.style.setProperty('--font-family', f);
  document.body.style.fontFamily = f;
  toast(textos[idioma].toasts.fonteAplicada);
}

function mudarTamanho(t){
  document.documentElement.style.setProperty('--font-size', t);
  document.body.style.fontSize = t;
  toast(textos[idioma].toasts.tamanhoAplicado);
}

function trocarLogo(evt){
  const file = evt.target.files?.[0];
  if(!file) return;
  const url = URL.createObjectURL(file);
  const logo = document.getElementById('logoSistema');
  if (logo) logo.src = url;
  const favicon = document.getElementById('favicon');
  if(favicon) favicon.href = url;
  const preview = document.getElementById('logoPreview');
  if(preview) preview.src = url;
  toast(textos[idioma].toasts.logoAtualizada);
}

/* Usuários */
function criarUsuario(){ toast('✅ ' + textos[idioma].criarUsuario); }
function deletarUsuario(){ toast('🗑️ ' + textos[idioma].deletarUsuario); }

/* Salvar */
function salvarConfiguracoes(){
  const t = textos[idioma];
  toast(t.salvar + ' ✔');
  applyLanguageToStaticParts();
}

/* ------------- Gerar relatório TXT com nome do usuário ------------- */
function gerarRelatorioTXT() {
  const t = textos[idioma];
  const l = t.labels;
  const usuario = document.getElementById('usuarioLabel')?.innerText || 'Usuário: Desconhecido';

  let conteudo = `Relatório do Sistema - ${t.title}\n${usuario}\n\n`;

  if(currentScreen === 'aparencia'){
    conteudo += `${l.telaConfig}\n`;
    const cor = getComputedStyle(document.documentElement).getPropertyValue('--primary').trim();
    conteudo += `  ${l.corSistema}: ${cor}\n`;
    const fonte = getComputedStyle(document.documentElement).getPropertyValue('--font-family').trim();
    conteudo += `  ${t.labels.tipografia}: ${fonte}\n`;
    const tamanho = getComputedStyle(document.documentElement).getPropertyValue('--font-size').trim();
    conteudo += `  ${l.tamanhoTexto}: ${tamanho}\n`;
    const logo = document.getElementById('logoSistema')?.src || 'Não definida';
    conteudo += `  ${l.logoSistema}: ${logo}\n\n`;
  } else {
    conteudo += `${l.relatorioSoConfig}\n`;
  }

  const blob = new Blob([conteudo], { type: "text/plain;charset=utf-8" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "relatorio.txt";
  link.click();
  toast(textos[idioma].toasts.relatorioGerado);
}

/* ------------- Expor funções globalmente ------------- */
window.mostrarTela = mostrarTela;
window.toggleDarkMode = toggleDarkMode;
window.setLanguage = setLanguage;
window.mudarCor = mudarCor;
window.mudarFonte = mudarFonte;
window.mudarTamanho = mudarTamanho;
window.trocarLogo = trocarLogo;
window.salvarConfiguracoes = salvarConfiguracoes;
window.criarUsuario = criarUsuario;
window.deletarUsuario = deletarUsuario;
window.gerarRelatorioTXT = gerarRelatorioTXT;
