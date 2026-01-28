const nsAPI = require('./ns_modules/nfse_module/emissao/emitirSincrono.js')
const nfseJSON = require('./nfse.json')

var retorno = nsAPI.emitirNFSeSincrono(nfseJSON, "2", "XP", "./Notas")
retorno.then((response) => console.log(response))