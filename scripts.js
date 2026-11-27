
let nome = document.querySelector(".nome")
let personagem = document.querySelector(".personagem")

function escolherPersonagem(nomepersonagem, imagempersonagem, cor) {
    nome.innerHTML = nomepersonagem
    personagem.src = imagempersonagem
    nome.style.color = cor
}

async function lerFoto() {
  const foto = document.querySelector(".foto").files[0];
  const resposta = await puter.ai.chat(pedido, foto);
}

  leitor.onload = async function() {
  let desenho = await puter.ai.txt2img("Transforme a pessoa desta foto em um personagem de video game: contorno preto grosso, cores vivas, meio corpo, mantendo o rosto parecido. Fundo totalmente transparente: sem cenario, sem chão e sem sombra.", {
    model: "replicate:openai/gpt-image-2.5-flare",
    provider: "openai",
    input_image: leitor.result,
    quality: "medium",
    providerOptions: { background: "transparent" }
  })
}
