export interface Livro {
    id?: number;
    nome: string;
    preco: number;
}


export interface CardLivroProps {
    livro: Livro;
}
