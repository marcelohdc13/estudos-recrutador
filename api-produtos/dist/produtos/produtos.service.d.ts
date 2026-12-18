import { CreateProdutoDto } from './dto/create-produto.dto';
import { UpdateProdutoDto } from './dto/update-produto.dto';
export declare class ProdutosService {
    create(createProdutoDto: CreateProdutoDto): string;
    findAll(): {
        nome: string;
        preco: number;
        estoque: number;
    }[];
    findOne(id: number): string;
    update(id: number, updateProdutoDto: UpdateProdutoDto): string;
    remove(id: number): string;
}
