
function decryptText(element, finalText, speed = 30) {
  const chars = "!@#$%^&*()_+=-<>?/{}[]ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
  let iteration = 0;

  const interval = setInterval(() => {
    const displayed = finalText
      .split("")
      .map((char, i) => {
        if (i < iteration) return finalText[i];
        return chars[Math.floor(Math.random() * chars.length)];
      })
      .join("");

    element.textContent = displayed;

    if (iteration >= finalText.length) clearInterval(interval);
    iteration += 4 / 2;
  }, speed);
}

document.addEventListener("DOMContentLoaded", () => {
  const elements = document.querySelectorAll(".intro h1 .highlight, .intro h2, .intro p");

  const finalTexts = Array.from(elements).map(el => el.textContent);
  elements.forEach(el => (el.textContent = ""));

  elements.forEach((el, index) => {
    decryptText(el, finalTexts[index], 20);
  });
});

const modalAbout = document.getElementById("modalAbout");
const openAboutBtn = document.getElementById("openAbout");
const closeAboutBtn = document.getElementById("closeAbout");

openAboutBtn.addEventListener("click", (e) => {
  e.preventDefault();
  modalAbout.classList.add("show");
});

closeAboutBtn.addEventListener("click", () => {
  modalAbout.classList.remove("show");
});

window.addEventListener("click", (e) => {
  if (e.target === modalAbout) {
    modalAbout.classList.remove("show");
  }
});

const introSection = document.querySelector('.intro');

openAboutBtn.addEventListener("click", (e) => {
  e.preventDefault();
  modalAbout.classList.add("show");
  introSection.classList.add("dimmed");
});

closeAboutBtn.addEventListener("click", () => {
  modalAbout.classList.remove("show");
  introSection.classList.remove("dimmed");
});

window.addEventListener("click", (e) => {
  if (e.target === modalAbout) {
    modalAbout.classList.remove("show");
    introSection.classList.remove("dimmed");
  }
});

const modalSkills = document.getElementById("modalSkills");
const openSkillsBtn = document.querySelector('.abrirskills');
const closeSkillsBtn = document.getElementById("closeSkills");

openSkillsBtn.addEventListener("click", (e) => {
  e.preventDefault();
  modalSkills.classList.add("show");
  introSection.classList.add("dimmed");
});

closeSkillsBtn.addEventListener("click", () => {
  modalSkills.classList.remove("show");
  introSection.classList.remove("dimmed");
});

window.addEventListener("click", (e) => {
  if (e.target === modalSkills) {
    modalSkills.classList.remove("show");
    introSection.classList.remove("dimmed");
  }
});

const switchTema = document.getElementById("switchTema");

switchTema.addEventListener("change", () => {
  document.body.classList.toggle("modo-claro", !switchTema.checked);
});

const modalProjetos = document.getElementById("modalProjetos");
const openProjetosBtn = document.querySelector('.abrirprojetos');
const closeProjetosBtn = document.getElementById("closeProjetos");

openProjetosBtn.addEventListener("click", (e) => {
  e.preventDefault();
  modalProjetos.classList.add("show");
  introSection.classList.add("dimmed");
});

closeProjetosBtn.addEventListener("click", () => {
  modalProjetos.classList.remove("show");
  introSection.classList.remove("dimmed");
});

window.addEventListener("click", (e) => {
  if (e.target === modalProjetos) {
    modalProjetos.classList.remove("show");
    introSection.classList.remove("dimmed");
  }
});

const modalContato = document.getElementById("modalContato");
const btnContato = document.getElementById("btnContato");
const closeContatoBtn = document.getElementById("closeContato");

btnContato.addEventListener("click", (e) => {
  e.preventDefault();
  modalContato.classList.add("show");
  introSection.classList.add("dimmed");
});

closeContatoBtn.addEventListener("click", () => {
  modalContato.classList.remove("show");
  introSection.classList.remove("dimmed");
});

window.addEventListener("click", (e) => {
  if (e.target === modalContato) {
    modalContato.classList.remove("show");
    introSection.classList.remove("dimmed");
  }
});

document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector(".form-contato");

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    const nome = document.getElementById("nome").value.trim();
    const email = document.getElementById("email").value.trim();
    const mensagem = document.getElementById("mensagem").value.trim();

    if (!nome || !email || !mensagem) {
      mostrarMensagem("Por favor, preencha todos os campos 💭", "erro");
      return;
    }

    setTimeout(() => {
      mostrarMensagem("Mensagem enviada com sucesso!", "sucesso");
      form.reset();
    }, 600);
  });

  function mostrarMensagem(texto, tipo) {
    let msg = document.createElement("div");
    msg.textContent = texto;
    msg.className = "msg-retorno " + tipo;
    document.querySelector(".form-contato").appendChild(msg);

    setTimeout(() => {
      msg.classList.add("sumir");
      setTimeout(() => msg.remove(), 600);
    }, 3000);
  }
});

function mascara_telefone ()
        {
           //limitador
         var tel = document.getElementById("telefone").value
            console.log(tel)
          tel=tel.slice(0,14) //(pode limitar a quantidade de char na entrada pelo java script)
            console.log(tel)
          document.getElementById("telefone").value=tel
     tel=document.getElementById("telefone").value.slice(0,10)
            console.log(tel)
           
            //máscara
            var tel_formatado = document.getElementById("telefone").value
            if (tel_formatado[0]!="(")
            {
                if(tel_formatado[0]!=undefined)
                {
                    document.getElementById("telefone").value="("+tel_formatado[0];
                }
            }

            if (tel_formatado[3]!=")")
            {
                if(tel_formatado[3]!=undefined)
                {
                    document.getElementById("telefone").value=tel_formatado.slice(0,3)+")"+tel_formatado[3]
                }
            }

            if (tel_formatado[9]!="-")
            {
                if(tel_formatado[9]!=undefined)
                {
                    document.getElementById("telefone").value=tel_formatado.slice(0,9)+"-"+tel_formatado[9]
                }
            }

            localStorage.setItem('telefone', tel_formatado);
        }

        

        

