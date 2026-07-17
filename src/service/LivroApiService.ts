import { api } from "./Api";

const URI = "/api/produtos";

async function listar() {
    const response = await api.get(URI);
    return response.data;
}

async function inserir(produtos: any){
    const response = await api.post(URI, produtos);
    return response.data;
}

async function buscarPorId(id?: number) {
    if(id) {
        const response = await api.get(URI+"/"+id);
        return response.data;
    }
    else {
        throw "id não encontrado!";
    }
}

async function atualizar(id?:number, produtos?: any) {
    if(id && produtos){
        const response = await api.put(URI+"/"+id, produtos)
        return response.data;
    }
    else {
        throw "Erro: id ou livro não encontrados";
    }
}

export default {
    listar, inserir, buscarPorId, atualizar
}