const nsAPI = require('../../api_module/nsAPI')
var fs = require('fs');
const util = require("../../api_module/util");
const { chdir } = require('process');
'use strict';

const url = "https://nfsenacionalhml.ns.eti.br/nfse/get"

class Body {
    constructor(chNFSe, chDPS, CNPJ, tpDown, tpAmb) {
        this.chNFSe = chNFSe;
        this.chDPS = chDPS;
        this.CNPJ = CNPJ;
        this.tpDown = tpDown;
        this.tpAmb = tpAmb;
    }
}

class Response {
    constructor({status, motivo, chNFSe, chDPS, xml, pdfDocumento, nfeProc, erros}) {
        this.status = status;
        this.motivo = motivo;
        this.chNFSe = chNFSe;
        this.chDPS = chDPS;
        this.xml = xml;
        this.pdfDocumento = pdfDocumento;
        this.json = JSON.stringify(nfeProc);
        this.erros = erros
    }
}

async function sendPostRequest(body, caminho) {
    
    try {
        
        let responseAPI = new Response(await nsAPI.PostRequest(url, body))

        if (responseAPI.json != null) {
            util.salvarArquivo(caminho, body.chNFSe, "-nfseProc.json", responseAPI.json)
        }

        if (responseAPI.pdfDocumento != null) {
            let data = responseAPI.pdfDocumento;
            let buff = Buffer.from(data, 'base64');
            util.salvarArquivo(caminho, body.chNFSe, "-nfseProc.pdf", buff)
        }

        if (responseAPI.xml != null) {
            util.salvarArquivo(caminho, body.chNFSe, "-nfseProc.xml", responseAPI.xml)
        }

        return responseAPI
    } 
    
    catch (error) {
        util.gravarLinhaLog("[ERRO_DOWNLOAD]: " + error)
        return error
    }
    

}

module.exports = { Body, sendPostRequest }

