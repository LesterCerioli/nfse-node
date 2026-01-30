# ns-nfsenacional-node

Esta biblioteca possibilita a comunicação e o consumo da solução API para NFSe da NS Tecnologia.

Para implementar esta biblioteca em seu projeto, você pode:

1. Realizar a instalação do [pacote](https://www.npmjs.com/package/ns-nfsenacional-node) através do npm:

       npm install ns-nfSe-node

2. Realizar o download da biblioteca pelo [GitHub](https://github.com/NSTecnologia/ns-nfSe-node/archive/refs/heads/main.zip) e adicionar a pasta "ns-modules" em seu projeto.

# Exemplos de uso do pacote

Para que a comunicação com a API possa ser feita, é necessário informar o seu Token no cabeçalho das requisições. 

Para isso, crie um arquivo chamado `configParceiro.js`, e nele adicione:

       const token = ""
       const CNPJ = ""

       module.exports = {token, CNPJ}
       
Dessa forma, o pacote conseguirá importar as suas configurações, onde você estará informando o token da software house e o cnpj do emitente.

## Emissão

Para realizarmos a emissão de uma NFSe, vamos utilizar os seguintes métodos.

Primeiramente, vamos fazer referencia da classe *emitirSincrono*, para utilizarmos o método **emitirNFSeSincrono**

       const nsAPI = require('ns-nfse-node/ns_modules/nfse_module/emissao/emitirSincrono')

O segundo passo é importar, ou construir o arquivo de emissão em **.json** da NFSe.

       const nfseJSON = require('./nfse.json')
           
Apos isso, vamo utilizar o método **sendPostRequest** da classe *EmissaoSincrona* para realizar o envio deste documento NFSe para a API.
Este método realiza a emissão, a consulta de status de processamento e o download de forma sequencial.

       var retorno = nsAPI.emitirNFSeSincrono(nfseJSON,"2","XP","Documentos/NFSe")
       retorno.then(()=>)

Os parâmetros deste método são:

+ *nfseJSON* = objeto NFSe que será serializado para envio;
+ *2* = tpAmb = ambiente onde será autorizado a NFSe. *1 = produção, 2 = homologação / testes* ;
+ *"XP"* = tpDown = tipo de download, indicando quais os tipos de arquivos serão obtidos no Download;
+ *"Documentos/NFSe"* = diretório onde serão salvos os documentos obtidos no download;

O retorno deste método é um objeto json contendo um compilado dos retornos dos métodos realizados pela emissão sincrona:

       responseSincrono {
           statusEnvio: 200,
           statusConsulta: 200,
           statusDownload: 200,
           cStat: 100,
           motivo: 'Consulta realizada com sucesso',
           xMotivo: 'Autorizado o uso da NF-e',
           nsNRec: '3753664',
           chNFSe: '31062002213278005000122000000000002926016153125604',
           chDPS: '310620021327800500012200001000000000000029',
           xml: '<?xml version="1.0" encoding="utf-8"?><nfseProc versao="4.00" xmlns="http://www.portalfiscal.inf.br/nfse"><NFSe><infNFSe versao=...</nfseProc>',
           json: undefined, // json da NFSe autorizada quando tpDown = "J", ou "JP"
           pdf: undefined, // base64 do PDF da NFSe ( DANFE ) autorizada quando tpDown = "P", "XP", "JP"
           erros: undefined // array de erros quando a comunicação, emissão, ou processamento apresentar erros
         }
       }
    
Podemos acessarmos os dados de retorno e aplicarmos validações da seguinte forma. Tenhamos como exemplo:

       if (retorno.statusEnvio == "200" || retorno.statusEnvio == "-6" || retorno.statusEnvio == "-7") {
           var statusEnvio = retorno.statusEnvio;
           var nsNRec = retorno.nsNRec;

           // Verifica se houve sucesso na consulta
           if (retorno.statusConsulta == "200") {
               var statusConsulta = retorno.statusConsulta
               var motivo = retorno.motivo
               var xMotivo = retorno.xMotivo

               // Verifica se a nota foi autorizada
               if (retorno.cStat == "100" || retorno.cStat == "150") {
                   // Documento autorizado com sucesso
                   var cStat = retorno.cStat
                   var chNFSe = retorno.chNFSe
                   var nProt = retorno.nProt
                   var statusDownload = retorno.statusDownload

                   if (retorno.statusDownload == "200") {
                       // Verifica de houve sucesso ao realizar o downlaod da NFSe
                       let xml = retorno.xml
                       let json = retorno.json
                       let pdf = retorno.pdf
                   }

                   else {
                       // Aqui você pode realizar um tratamento em caso de erro no download
                       statusDownload = retorno.statusDownload
                       let erros = retorno.erros
                   }
               }

               else {
                   // NFSe não foi autorizada com sucesso ou retorno diferente de 100 / 150
                   motivo = retorno.motivo
                   xMotivo = retorno.xMotivo
                   let erros = retorno.erros
               }
           }

           else {
               // Consulta não foi realizada com sucesso ou com retorno diferente de 200
               var motivo = retorno.motivo;
               var xMotivo = retorno.xMotivo;
               var erros = retorno.erros;
           }
       }
       else {
           // NFSe não foi enviada com sucesso
           var statusEnvio = retorno.statusEnvio;
           var motivo = retorno.motivo;
           var xMotivo = retorno.xMotivo;
           var erros = retorno.erros;
       }

### Informações Adicionais

Para saber mais sobre o projeto NFSe API da NS Tecnologia, consulte a [documentação](https://docsnstecnologia.wpcomstaging.com/docs/ns-nfse/)


