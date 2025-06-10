const axios = require('axios');

const endpoint = process.env.AZURE_TRANSLATOR_ENDPOINT;
const key = process.env.AZURE_KEY;
const region = process.env.AZURE_REGION;

async function translateText(text, to = 'pt') {
  try {
    const response = await axios.post(
      `${endpoint}/translator/text/v3.0/translate?api-version=3.0&to=${to}`,
      [{ Text: text }],
      {
        headers: {
          'Ocp-Apim-Subscription-Key': key,
          'Ocp-Apim-Subscription-Region': region,
          'Content-type': 'application/json'
        },
      }
    );

    return response.data[0]?.translations[0]?.text || text;
  } catch (error) {
    console.error('Erro ao traduzir texto:', error.response?.data || error.message);
    return text;
  }
}

module.exports = { translateText };