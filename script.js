const apiKeyInput = document.getElementById('apiKeyInput')
const gameSelect = document.getElementById('gameSelect')
const questionInput = document.getElementById('questionInput')
const askButton = document.getElementById('askButton')
const aiResponse = document.getElementById('aiResponse')
const form = document.getElementById('form')

//AIzaSyAquub49tW5nZL4ED6y_fy0qyBqIS9uZFw

const PerguntarIA = async (question, game, apiKey) => {
  const model = 'gemini-2.5-flash'
  // CORREÇÃO: Adicionado 'key=' antes da chave
  const geminiURL = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`

  const pergunta = `olha, tenho esse ${game} e queria saber ${question}`
  const contents = [{ parts: [{ text: pergunta }] }]

  const response = await fetch(geminiURL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ contents }),
  })

  const data = await response.json()

  // CORREÇÃO: Retornar o texto da resposta
  if (data.candidates && data.candidates[0].content) {
    return data.candidates[0].content.parts[0].text
  }
  throw new Error('Falha na resposta da IA')
}

const enviarFormulario = async (event) => {
  event.preventDefault()

  const apiKey = apiKeyInput.value
  const game = gameSelect.value
  const question = questionInput.value

  if (apiKey == '' || game == '' || question == '') {
    alert('Por favor preencha todos os campos')
    return
  }

  askButton.disabled = true
  askButton.textContent = 'Perguntando...'
  askButton.classList.add('loading')

  try {
    // Chamando a função e guardando o texto recebido
    const resposta = await PerguntarIA(question, game, apiKey)

    // CORREÇÃO: Exibir o texto na div que você criou no HTML
    const responseDiv = document.querySelector('.response-content')
    responseDiv.innerText = resposta
    aiResponse.style.display = 'block'
  } catch (error) {
    console.log('Error: ', error)
    alert('Erro: Verifique sua API Key ou a conexão.')
  } finally {
    askButton.disabled = false
    askButton.textContent = 'Perguntar'
    askButton.classList.remove('loading')
  }
}

form.addEventListener('submit', enviarFormulario)
